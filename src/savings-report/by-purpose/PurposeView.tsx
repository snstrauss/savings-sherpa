import { useId } from "react";
import { ReportedBalance } from "../ReportedBalance";
import { ReportNote } from "../ReportNote";
import { formatCount, type PurposeGroup } from "../savingsReport";
import "./purpose.css";

export function PurposeView({ groups }: { groups: PurposeGroup[] }) {
  const titleId = useId();

  return (
    <>
      <section className="purpose-breakdown" aria-labelledby={titleId}>
        <h2 id={titleId}>איפה הכסף שלי נמצא</h2>
        <ul className="purpose-grid" role="list">
          {groups.map((group) => <PurposeCard key={group.id} group={group} />)}
        </ul>
      </section>
      <ReportNote title="לכמה כסף יש לי גישה עכשיו?">
        כדי לדעת כמה כסף זמין למשיכה, צריך לבדוק את מועדי המשיכה והתנאים.
      </ReportNote>
    </>
  );
}

function PurposeCard({ group }: { group: PurposeGroup }) {
  return (
    <li className="purpose-card">
      <h3>{group.title}</h3>
      <ReportedBalance balance={group.balance} />
      <p className="purpose-count">{formatCount(group.count, group.singular, group.plural)}</p>
      <p>{group.context}</p>
    </li>
  );
}
