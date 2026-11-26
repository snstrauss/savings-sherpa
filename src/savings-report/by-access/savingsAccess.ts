import fixture from "../../../data/savings-sherpa-mock-data.json";
import { getBalanceShare, getSavingsScenario, summarizeBalances, type Balance } from "../savingsReport";

const accessGroups = [
  { id: "available", title: "זמין למשיכה" },
  { id: "dated", title: "זמין ממועד ידוע" },
  { id: "conditional", title: "תלוי בתנאי" },
  { id: "unknown", title: "זמינות לא ידועה" },
] as const;

type AccessGroupId = (typeof accessGroups)[number]["id"];
type WithdrawalPortion = { amountIls?: number; releaseDate?: string; condition?: string };
type Product = ReturnType<typeof getSavingsScenario>["products"][number] & {
  withdrawal?: readonly WithdrawalPortion[];
};

const providers = new Map(Object.entries(fixture.labelsHe.providersById));
const productTypes = new Map(Object.entries(fixture.labelsHe.productTypes));

function classifyPortion({ releaseDate, condition }: WithdrawalPortion, asOf: string): AccessGroupId {
  if (condition) return "conditional";
  return releaseDate && releaseDate > asOf ? "dated" : "available";
}

function getProductPortions(product: Product, asOf: string) {
  const withdrawal = product.withdrawal ?? [];
  const portions = withdrawal.map((portion) => ({
    group: classifyPortion(portion, asOf),
    balanceIls: portion.amountIls ?? product.balanceIls,
    releaseDate: portion.releaseDate,
    condition: portion.condition,
  }));

  if (withdrawal.some(({ amountIls }) => amountIls === undefined)) return portions;

  const allocated = withdrawal.reduce((sum, { amountIls }) => sum + (amountIls ?? 0), 0);
  const remainder = product.balanceIls === null ? null : product.balanceIls - allocated;
  if (remainder !== 0 || portions.length === 0) {
    portions.push({ group: "unknown", balanceIls: remainder, releaseDate: undefined, condition: undefined });
  }

  return portions;
}

function getAccessRows(product: Product, asOf: string) {
  return getProductPortions(product, asOf).map((portion, index) => ({
    ...portion,
    id: `${product.id}-${index}`,
    productType: productTypes.get(product.productType),
    provider: providers.get(product.providerId),
  }));
}

function compareReleaseDates(left: AccessRow, right: AccessRow) {
  return (left.releaseDate ?? "").localeCompare(right.releaseDate ?? "");
}

function getAvailableAmount(available: Balance, unknown: Balance) {
  const uncertain = available.hasMissingBalance || unknown.hasMissingBalance || (unknown.amount ?? 0) > 0;
  const confirmed = available.amount ?? 0;
  return { amount: uncertain && confirmed === 0 ? null : confirmed, uncertain };
}

export function getSavingsAccess(scenarioId: string, asOf: string, total: number | null) {
  const rows = getSavingsScenario(scenarioId).products.flatMap((product) => getAccessRows(product, asOf));
  const groups = accessGroups.map((group) => {
    const members = rows.filter((row) => row.group === group.id);
    if (group.id === "dated") members.sort(compareReleaseDates);
    const balance = summarizeBalances(members);
    return { ...group, rows: members, balance, share: getBalanceShare(balance.amount, total) };
  });
  const [available, , , unknown] = groups;

  return {
    available: getAvailableAmount(available.balance, unknown.balance),
    groups: groups.filter((group) => group.rows.length > 0),
  };
}

type AccessRow = ReturnType<typeof getAccessRows>[number];
export type AccessGroup = ReturnType<typeof getSavingsAccess>["groups"][number];
export type AvailableAmount = ReturnType<typeof getAvailableAmount>;
