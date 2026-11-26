export type ReportView = "purpose" | "product-type";

export function readReportLocation(search: string) {
  const params = new URLSearchParams(search);
  const view: ReportView = params.get("view") === "product-type"
    ? "product-type"
    : "purpose";

  return { view };
}

export type ReportLocation = ReturnType<typeof readReportLocation>;

export function overviewHref(scenarioId: string, view: ReportView) {
  const params = new URLSearchParams({ scenario: scenarioId });
  if (view === "product-type") params.set("view", view);
  return `?${params}`;
}
