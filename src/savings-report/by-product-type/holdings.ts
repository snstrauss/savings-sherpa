import fixture from "../../../data/savings-sherpa-mock-data.json";
import { getSavingsScenario, type ProductTypeSummary } from "../savingsReport";

type FixtureProduct = (typeof fixture.scenarios)[number]["products"][number];
const providers = new Map(Object.entries(fixture.labelsHe.providersById));
const statuses = new Map(Object.entries(fixture.labelsHe.statuses));

function compareHoldingBalances(left: FixtureProduct, right: FixtureProduct) {
  if (left.balanceIls === null) return right.balanceIls === null ? 0 : 1;
  if (right.balanceIls === null) return -1;
  return right.balanceIls - left.balanceIls;
}

export function getProductTypeHoldings(scenarioId: string, type: ProductTypeSummary["id"]) {
  return getSavingsScenario(scenarioId).products
    .filter((product) => product.productType === type)
    .sort(compareHoldingBalances)
    .map((product) => ({
      id: product.id,
      institution: providers.get(product.providerId),
      reference: product.reportedReference,
      status: statuses.get(product.status),
      balance: product.balanceIls,
    }));
}

export type Holding = ReturnType<typeof getProductTypeHoldings>[number];
