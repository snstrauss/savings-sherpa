import { useState } from "react";
import { overviewHref, type ReportLocation, type ReportView } from "./reportNavigation";
import { ReportHeader } from "./savings-report/ReportHeader";
import { ReportOverview } from "./savings-report/ReportOverview";
import type { SavingsReport } from "./savings-report/savingsReport";

type AppProps = {
  report: SavingsReport;
  location: ReportLocation;
};

export function App({ report, location }: AppProps) {
  const [view, setView] = useState(location.view);

  function selectView(nextView: ReportView) {
    window.history.replaceState(window.history.state, "", overviewHref(report.scenarioId, nextView));
    setView(nextView);
  }

  return (
    <>
      <ReportHeader report={report} />
      <main className="page-content">
        <ReportOverview report={report} view={view} onViewChange={selectView} />
      </main>
    </>
  );
}
