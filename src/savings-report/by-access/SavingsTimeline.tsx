import { ReportedBalance } from "../ReportedBalance";
import { formatReportDate, type Balance } from "../savingsReport";
import { getAccessTimeline, type AccessMilestone } from "./timelineMilestones";
import type { AccessGroup, AvailableAmount } from "./savingsAccess";
import "./access-timeline.css";

type AccessTimelineProps = {
  asOf: string;
  available: AvailableAmount;
  groups: AccessGroup[];
};

export function SavingsTimeline({ asOf, available, groups }: AccessTimelineProps) {
  const { startingBalance, milestones } = getAccessTimeline(available, groups);

  return (
    <section className="access-timeline" aria-labelledby="access-timeline-title">
      <h2 id="access-timeline-title">מתי עוד כסף יהיה זמין לי?</h2>
      <p className="timeline-context">לפי היתרות במועד הדוח, לפני מס או עמלות.</p>
      <ol className="timeline-events" role="list">
        <li className="timeline-event">
          <h3>מועד הדוח · <TimelineDate date={asOf} /></h3>
          <div className="timeline-amount">
            <span>זמין במועד הדוח</span>
            <TimelineAvailableBalance balance={startingBalance} />
          </div>
        </li>
        {milestones.map((milestone) => <TimelineMilestone key={milestone.date} milestone={milestone} />)}
      </ol>
      {milestones.length === 0 && <p className="timeline-context">אין בדוח מועדי שחרור עתידיים ידועים.</p>}
    </section>
  );
}

function TimelineMilestone({ milestone }: { milestone: AccessMilestone }) {
  return (
    <li className="timeline-event">
      <h3><TimelineDate date={milestone.date} /></h3>
      <div className="timeline-amount">
        <span>משתחרר במועד זה</span>
        <ReportedBalance balance={milestone.released} inline />
      </div>
      <ul className="timeline-products" role="list">
        {milestone.products.map(({ id, productType, provider, balanceIls }) => (
          <li key={id} className="timeline-amount">
            <span>{productType} · {provider}</span>
            <ReportedBalance balance={{ amount: balanceIls, hasMissingBalance: false }} inline />
          </li>
        ))}
      </ul>
      <div className="timeline-amount timeline-running">
        <span>סך זמין עד מועד זה</span>
        <TimelineAvailableBalance balance={milestone.running} />
      </div>
    </li>
  );
}

function TimelineAvailableBalance({ balance }: { balance: Balance }) {
  return balance.amount === null
    ? <span className="missing-balance">לא ידוע</span>
    : <ReportedBalance balance={balance} inline />;
}

function TimelineDate({ date }: { date: string }) {
  return <time dateTime={date}>{formatReportDate(date)}</time>;
}
