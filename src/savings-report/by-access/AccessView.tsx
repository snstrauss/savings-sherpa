import { ReportedBalance } from "../ReportedBalance";
import { ReportSummary } from "../ReportSummary";
import { formatBalance, formatReportDate, type SavingsReport } from "../savingsReport";
import { SavingsTimeline } from "./SavingsTimeline";
import { getSavingsAccess, type AccessGroup, type AvailableAmount } from "./savingsAccess";
import "./access.css";

export function AccessView({ report }: { report: SavingsReport }) {
  const access = getSavingsAccess(report.scenarioId, report.asOf, report.balance.amount);

  return (
    <>
      <AccessHeadline available={access.available} dateLabel={report.dateLabel} />
      <ReportSummary report={report} />
      <section className="access-breakdown" aria-labelledby="access-breakdown-title">
        <h2 id="access-breakdown-title">פירוט לפי זמינות למשיכה</h2>
        <AccessBar groups={access.groups} />
        <ul className="access-groups" role="list">
          {access.groups.map((group) => <AccessGroupCard key={group.id} group={group} />)}
        </ul>
      </section>
      <SavingsTimeline asOf={report.asOf} available={access.available} groups={access.groups} />
    </>
  );
}

function AccessHeadline({ available, dateLabel }: { available: AvailableAmount; dateLabel: string }) {
  return (
    <section className="access-headline" aria-labelledby="access-headline-title">
      <h2 id="access-headline-title">זמין למשיכה במועד הדוח</h2>
      <p className="access-amount">
        {available.amount === null ? "לא ידוע" : <bdi dir="ltr">{formatBalance(available.amount)}</bdi>}
      </p>
      <p>נכון ל־{dateLabel}{available.amount !== null && " · לפני מס או עמלות"}</p>
      {available.uncertain && <p>חסר מידע שעשוי לשנות את סכום החיסכון הזמין למשיכה.</p>}
    </section>
  );
}

function AccessBar({ groups }: { groups: AccessGroup[] }) {
  const segments = groups.filter(({ share }) => share !== null && share > 0);
  if (segments.length === 0) return null;

  return (
    <div className="access-bar" aria-hidden="true">
      {segments.map(({ id, share }) => <span key={id} data-access={id} style={{ flexGrow: share ?? 0 }} />)}
    </div>
  );
}

function AccessGroupCard({ group }: { group: AccessGroup }) {
  return (
    <li>
      <details className="access-group" name="savings-access">
        <summary>
          <span className="access-group-title"><span data-access={group.id} aria-hidden="true" />{group.title}</span>
          <ReportedBalance balance={group.balance} inline />
          <span className="access-mark" aria-hidden="true" />
        </summary>
        <ul className="access-rows" role="list">
          {group.rows.map((row) => <AccessProductRow key={row.id} row={row} />)}
        </ul>
      </details>
      {group.id === "unknown" && <p className="access-hint">חפשו בדוח את מועד הנזילות ותנאי המשיכה.</p>}
    </li>
  );
}

function AccessProductRow({ row }: { row: AccessGroup["rows"][number] }) {
  return (
    <li>
      <div>
        <strong>{row.productType}</strong>
        <p>{row.provider}</p>
        {row.releaseDate && <p>מועד מדווח · {formatReportDate(row.releaseDate)}</p>}
        {row.condition && <p>{row.condition}</p>}
      </div>
      <ReportedBalance balance={{ amount: row.balanceIls, hasMissingBalance: false }} inline />
    </li>
  );
}
