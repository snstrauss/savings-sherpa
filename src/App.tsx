import { useState } from "react";
import { overviewHref, type ReportLocation, type ReportView } from "./reportNavigation";
import { ReportHeader } from "./savings-report/ReportHeader";
import { ReportOverview } from "./savings-report/ReportOverview";
import { ProductTypeDetail } from "./savings-report/by-product-type/ProductTypeDetail";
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
        <SavingsScreen report={report} location={location} view={view} onViewChange={selectView} />
      </main>
    </>
  );
}

type SavingsScreenProps = AppProps & {
  view: ReportView;
  onViewChange: (view: ReportView) => void;
};

function SavingsScreen({ report, location, view, onViewChange }: SavingsScreenProps) {
  const detailType = location.screen === "holdings"
    ? report.productTypes.find(({ id }) => id === location.productType)
    : undefined;

  return detailType
    ? <ProductTypeDetail type={detailType} scenarioId={report.scenarioId} />
    : <ReportOverview report={report} view={view} onViewChange={onViewChange} />;
}
