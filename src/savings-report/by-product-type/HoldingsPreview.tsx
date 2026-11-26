import { holdingsHref } from "../../reportNavigation";
import { ReportedBalance } from "../ReportedBalance";
import type { ProductTypeSummary } from "../savingsReport";
import { getProductTypeHoldings } from "./holdings";

type HoldingsPreviewProps = {
  scenarioId: string;
  type: ProductTypeSummary["id"];
};

export function HoldingsPreview({ scenarioId, type }: HoldingsPreviewProps) {
  const holdings = getProductTypeHoldings(scenarioId, type);

  return (
    <div className="holdings-preview">
      <ul className="holdings-preview-list" role="list">
        {holdings.map((holding) => (
          <li key={holding.id}>
            <span>{holding.institution}</span>
            <ReportedBalance balance={{ amount: holding.balance, hasMissingBalance: false }} />
          </li>
        ))}
      </ul>
      <a href={holdingsHref(scenarioId, type)}>לתצוגה מפורטת</a>
    </div>
  );
}
