import fixture from "../../../data/savings-sherpa-mock-data.json";
import { compareReportedBalances, getSavingsScenario, type ProductTypeSummary } from "../savingsReport";

const providers = new Map(Object.entries(fixture.labelsHe.providersById));
const statuses = new Map(Object.entries(fixture.labelsHe.statuses));

export function getProductTypeHoldings(scenarioId: string, type: ProductTypeSummary["id"]) {
  return getSavingsScenario(scenarioId).products
    .filter((product) => product.productType === type)
    .sort((left, right) => compareReportedBalances(left.balanceIls, right.balanceIls))
    .map((product) => ({
      id: product.id,
      institution: providers.get(product.providerId),
      reference: product.reportedReference,
      status: statuses.get(product.status),
      balance: product.balanceIls,
    }));
}

export type Holding = ReturnType<typeof getProductTypeHoldings>[number];
