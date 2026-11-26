import type { ReportView } from "../reportNavigation";
import { ReportSummary } from "./ReportSummary";
import { ReportViewSwitch } from "./ReportViewSwitch";
import { ProductTypeView } from "./by-product-type/ProductTypeView";
import { PurposeView } from "./by-purpose/PurposeView";
import { ProviderView } from "./by-provider/ProviderView";
import { AccessView } from "./by-access/AccessView";
import type { SavingsReport } from "./savingsReport";

type ReportOverviewProps = {
  report: SavingsReport;
  view: ReportView;
  onViewChange: (view: ReportView) => void;
};

export function ReportOverview({
  report,
  view,
  onViewChange,
}: ReportOverviewProps) {
  if (report.count === 0) return <EmptyReport />;

  return (
    <>
      <OverviewIntro view={view} count={report.count} />
      <ReportViewSwitch view={view} onChange={onViewChange} />
      {view !== "access" && <ReportSummary report={report} />}
      <OverviewBreakdown report={report} view={view} />
    </>
  );
}

function OverviewBreakdown({ report, view }: Pick<ReportOverviewProps, "report" | "view">) {
  switch (view) {
    case "access":
      return <AccessView report={report} />;
    case "purpose":
      return <PurposeView groups={report.groups} />;
    case "provider":
      return <ProviderView scenarioId={report.scenarioId} total={report.balance.amount} />;
    case "product-type":
      return (
        <ProductTypeView
          productTypes={report.productTypes}
          balance={report.balance}
          count={report.count}
          scenarioId={report.scenarioId}
        />
      );
  }
}

const overviewCopy = {
  access: {
    title: "כמה מהחיסכון שלי זמין למשיכה?",
    subtitle: "מה זמין במועד הדוח, ומה תלוי בתאריך או בתנאי משיכה?",
  },
  purpose: {
    title: "למה הכסף שלי מיועד?",
    subtitle: "תמונת מצב של החיסכון לפנסיה, קרנות ההשתלמות וההשקעות.",
  },
  "product-type": {
    title: "אילו מוצרים פיננסיים יש לי?",
    subtitle: "כמה כסף יש בכל סוג של מוצר שמופיע בדוח?",
  },
  provider: {
    title: "איפה הכסף שלי?",
    subtitle: "איך החיסכון בדוח מתחלק בין הגופים המנהלים?",
  },
};

function OverviewIntro({ view, count }: { view: ReportView; count: number }) {
  const { title, subtitle } = overviewCopy[view];
  const description =
    view === "purpose" && count === 1
      ? "תמונת מצב של החיסכון שמופיע בדוח."
      : subtitle;

  return (
    <div className="dashboard-intro">
      <h1>{title}</h1>
      <p>{description}</p>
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
