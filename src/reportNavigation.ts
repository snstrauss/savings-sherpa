export type ReportView = "purpose" | "product-type";

export function readReportLocation(search: string) {
  const params = new URLSearchParams(search);
  const screen = params.get("screen");
  const view: ReportView = screen === "holdings" || params.get("view") === "product-type"
    ? "product-type"
    : "purpose";

  return { screen, view, productType: params.get("type") };
}

export type ReportLocation = ReturnType<typeof readReportLocation>;

export function overviewHref(scenarioId: string, view: ReportView) {
  const params = new URLSearchParams({ scenario: scenarioId });
  if (view === "product-type") params.set("view", view);
  return `?${params}`;
}

export function holdingsHref(scenarioId: string, type: string) {
  return `?${new URLSearchParams({ scenario: scenarioId, screen: "holdings", type })}`;
}

export function sourcesHref(scenarioId: string, view: ReportView) {
  return `?${new URLSearchParams({ scenario: scenarioId, view, screen: "sources" })}`;
}
