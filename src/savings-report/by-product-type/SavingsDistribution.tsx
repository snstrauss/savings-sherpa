import { useId } from "react";
import { missingBalanceLabel } from "../ReportedBalance";
import { formatShare, type Balance, type ProductTypeSummary } from "../savingsReport";

export function SavingsDistribution(
  { balance, types }: { balance: Balance; types: ProductTypeSummary[] },
) {
  const titleId = useId();
  const hasPositiveBalance = (balance.amount ?? 0) > 0;

  return (
    <section className="distribution" aria-labelledby={titleId}>
      <h2 id={titleId}>התפלגות החיסכון</h2>
      {balance.hasMissingBalance && <p>לפי היתרות הידועות בלבד</p>}
      {hasPositiveBalance
        ? <DistributionChart types={types} />
        : <p>אין יתרות חיוביות להצגת התפלגות</p>}
    </section>
  );
}

function DistributionChart({ types }: { types: ProductTypeSummary[] }) {
  return (
    <>
      <div className="share-bar" aria-hidden="true">
        {types.map(({ id, share }) => share !== null && share > 0 && (
          <span key={id} data-product-type={id} style={{ inlineSize: `${share * 100}%` }} />
        ))}
      </div>
      <ul className="share-legend" role="list">
        {types.map((type) => <LegendEntry key={type.id} type={type} />)}
      </ul>
    </>
  );
}

function LegendEntry({ type }: { type: ProductTypeSummary }) {
  return (
    <li data-product-type={type.id}>
      <span className="legend-label">
        <span className="legend-dot" aria-hidden="true" />
        {type.title}
      </span>
      {type.share === null
        ? <span className="legend-missing">{missingBalanceLabel}</span>
        : <bdi className="legend-share" dir="ltr">{formatShare(type.share)}</bdi>}
    </li>
  );
}
