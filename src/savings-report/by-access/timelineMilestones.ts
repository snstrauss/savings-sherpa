import { summarizeBalances, type Balance } from "../savingsReport";
import type { AccessGroup, AvailableAmount } from "./savingsAccess";

type AccessRow = AccessGroup["rows"][number];

function groupByReleaseDate(rows: readonly AccessRow[]) {
  const byDate = new Map<string, AccessRow[]>();

  for (const row of rows) {
    // The dated access group contains only rows with confirmed future release dates.
    const date = row.releaseDate!;
    const releases = byDate.get(date);
    if (releases) releases.push(row);
    else byDate.set(date, [row]);
  }

  return byDate;
}

function addRelease(running: Balance, released: Balance): Balance {
  const { amount } = summarizeBalances([
    { balanceIls: running.amount },
    { balanceIls: released.amount },
  ]);
  return { amount, hasMissingBalance: running.hasMissingBalance || released.hasMissingBalance };
}

export function getAccessTimeline(available: AvailableAmount, groups: readonly AccessGroup[]) {
  const dated = groups.find(({ id }) => id === "dated");
  const startingBalance = { amount: available.amount, hasMissingBalance: available.uncertain };
  let running = startingBalance;

  // The dated group is already sorted by earliest release date.
  const milestones = [];
  for (const [date, products] of groupByReleaseDate(dated?.rows ?? [])) {
    const released = summarizeBalances(products);
    running = addRelease(running, released);
    milestones.push({ date, products, released, running });
  }

  return { startingBalance, milestones };
}

export type AccessMilestone = ReturnType<typeof getAccessTimeline>["milestones"][number];
