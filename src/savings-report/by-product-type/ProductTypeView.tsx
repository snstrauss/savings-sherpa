import { ReportedBalance } from "../ReportedBalance";
import { ReportNote } from "../ReportNote";
import { formatCount, type Balance, type ProductTypeSummary } from "../savingsReport";
import { SavingsDistribution } from "./SavingsDistribution";
import { HoldingsPreview } from "./HoldingsPreview";
import "./product-type.css";

type ProductTypeViewProps = {
  productTypes: ProductTypeSummary[];
  balance: Balance;
  count: number;
  scenarioId: string;
};

export function ProductTypeView({ productTypes, balance, count, scenarioId }: ProductTypeViewProps) {
  return (
    <>
      <div className="product-breakdown">
        <SavingsDistribution balance={balance} types={productTypes} />
        <ul className="product-list" role="list" aria-label="יתרות לפי סוג מוצר">
          {productTypes.map((type) => (
            <ProductTypeRow key={type.id} type={type} scenarioId={scenarioId} />
          ))}
        </ul>
      </div>
      <ReportNote title="מה כלול בסכום?">{getCoverageNote(balance, count)}</ReportNote>
    </>
  );
}

function ProductTypeRow({ type, scenarioId }: { type: ProductTypeSummary; scenarioId: string }) {
  return (
    <li>
      <details className="product-disclosure" name="product-type-holdings">
        <summary className="product-row">
          <span className="product-name">
            <span className="product-title">{type.title}</span>
            <span className="product-count">{formatCount(type.count, type.singular, type.plural)}</span>
          </span>
          <span className="product-row-end">
            <ReportedBalance balance={type.balance} inline />
            <span className="product-disclosure-mark" aria-hidden="true" />
          </span>
        </summary>
        <HoldingsPreview scenarioId={scenarioId} type={type.id} />
      </details>
    </li>
  );
}

function getCoverageNote(balance: Balance, count: number) {
  if (balance.amount === null) return "בדוח הזה לא מופיעות יתרות עבור המוצרים.";
  if (balance.hasMissingBalance) return "הסכום כולל רק מוצרים שעבורם מופיעה יתרה בדוח.";
  if (count === 1) return "הסכום כולל את המוצר היחיד שמופיע בדוח הזה.";
  return `הסכום כולל את ${count} המוצרים שמופיעים בדוח הזה.`;
}
