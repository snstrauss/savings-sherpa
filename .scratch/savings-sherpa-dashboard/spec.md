# Savings Sherpa dashboard prototype

Status: ready-for-agent

## Problem Statement

A savings report lists products and balances, but its formal names and individual entries make it hard to see the total, where most of the money sits, and what the report can tell someone about access to it. This is the first piece of a wider financial picture that the user can build over time as they gather information from more sources.

## Solution

Build a desktop-first Hebrew RTL dashboard that displays one synthetic savings report at a time. Show the report date, reported savings total and product count, then let users switch between a breakdown by purpose group and one by formal product type. Both views describe the same savings products and balances. Explain when the total is partial and what information the user still needs to determine how much they can withdraw.

## User Stories

1. As someone opening the dashboard, I want to see that it starts with the savings in one report, so that I understand how this fits into a financial picture I can build over time.
2. As a Hebrew reader, I want Hebrew text and a right-to-left layout, so that I can read and navigate the dashboard naturally.
3. As someone trying the prototype, I want the header to identify the data as sample data, so that I know whose figures I am looking at.
4. As a report reader, I want to see the date the balances refer to, so that I know when the snapshot was taken.
5. As a report reader, I want the total in whole shekels, so that I can understand the scale of savings at a glance.
6. As a report reader, I want a product count and a list of the product families present, so that I can see what the report covers.
7. As someone opening the dashboard for the first time, I want to start with the purpose view, so that I can orient myself before reading the formal classifications.
8. As a report reader, I want to switch between views without changing the underlying report, so that I can compare two explanations of the same savings.
9. As a report reader, I want the intro, date, total and count to match across views, so that I can compare the breakdowns against the same baseline.
10. As a keyboard user, I want to switch views with visible focus that stays on the control, so that I can compare them without losing my place.
11. As a screen reader user, I want to hear the name and selected option of the view switch, so that I know which breakdown is on screen.
12. As someone unfamiliar with product terminology, I want savings grouped by their usual purpose, so that I can tell where most of my reported savings sit.
13. As a report reader, I want each purpose group to show its total, count and context, so that I can explain what the group represents.
14. As someone cross-checking a line in the report, I want a breakdown labeled with the report's formal product types, so that I can recognize the corresponding category.
15. As a report reader, I want a count and balance for each product type, so that I can compare the categories.
16. As a visual reader, I want to see a proportional bar and a percentage legend, so that I can quickly see how the total is distributed.
17. As a reader who cannot distinguish the chart colors, I want names and shares in the legend text, so that I can read the distribution independently of color.
18. As a report reader, I want the breakdown to show categories present in the report, so that I can identify the kinds of savings listed.
19. As a report reader, I want inactive products, temporary-risk products and small balances included, so that I can reconcile the dashboard with the report.
20. As a report reader, I want products with repeated reference numbers counted individually, so that I can reconcile repeated references with distinct entries.
21. As a report reader, I want the total to use reported balances, so that salary, fees and projected monthly pensions stay distinct from accumulated savings.
22. As a report reader, I want a known zero displayed as zero, so that I can distinguish it from a missing value.
23. As a report reader with a missing balance, I want the product counted and the known sum labeled partial, so that I can tell how much of the report the total covers.
24. As a report reader viewing a group or type with no reported balances, I want it labeled as missing a balance, so that I can tell why there is no amount.
25. As a report reader viewing a partial report, I want the chart to explain that its shares use the known balances, so that I can interpret the percentages correctly.
26. As a report reader with no positive known total, I want a clear message in place of the chart, so that I can tell why there is no distribution to compare.
27. As someone wondering how much I can access today, I want to see which withdrawal information I still need, so that I know what to check next.
28. As a report reader with one product, I want natural singular wording, so that the summary and breakdown read clearly.
29. As a report reader with an empty report, I want a clear empty message, so that I can distinguish the absence of products from a known zero balance.
30. As a narrow-screen user, I want labels, amounts and the view switch to fit without sideways scrolling, so that I can use the dashboard on a phone.
31. As a prototype reviewer, I want direct links to each sample scenario, so that I can reproduce and review the dashboard states.

## Implementation Decisions

- Build a React and TypeScript frontend. Import the local synthetic JSON fixture and keep scenario selection and aggregation separate from the view components. Use the fixture for products, formal labels, locale, currency and the report date.
- Render one scenario at a time. `?scenario=<id>` opens `mixed-portfolio`, `partial-import`, `one-large-product` or `empty-portfolio`. An absent or unrecognized ID opens `mixed-portfolio`. The default view is `לפי ייעוד`.
- Set the page language to Hebrew and direction to RTL. Use `he-IL` and `ILS` from the fixture. Handle the report date as date-only. Keep the currency symbol with the whole-shekel value and isolate mixed-direction values.
- Use a shared header with the green mark and `Savings Sherpa` wordmark on the right and `נתוני דוגמה` and the report as-of date on the left. The fixture date reads `נכון ל־31 באוקטובר 2026`.
- Use `התמונה הפיננסית שלי, צעד אחר צעד` and `מתחילים עם החיסכון שמופיע בדוח.` as the shared title and subtitle. Place the compact `אופן תצוגה` control below the intro and above the shared summary. Use the visible options `לפי ייעוד` and `לפי סוג מוצר`. Expose the selection programmatically, support keyboard input and keep focus on the control when the view changes.
- Put `סך החיסכון לפי הדוח` and the reported total on the right of the summary. Put the count and the product families present on the left. Use natural Hebrew singular and plural forms for counts and notes. Switching updates the breakdown and note using the same report, intro, total, families and count.
- Count every product row, including rows with missing balances and all product statuses. Use the product ID as row identity. Reported references can repeat. Sum whole-shekel reported balances, including small values. Keep salaries, fees and projected monthly pensions separate from reported balances.
- Show `איפה הכסף שלי נמצא` above the purpose group cards. The right-to-left order is `חיסכון לפנסיה` for comprehensive and general pension, `קרנות השתלמות` for study funds, and `חיסכון להשקעה` for investment provident funds. Show only groups with products. Group by the usual purpose of the reported product type. Each card shows its label, balance, product count and contextual line as specified in the dashboard design.
- End the purpose view with `לכמה כסף יש לי גישה עכשיו?` and `כדי לדעת כמה כסף זמין למשיכה, צריך לבדוק את מועדי המשיכה והתנאים.` The note explains which information is needed to determine the amount available for withdrawal.
- In the product-type view, place the `התפלגות החיסכון` card on the right and the wider product-type list on the left. Each row has the formal label and count on the right and the amount on the left. Omit absent types. Order the rows and legend as comprehensive pension, general pension, study fund and investment provident fund. Use that order from the right edge of the bar, with the respective colors `#23594B`, `#61927F`, `#C6A369` and `#8C9DB2`.
- For the report, purpose groups and product types, display the known balance sum whenever at least one balance is reported. A `0` is a known balance, and `null` is missing. Label a displayed sum `סכום חלקי` if any contributing balance is missing. If all contributing balances are missing, show `אין יתרה מדווחת` in place of the amount. Next to the shared total, show `יש מוצרים ללא יתרה מדווחת` when any product is missing a balance.
- For a positive known total, calculate product-type shares using the sum of known balances as the denominator. Size bar segments using unrounded shares and round legend values to the nearest whole percentage point. Show `לפי היתרות הידועות בלבד` when balances are missing. A type with a known zero sum has a 0% legend entry. A type with every balance missing shows `אין יתרה מדווחת` in the legend and has no segment. When the known total has no positive value, replace the bar and legend with `אין יתרות חיוביות להצגת התפלגות`.
- End the product-type view with `מה כלול בסכום?`. For complete data, use `הסכום כולל את 12 המוצרים שמופיעים בדוח הזה.` with the actual count and singular wording when appropriate. For a partial total, use `הסכום כולל רק מוצרים שעבורם מופיעה יתרה בדוח.` When every balance is missing, use `בדוח הזה לא מופיעות יתרות עבור המוצרים.`
- For an empty report, keep the shared header and show `אין מוצרים להצגה` and `בדוח הזה אין מוצרים שאפשר להציג.` Omit the savings amount, breakdown and view switch.
- Follow the two 1,380 px Figma frames for the visual hierarchy, typography, color, spacing and proportions. The desktop purpose view uses equal columns. At narrower widths, reflow the cards and stack the distribution card above the product-type list. On mobile, stack the summary with the amount first. Use logical CSS properties, semantic headings and lists, and a text legend that fully describes the chart so the decorative bar can be hidden from assistive technology.

## Testing Decisions

- Use the rendered dashboard as the single test seam. Load scenarios through their preview URLs, operate the view switch, and assert visible content and accessible state. Use report data as input and the dashboard as output. Treat component structure, aggregation helpers and CSS internals as implementation details. The repository has no existing frontend or tests to reuse.
- For the default scenario and an unrecognized preview ID, verify the default purpose view and the same 12 products and ₪1,289,040 in both views. Expect three purpose groups with ₪885,010, ₪312,060 and ₪91,970 in order. Expect four types with ₪746,474, ₪138,536, ₪312,060 and ₪91,970 and legend values 58%, 11%, 24% and 7% in order. Verify that using the switch preserves the shared content and selected scenario.
- For `partial-import`, verify three products and a partial total of ₪112,840. The study-fund group and type each show a partial ₪0. Verify the product-type note, the chart qualification and the 100% pension and 0% study-fund legend values.
- For `one-large-product`, verify ₪2,148,720, one pension card, one product-type row, a single 100% segment and natural singular Hebrew. For `empty-portfolio`, verify the header and the empty message along with the absence of a savings amount, a breakdown and a view switch.
- Exercise additional report inputs through the dashboard. When all balances are missing, verify the missing amount and the all-missing note. When all balances are reported zeros, verify ₪0. Both states show the message in place of the bar and legend. With a positive total and an entirely missing product type, verify that the type appears in the legend with the missing-balance wording and has no segment.
- Compare both rendered views with the Figma frames at about 1,380 px. At 360 px, verify readable Hebrew, the layout order, visible focus, long labels and large amounts, and the absence of horizontal scrolling. Verify keyboard switching, accessible selection, and the text equivalent of the chart.
- In a prototype walkthrough, ask the participant to explain where most of the reported savings sit, find a type that matches a line in the report, and say what they would need to check to know how much they could withdraw. Observe how each view supports those tasks.

## Out of Scope

- Real report uploads, parsing, ingestion, connections to הר הכסף or הר הביטוח, and additional data sources such as stock holdings and credit card activity.
- Individual product details and personal assignment of savings to goals.
- Withdrawal eligibility or available-to-withdraw calculations, cash-flow modeling and retirement projections.
- Branding changes.

## Further Notes

- The [dashboard design](../../designs/savings-sherpa-dashboard-spec.md) holds the Figma references, visual measurements, category wording and complete examples. The approved shared intro takes precedence over the view-specific headings in the reference frames. The view switch and responsive behavior extend those frames.
- The [local synthetic fixture](../../data/savings-sherpa-mock-data.json) is the data source for this build. The [glossary](../../GLOSSARY.md) defines the savings report, savings product, product type, purpose group, reported balance and partial total.
