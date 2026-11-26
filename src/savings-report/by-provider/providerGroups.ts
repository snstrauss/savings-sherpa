import fixture from "../../../data/savings-sherpa-mock-data.json";
import { compareReportedBalances, getBalanceShare, getSavingsScenario, summarizeBalances } from "../savingsReport";

type Product = ReturnType<typeof getSavingsScenario>["products"][number];

const providers = new Map(Object.entries(fixture.labelsHe.providersById));
const productTypes = new Map(Object.entries(fixture.labelsHe.productTypes));

export function getProviderGroups(scenarioId: string, total: number | null) {
  const productsByProvider = new Map<string, Product[]>();

  for (const product of getSavingsScenario(scenarioId).products) {
    const members = productsByProvider.get(product.providerId);
    if (members) members.push(product);
    else productsByProvider.set(product.providerId, [product]);
  }

  return Array.from(productsByProvider, ([id, members]) => {
    const balance = summarizeBalances(members);
    const products = members
      .sort((left, right) => compareReportedBalances(left.balanceIls, right.balanceIls))
      .map((product) => ({
        id: product.id,
        title: productTypes.get(product.productType),
        balance: { amount: product.balanceIls, hasMissingBalance: false },
      }));

    return { id, title: providers.get(id), balance, share: getBalanceShare(balance.amount, total), products };
  }).sort((left, right) => compareReportedBalances(left.balance.amount, right.balance.amount));
}

export type ProviderGroup = ReturnType<typeof getProviderGroups>[number];
