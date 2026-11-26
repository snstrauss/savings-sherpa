import { createRoot } from "react-dom/client";
import { App } from "./App";
import { readReportLocation } from "./reportNavigation";
import { getSavingsReport } from "./savings-report/savingsReport";

import "@fontsource/heebo/hebrew-400.css";
import "@fontsource/heebo/hebrew-500.css";
import "@fontsource/heebo/hebrew-700.css";
import "@fontsource/heebo/latin-400.css";
import "@fontsource/heebo/latin-500.css";
import "@fontsource/heebo/latin-700.css";
import "@fontsource/frank-ruhl-libre/hebrew-400.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/dm-sans/latin-700.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "./styles.css";
import "./savings-report/report.css";

const { search } = window.location;

createRoot(document.getElementById("root")!).render(
  <App report={getSavingsReport(search)} location={readReportLocation(search)} />,
);
