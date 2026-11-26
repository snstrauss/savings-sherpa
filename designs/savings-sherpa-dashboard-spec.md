# Savings Sherpa — dashboard prototype spec

**Version 0.1 · 26 November 2026**

Build a desktop-first Hebrew dashboard that helps someone make sense of a savings report. The first prototype compares two ways to answer “Where is my money?” using the same synthetic portfolio. It should take a user from the reported total to an understandable breakdown, while making clear what the report can tell them about access to the money.

## 1. Product intent

Savings Sherpa is a personal financial map. The first thing the user wants is a picture of their situation they can hold in their head. The report already has formal product names and figures. The dashboard helps the user see how those figures fit together, then lets them read the same information using the terminology found in the report.

The wider product is meant to help users build their financial picture gradually. They can start with a report such as הר הכסף and later add information from other sources, such as stock holdings and credit card activity. Over time, the map could help users investigate questions like “Can I afford to take a lower-paying job?” and “When could I retire?” The first iteration uses mock data to help users understand reported savings. It should also make the next piece of information worth finding clear, such as withdrawal dates or conditions.

A successful prototype lets someone explain, in their own words, how much savings the report shows, where most of it sits, and what they still need to check to know how much they can access. Use the two views to learn which one makes that explanation easier and which one helps them match what they see to the report.

## 2. Inputs and implementation decisions

| Input | Use |
| --- | --- |
| [Figma comparison board](https://www.figma.com/design/AMk8VmZWArXCb3rMo6FbWj/Untitled?node-id=5-40) | Overview of the two concepts and their shared components. |
| [A · לפי ייעוד](https://www.figma.com/design/AMk8VmZWArXCb3rMo6FbWj/Untitled?node-id=5-47) | Reference for the purpose view. |
| [B · לפי סוג מוצר](https://www.figma.com/design/AMk8VmZWArXCb3rMo6FbWj/Untitled?node-id=5-67) | Reference for the product-type view. |
| [savings-sherpa-mock-data.json](https://chatgpt.com/library?file_id=libfile_341572eabed48191941bf10166b86368&account_id=personal) | Source of truth for report data, labels and the four scenarios. Place the JSON in the project as a local development fixture. |

**Confirmed direction:** Hebrew and RTL throughout the interface. Show two ways to read the same report. Keep the visual identity and hierarchy of the Hebrew Figma frames.

**Prototype decisions for this build:** Render one dashboard with a two-option switch, default to `לפי ייעוד`, and use `mixed-portfolio` on initial load. The switch and reduced-width layout extend the desktop Figma concepts. Retain the `Savings Sherpa` wordmark as drawn. “sharpa” is the project name used in discussion, so branding can be revisited independently of this build.

Use the existing frontend stack and conventions if a project exists. For a new project, use React and TypeScript with a local JSON import. Keep data selection and aggregation separate from the view components. Use fixture data throughout this iteration, including the date and labels. The dashboard is an overview with a view switch. Individual product details, real report ingestion and source connections, withdrawal eligibility rules, and cash-flow or retirement modeling are future iterations.

## 3. Dashboard experience

### Shared shell

1. White header with the green mark and wordmark on the right. Place `נתוני דוגמה` and the report as-of date on the left. For this fixture the date reads `נכון ל־31 באוקטובר 2026`.
2. Right-align the shared page title `התמונה הפיננסית שלי, צעד אחר צעד` and subtitle `מתחילים עם החיסכון שמופיע בדוח.` Place a compact switch below the intro and above the summary banner. Label the control `אופן תצוגה` with the visible options `לפי ייעוד` and `לפי סוג מוצר`. Expose selection programmatically and keep keyboard focus stable on switching.
3. Shared dark-green summary banner with `סך החיסכון לפי הדוח` and the prominent amount on the right. Put the product count and a short list of the product families present in the scenario on the left. The full sample reads `12 מוצרים בדוח` and `קרנות פנסיה, קרנות השתלמות וקופות גמל להשקעה`. Use singular copy for one product.
4. Switching views updates the breakdown and note. Both views use the same intro, report date, total, product count and fixture scenario. The Figma comparison heading, A/B captions and component showcase are design-board annotations.

### A · לפי ייעוד

- Purpose groups describe the usual purpose of each product type. A study fund stays in `קרנות השתלמות` even if the person plans to use it for retirement.
- Below the summary, show `איפה הכסף שלי נמצא` and three equal cards at the desktop reference width. Render only groups that contain products, in the order below from right to left. Each card has a name, balance, product count and one line of context.

| Order | Card | Group membership | Full sample | Context |
| --- | --- | --- | --- | --- |
| 1 | חיסכון לפנסיה | `comprehensive_pension`, `general_pension` | ₪885,010 · 5 קרנות פנסיה | כסף שנצבר בקרנות הפנסיה. |
| 2 | קרנות השתלמות | `study_fund` | ₪312,060 · 5 קרנות השתלמות | מועדי המשיכה חסרים בדוח. |
| 3 | חיסכון להשקעה | `investment_provident_fund` | ₪91,970 · 2 קופות גמל להשקעה | תנאי המשיכה חסרים בדוח. |

End with the pale-green note `לכמה כסף יש לי גישה עכשיו?` followed by `כדי לדעת כמה כסף זמין למשיכה, צריך לבדוק את מועדי המשיכה והתנאים.` Treat it as explanatory copy. The fixture has no withdrawal eligibility fields, so the amount available now is unknown.

### B · לפי סוג מוצר

- Below the summary, put the `התפלגות החיסכון` card on the right and a wider stack of product-type rows on the left. Each row puts the formal product label and count on the right and the balance on the left. Use the fixture's Hebrew labels and stable order below. Omit absent types.
- The breakdown card has a horizontal stacked bar starting with the first category at the right edge, then a text legend in the same order. Derive segment widths from unrounded shares and round the visible labels to the nearest whole percentage point. The legend carries the category names and percentages independently of the colors.

| Type | Label | Full sample | Legend | Color |
| --- | --- | --- | --- | --- |
| `comprehensive_pension` | קרן פנסיה חדשה מקיפה | ₪746,474 · 3 קרנות | 58% | `#23594B` |
| `general_pension` | קרן פנסיה חדשה כללית | ₪138,536 · 2 קרנות | 11% | `#61927F` |
| `study_fund` | קרן השתלמות | ₪312,060 · 5 קרנות | 24% | `#C6A369` |
| `investment_provident_fund` | קופת גמל להשקעה | ₪91,970 · 2 קופות | 7% | `#8C9DB2` |

End with the pale-green note `מה כלול בסכום?`. For complete data use `הסכום כולל את 12 המוצרים שמופיעים בדוח הזה.`, with the dynamic count and singular form. For a partial total use `הסכום כולל רק מוצרים שעבורם מופיעה יתרה בדוח.` When every balance is missing, use `בדוח הזה לא מופיעות יתרות עבור המוצרים.`

## 4. Data and calculation rules

- Load one item from `scenarios[]` at a time. Allow a preview override via `?scenario=<id>` so all four states can be opened directly. Fall back to `mixed-portfolio` for an absent or unrecognized ID.
- Read `reportAsOfDate` as a date-only field. Use the fixture's `he-IL` locale, `ILS` currency and `labelsHe.productTypes`. Format balances as whole shekels and render date and currency correctly in the RTL layout. Isolate mixed-direction values and keep the currency symbol with the amount.
- Count all product rows in the selected scenario. Identify rows by `id`. The display-only `reportedReference` can repeat. Include active, inactive and temporary-risk records in counts and balances. Preserve small reported amounts.
- Aggregate `balanceIls` by product type and map each type to exactly one purpose group. Use the same selected rows for both views. Use whole-shekel values for arithmetic. Projected monthly pensions, salaries and fees are separate concepts and excluded from balances.
- A reported `0` is a known balance. `null` means the value is missing. An aggregate with at least one known value shows the sum of known balances. If that aggregate also has a missing balance, label the displayed sum `סכום חלקי`. When every balance in an aggregate is missing, display `אין יתרה מדווחת` in place of the amount. Show `יש מוצרים ללא יתרה מדווחת` next to the shared total whenever any product is missing a balance.
- Compute shares against the total of known balances. If the report is partial, show `לפי היתרות הידועות בלבד` in the breakdown card. A known zero can appear as 0% in the legend when the denominator is positive. A type with all balances missing displays `אין יתרה מדווחת` in the legend and has no chart segment. If there is no positive known total, replace the bar and legend with `אין יתרות חיוביות להצגת התפלגות`.
- An empty scenario keeps the header and replaces the summary and breakdown with `אין מוצרים להצגה` and `בדוח הזה אין מוצרים שאפשר להציג.` The empty state has no savings amount or view switch.

## 5. Layout and visual system

Use the two 1,380 px-wide screen frames as the desktop visual targets. At that width, their 64 px side gutters yield 1,252 px of content. The Figma header is 100 px tall. Main sections have about 28 px of vertical separation. Purpose cards use a three-column grid with 20 px gaps. The product view uses a 420 px breakdown card and an 812 px row list separated by 20 px. Use these as responsive layout proportions with natural content height.

| Role | Figma reference |
| --- | --- |
| Page, cards, border | `#F8F7F2`, `#FFFFFF`, `#D9E0D8` |
| Primary and secondary text | `#152C26`, `#4C6259` |
| Summary background and text | `#15392F`, `#F8F8F0`, muted text `#C3D9CC` |
| Note background | `#E8EFE5` |
| Type | Frank Ruhl Libre for Hebrew display headings, Heebo for UI and body, Instrument Serif for large amounts, DM Sans for the wordmark, IBM Plex Mono for legend percentages. |
| Desktop size anchors | 60 px page title, 76 px summary amount, 48 px purpose-card amounts, 22 px intro copy. |
| Corners | 20 px summary, 18 px cards, 12 px rows, 14 px notes. |

Set `lang="he"` and `dir="rtl"` on the page and use logical CSS properties. At reduced widths let cards reflow and stack the breakdown above the row list. On mobile, stack summary columns with the amount first. Keep Hebrew labels readable, make the two-option switch usable by keyboard, ensure focus is visible and allow long labels and large amounts to fit without horizontal scrolling. Use semantic headings and lists. If the legend fully describes the chart, hide the decorative bar from assistive technology.

## 6. Acceptance checks

| Scenario or interaction | Expected result |
| --- | --- |
| Default `mixed-portfolio` | Both views show ₪1,289,040 and 12 products. A shows three groups. B shows four product types in the table order above. Amounts match the fixture and the Figma sample. |
| Switch between A and B | The breakdown and note change. The title, subtitle, report date, amount and count match across views. The active view is visible and keyboard-operable. |
| `partial-import` | Three products and ₪112,840 in known balances. The overall amount is partial. The study-fund group and type show a partial ₪0 from one known zero and one missing balance. The product view identifies the share as based on known balances and shows 100% pension / 0% study funds. |
| `one-large-product` | One product and ₪2,148,720. A shows only the pension card. B shows one row and a 100% segment. Singular counts read naturally. |
| `empty-portfolio` | The shared header and empty message render cleanly. |
| Missing balances or all zeros in an added test case | All missing gives an unknown amount. All reported zeros gives ₪0. Neither state renders a proportional bar. |
| Desktop and narrow widths | Compare both views to their Figma frames around 1,380 px. At 360 px the hierarchy, long labels, large amounts and keyboard focus remain usable without sideways scrolling. |

Once the prototype runs, try two short tasks in each view: point out where most of the reported savings sit, then find the product type that matches a line in the report. Finally, ask how much can be withdrawn now. The screen should make it easy to explain what information is still missing.
