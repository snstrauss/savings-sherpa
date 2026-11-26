import type { SavingsReport } from "./savingsReport";

export function ReportHeader({ report }: { report: Pick<SavingsReport, "asOf" | "dateLabel"> }) {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <div className="wordmark">
          <span className="brand-mark" aria-hidden="true" />
          <bdi lang="en" dir="ltr">Savings Sherpa</bdi>
        </div>
        <div className="report-meta">
          <span>נתוני דוגמה</span>
          <time dateTime={report.asOf}>נכון ל־{report.dateLabel}</time>
        </div>
      </div>
    </header>
  );
}
