import { formatBalance, type Balance } from "./savingsReport";

export const missingBalanceLabel = "אין יתרה מדווחת";

export function ReportedBalance({ balance, inline = false }: { balance: Balance; inline?: boolean }) {
  const Container = inline ? "span" : "div";
  const Line = inline ? "span" : "p";

  if (balance.amount === null) {
    return <Line className="missing-balance">{missingBalanceLabel}</Line>;
  }

  return (
    <Container className="balance-value">
      <Line className="balance-amount">
        <bdi dir="ltr">{formatBalance(balance.amount)}</bdi>
      </Line>
      {balance.hasMissingBalance && <Line className="partial-balance">סכום חלקי</Line>}
    </Container>
  );
}
