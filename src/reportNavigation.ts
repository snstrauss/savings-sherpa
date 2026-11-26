export type ReportView = "access" | "purpose" | "product-type" | "provider";

export function readReportLocation(search: string) {
  const params = new URLSearchParams(search);
  const screen = params.get("screen");
  const selectedView = params.get("view");
  const view: ReportView = screen === "holdings"
    ? "product-type"
    : readOverviewView(selectedView);

  return { screen, view, productType: params.get("type") };
}

function readOverviewView(view: string | null): ReportView {
  return view === "purpose" || view === "product-type" || view === "provider" ? view : "access";
}

export type ReportLocation = ReturnType<typeof readReportLocation>;

export function overviewHref(scenarioId: string, view: ReportView) {
  const params = new URLSearchParams({ scenario: scenarioId, view });
  return `?${params}`;
}

export function holdingsHref(scenarioId: string, type: string) {
  return `?${new URLSearchParams({ scenario: scenarioId, screen: "holdings", type })}`;
}

export function sourcesHref(scenarioId: string, view: ReportView) {
  return `?${new URLSearchParams({ scenario: scenarioId, view, screen: "sources" })}`;
}
