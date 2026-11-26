import { formatBalance, type Balance } from "./savingsReport";

export const missingBalanceLabel = "אין יתרה מדווחת";

export function ReportedBalance({ balance }: { balance: Balance }) {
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
