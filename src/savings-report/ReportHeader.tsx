import type { SavingsReport } from "./savingsReport";

type ReportHeaderProps = {
  report: Pick<SavingsReport, "asOf" | "dateLabel">;
  overviewUrl: string;
  sourcesUrl: string;
  showingSources: boolean;
};

export function ReportHeader({ report, overviewUrl, sourcesUrl, showingSources }: ReportHeaderProps) {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <div className="wordmark">
          <span className="brand-mark" aria-hidden="true" />
          <bdi lang="en" dir="ltr">Savings Sherpa</bdi>
        </div>
        <nav className="site-nav" aria-label="ניווט ראשי">
          <a href={overviewUrl} aria-current={showingSources ? undefined : "page"}>תמונת מצב</a>
          <a href={sourcesUrl} aria-current={showingSources ? "page" : undefined}>מקורות מידע</a>
        </nav>
        <div className="report-meta">
          <span>נתוני דוגמה</span>
          <time dateTime={report.asOf}>נכון ל־{report.dateLabel}</time>
        </div>
      </div>
    </header>
  );
}
