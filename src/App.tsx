import { useState } from "react";
import { ReportHeader } from "./savings-report/ReportHeader";
import { ReportSummary } from "./savings-report/ReportSummary";
import { ReportViewSwitch, type ReportView } from "./savings-report/ReportViewSwitch";
import { PurposeView } from "./savings-report/by-purpose/PurposeView";
import { ProductTypeView } from "./savings-report/by-product-type/ProductTypeView";
import type { SavingsReport } from "./savings-report/savingsReport";

export function App({ report }: { report: SavingsReport }) {
  return (
    <>
      <ReportHeader report={report} />
      <main className="page-content">
        {report.count === 0 ? <EmptyReport /> : <ReportOverview report={report} />}
      </main>
    </>
  );
}

function ReportOverview({ report }: { report: SavingsReport }) {
  const [view, setView] = useState<ReportView>("purpose");

  return (
    <>
      <DashboardIntro />
      <ReportViewSwitch view={view} onChange={setView} />
      <ReportSummary report={report} />
      {view === "purpose"
        ? <PurposeView groups={report.groups} />
        : <ProductTypeView
            productTypes={report.productTypes}
            balance={report.balance}
            count={report.count}
          />}
    </>
  );
}

function DashboardIntro() {
  return (
    <div className="dashboard-intro">
      <h1>התמונה הפיננסית שלי, צעד אחר צעד</h1>
      <p>מתחילים עם החיסכון שמופיע בדוח.</p>
    </div>
  );
}

function EmptyReport() {
  return (
    <div className="empty-report">
      <h1>אין מוצרים להצגה</h1>
      <p>בדוח הזה אין מוצרים שאפשר להציג.</p>
    </div>
  );
}
