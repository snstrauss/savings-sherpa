import { useId } from "react";
import { ReportedBalance } from "./ReportedBalance";
import { formatCount, type SavingsReport } from "./savingsReport";

export function ReportSummary({ report }: { report: Pick<SavingsReport, "balance" | "count" | "families"> }) {
  const titleId = useId();

  return (
    <section className="report-summary" aria-labelledby={titleId}>
      <div className="summary-total">
        <h2 id={titleId}>סך החיסכון לפי הדוח</h2>
        <ReportedBalance balance={report.balance} />
        {report.balance.hasMissingBalance && (
          <p className="summary-caveat">יש מוצרים ללא יתרה מדווחת</p>
        )}
      </div>
      <div className="summary-coverage">
        <p>{formatCount(report.count, "מוצר בדוח", "מוצרים בדוח")}</p>
        <p>{report.families}</p>
      </div>
    </section>
  );
}
