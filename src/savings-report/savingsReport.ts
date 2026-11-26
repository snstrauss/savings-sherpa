import fixture from "../../data/savings-sherpa-mock-data.json";

type ProductType = keyof typeof fixture.labelsHe.productTypes;

type SavingsProduct = {
  productType: string;
  balanceIls: number | null;
};

export type Balance = {
  amount: number | null;
  hasMissingBalance: boolean;
};

type CategoryCopy = {
  title: string;
  singular: string;
  plural: string;
};

type PurposeDefinition = CategoryCopy & {
  id: string;
  productTypes: readonly ProductType[];
  context: string;
};

const purposeDefinitions: readonly PurposeDefinition[] = [
  {
    id: "pension",
    title: "חיסכון לפנסיה",
    productTypes: ["comprehensive_pension", "general_pension"],
    singular: "קרן פנסיה",
    plural: "קרנות פנסיה",
    context: "כסף שנצבר בקרנות הפנסיה.",
  },
  {
    id: "study",
    title: "קרנות השתלמות",
    productTypes: ["study_fund"],
    singular: "קרן השתלמות",
    plural: "קרנות השתלמות",
    context: "מועדי המשיכה משתנים בין הקרנות.",
  },
  {
    id: "investment",
    title: "חיסכון להשקעה",
    productTypes: ["investment_provident_fund"],
    singular: "קופת גמל להשקעה",
    plural: "קופות גמל להשקעה",
    context: "תנאי המשיכה חסרים בדוח.",
  },
];

export type PurposeGroup = PurposeDefinition & {
  count: number;
  balance: Balance;
};

const productTypes = [
  "comprehensive_pension",
  "general_pension",
  "study_fund",
  "investment_provident_fund",
] as const satisfies readonly ProductType[];

export type ProductTypeSummary = CategoryCopy & {
  id: ProductType;
  count: number;
  balance: Balance;
  share: number | null;
};

const { locale, currency, reportAsOfDate } = fixture;
const currencyFormat = new Intl.NumberFormat(locale, {
  style: "currency",
  currency,
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});
const dateFormat = new Intl.DateTimeFormat(locale, {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const listFormat = new Intl.ListFormat(locale);
const percentFormat = new Intl.NumberFormat(locale, { style: "percent" });

export function formatBalance(amount: number) {
  return currencyFormat.format(amount).replace(/[\u200e\u200f]/g, "");
}

export function formatReportDate(date: string) {
  return dateFormat.format(new Date(`${date}T00:00:00Z`));
}

export function formatCount(count: number, singular: string, plural: string) {
  return count === 1 ? `1 ${singular}` : `${count} ${plural}`;
}

export function formatShare(share: number) {
  return percentFormat.format(share);
}

export function summarizeBalances(products: readonly Pick<SavingsProduct, "balanceIls">[]): Balance {
  let amount: number | null = null;
  let hasMissingBalance = false;

  for (const product of products) {
    if (product.balanceIls === null) {
      hasMissingBalance = true;
    } else {
      amount = (amount ?? 0) + product.balanceIls;
    }
  }

  return { amount, hasMissingBalance };
}

export function getBalanceShare(amount: number | null, total: number | null) {
  return total !== null && total > 0 && amount !== null ? amount / total : null;
}

export function compareReportedBalances(left: number | null, right: number | null) {
  if (left === null) return right === null ? 0 : 1;
  if (right === null) return -1;
  return right - left;
}

function getPurposeGroups(products: readonly SavingsProduct[]): PurposeGroup[] {
  return purposeDefinitions.flatMap((definition) => {
    const members = products.filter((product) =>
      definition.productTypes.some((type) => type === product.productType),
    );

    return members.length
      ? [{ ...definition, count: members.length, balance: summarizeBalances(members) }]
      : [];
  });
}

function getProductTypes(
  products: readonly SavingsProduct[],
  total: number | null,
): ProductTypeSummary[] {
  return productTypes.flatMap((id) => {
    const members = products.filter((product) => product.productType === id);
    if (members.length === 0) return [];

    const balance = summarizeBalances(members);
    const isProvidentFund = id === "investment_provident_fund";
    const share = getBalanceShare(balance.amount, total);

    return [{
      id,
      title: fixture.labelsHe.productTypes[id],
      count: members.length,
      singular: isProvidentFund ? "קופה" : "קרן",
      plural: isProvidentFund ? "קופות" : "קרנות",
      balance,
      share,
    }];
  });
}

const defaultScenario = fixture.scenarios.find(({ id }) => id === "mixed-portfolio")!;

export function getSavingsReport(search: string) {
  const scenarioId = new URLSearchParams(search).get("scenario");
  const scenario = getSavingsScenario(scenarioId);
  return { ...buildSavingsReport(scenario.products), scenarioId: scenario.id };
}

export function getSavingsScenario(scenarioId: string | null) {
  return fixture.scenarios.find(({ id }) => id === scenarioId) ?? defaultScenario;
}

export function buildSavingsReport(products: readonly SavingsProduct[]) {
  const groups = getPurposeGroups(products);
  const balance = summarizeBalances(products);

  return {
    asOf: reportAsOfDate,
    dateLabel: formatReportDate(reportAsOfDate),
    count: products.length,
    balance,
    groups,
    productTypes: getProductTypes(products, balance.amount),
    families: listFormat.format(groups.map((group) =>
      group.count === 1 ? group.singular : group.plural,
    )),
  };
}

export type SavingsReport = ReturnType<typeof getSavingsReport>;
