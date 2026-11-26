import { useId, useState } from "react";
import {
  formatBalance,
  formatCount,
  formatShare,
  type Balance,
  type ProductTypeSummary,
  type PurposeGroup,
  type SavingsReport,
} from "./savingsReport";

export function Dashboard({ report }: { report: SavingsReport }) {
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
  const [view, setView] = useState<View>("purpose");

  return (
    <>
      <DashboardIntro />
      <ViewSwitch view={view} onChange={setView} />
      <ReportSummary report={report} />
      {view === "purpose"
        ? <PurposeBreakdown groups={report.groups} />
        : <ProductTypeBreakdown report={report} />}
    </>
  );
}

type View = "purpose" | "product-type";

const viewOptions: ReadonlyArray<{ value: View; label: string }> = [
  { value: "purpose", label: "לפי ייעוד" },
  { value: "product-type", label: "לפי סוג מוצר" },
];

function ViewSwitch({ view, onChange }: { view: View; onChange: (view: View) => void }) {
  const groupName = useId();

  return (
    <div className="view-switch" role="radiogroup" aria-label="אופן תצוגה">
      {viewOptions.map(({ value, label }) => (
        <label key={value}>
          <input
            name={groupName}
            type="radio"
            value={value}
            checked={view === value}
            onChange={() => onChange(value)}
          />
          <span>{label}</span>
        </label>
      ))}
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

function ReportHeader({ report }: { report: SavingsReport }) {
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

function DashboardIntro() {
  return (
    <div className="dashboard-intro">
      <h1>התמונה הפיננסית שלי, צעד אחר צעד</h1>
      <p>מתחילים עם החיסכון שמופיע בדוח.</p>
    </div>
  );
}

function ReportSummary({ report }: { report: SavingsReport }) {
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

function PurposeBreakdown({ groups }: { groups: PurposeGroup[] }) {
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

function ProductTypeBreakdown({ report }: { report: SavingsReport }) {
  return (
    <>
      <div className="product-breakdown">
        <SavingsDistribution report={report} />
        <ul className="product-list" role="list" aria-label="יתרות לפי סוג מוצר">
          {report.productTypes.map((type) => <ProductTypeRow key={type.id} type={type} />)}
        </ul>
      </div>
      <ReportNote title="מה כלול בסכום?">{getCoverageNote(report)}</ReportNote>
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

function SavingsDistribution({ report }: { report: SavingsReport }) {
  const titleId = useId();
  const hasPositiveBalance = (report.balance.amount ?? 0) > 0;

  return (
    <section className="distribution" aria-labelledby={titleId}>
      <h2 id={titleId}>התפלגות החיסכון</h2>
      {report.balance.hasMissingBalance && <p>לפי היתרות הידועות בלבד</p>}
      {hasPositiveBalance
        ? <DistributionChart types={report.productTypes} />
        : <p>אין יתרות חיוביות להצגת התפלגות</p>}
    </section>
  );
}

function DistributionChart({ types }: { types: ProductTypeSummary[] }) {
  return (
    <>
      <div className="share-bar" aria-hidden="true">
        {types.map(({ id, share }) => share !== null && share > 0 && (
          <span key={id} data-product-type={id} style={{ inlineSize: `${share * 100}%` }} />
        ))}
      </div>
      <ul className="share-legend" role="list">
        {types.map((type) => <LegendEntry key={type.id} type={type} />)}
      </ul>
    </>
  );
}

const missingBalanceLabel = "אין יתרה מדווחת";

function LegendEntry({ type }: { type: ProductTypeSummary }) {
  return (
    <li data-product-type={type.id}>
      <span className="legend-label">
        <span className="legend-dot" aria-hidden="true" />
        {type.title}
      </span>
      {type.share === null
        ? <span className="legend-missing">{missingBalanceLabel}</span>
        : <bdi className="legend-share" dir="ltr">{formatShare(type.share)}</bdi>}
    </li>
  );
}

function getCoverageNote({ balance, count }: SavingsReport) {
  if (balance.amount === null) return "בדוח הזה לא מופיעות יתרות עבור המוצרים.";
  if (balance.hasMissingBalance) return "הסכום כולל רק מוצרים שעבורם מופיעה יתרה בדוח.";
  if (count === 1) return "הסכום כולל את המוצר היחיד שמופיע בדוח הזה.";
  return `הסכום כולל את ${count} המוצרים שמופיעים בדוח הזה.`;
}

function ReportedBalance({ balance }: { balance: Balance }) {
  if (balance.amount === null) {
    return <p className="missing-balance">{missingBalanceLabel}</p>;
  }

  return (
    <div className="balance-value">
      <p className="balance-amount">
        <bdi dir="ltr">{formatBalance(balance.amount)}</bdi>
      </p>
      {balance.hasMissingBalance && <p className="partial-balance">סכום חלקי</p>}
    </div>
  );
}

function ReportNote({ title, children }: { title: string; children: string }) {
  return (
    <section className="report-note">
      <h2>{title}</h2>
      <p>{children}</p>
    </section>
  );
}
