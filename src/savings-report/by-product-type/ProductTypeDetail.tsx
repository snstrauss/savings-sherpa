import { overviewHref } from "../../reportNavigation";
import { ReportedBalance } from "../ReportedBalance";
import { formatCount, type ProductTypeSummary } from "../savingsReport";
import { getProductTypeHoldings, type Holding } from "./holdings";
import "./product-type-detail.css";

type ProductTypeDetailProps = {
  type: ProductTypeSummary;
  scenarioId: string;
};

export function ProductTypeDetail({ type, scenarioId }: ProductTypeDetailProps) {
  const holdings = getProductTypeHoldings(scenarioId, type.id);
  const heading = type.id === "investment_provident_fund" ? "הקופות בדוח" : "הקרנות בדוח";

  return (
    <>
      <div className="dashboard-intro">
        <a className="detail-back" href={overviewHref(scenarioId, "product-type")}>
          חזרה לסוגי המוצרים
        </a>
        <h1>{type.title}</h1>
      </div>
      <section className="report-summary" aria-label="סיכום לפי סוג מוצר">
        <div className="summary-total">
          <h2>סך היתרה המדווחת</h2>
          <ReportedBalance balance={type.balance} />
        </div>
        <p className="holding-count">{formatCount(type.count, type.singular, type.plural)}</p>
      </section>
      <section className="holdings-section" aria-labelledby="holdings-title">
        <h2 id="holdings-title">{heading}</h2>
        <ul className="holding-list" role="list">
          {holdings.map((holding) => <HoldingRow key={holding.id} holding={holding} />)}
        </ul>
      </section>
    </>
  );
}

function HoldingRow({ holding }: { holding: Holding }) {
  return (
    <li className="holding-row">
      <dl>
        <div>
          <dt>גוף מנהל</dt>
          <dd>{holding.institution}</dd>
        </div>
        {holding.reference && (
          <div>
            <dt>אסמכתה</dt>
            <dd><bdi>{holding.reference}</bdi></dd>
          </div>
        )}
        <div>
          <dt>סטטוס</dt>
          <dd>{holding.status}</dd>
        </div>
        <div>
          <dt>יתרה</dt>
          <dd><ReportedBalance balance={{ amount: holding.balance, hasMissingBalance: false }} /></dd>
        </div>
      </dl>
    </li>
  );
}
