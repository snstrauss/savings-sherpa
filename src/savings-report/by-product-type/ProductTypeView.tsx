import { ReportedBalance } from "../ReportedBalance";
import { ReportNote } from "../ReportNote";
import { formatCount, type Balance, type ProductTypeSummary } from "../savingsReport";
import { SavingsDistribution } from "./SavingsDistribution";
import "./product-type.css";

type ProductTypeViewProps = {
  productTypes: ProductTypeSummary[];
  balance: Balance;
  count: number;
};

export function ProductTypeView({ productTypes, balance, count }: ProductTypeViewProps) {
  return (
    <>
      <div className="product-breakdown">
        <SavingsDistribution balance={balance} types={productTypes} />
        <ul className="product-list" role="list" aria-label="יתרות לפי סוג מוצר">
          {productTypes.map((type) => <ProductTypeRow key={type.id} type={type} />)}
        </ul>
      </div>
      <ReportNote title="מה כלול בסכום?">{getCoverageNote(balance, count)}</ReportNote>
    </>
  );
}

function ProductTypeRow({ type }: { type: ProductTypeSummary }) {
  return (
    <li className="product-row">
      <div className="product-name">
        <h2>{type.title}</h2>
        <p>{formatCount(type.count, type.singular, type.plural)}</p>
      </div>
      <ReportedBalance balance={type.balance} />
    </li>
  );
}

function getCoverageNote(balance: Balance, count: number) {
  if (balance.amount === null) return "בדוח הזה לא מופיעות יתרות עבור המוצרים.";
  if (balance.hasMissingBalance) return "הסכום כולל רק מוצרים שעבורם מופיעה יתרה בדוח.";
  if (count === 1) return "הסכום כולל את המוצר היחיד שמופיע בדוח הזה.";
  return `הסכום כולל את ${count} המוצרים שמופיעים בדוח הזה.`;
}
