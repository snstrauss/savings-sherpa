# Savings Sherpa dashboard prototype

Status: ready-for-agent

## Problem Statement

A savings report lists products and balances, but its formal names and individual entries make it hard to see the total, where most of the money sits, and what the report can tell someone about access to it. Readers also need to see the individual holdings behind each subtotal and know where they can add another source as their financial picture grows.

## Solution

Build a desktop-first Hebrew RTL dashboard that displays one synthetic savings report at a time. Show the report date, reported savings total and product count, then let users start with savings access and switch to breakdowns by purpose, product type, and managing provider. Explain when the total is partial and what information the user still needs to determine how much they can withdraw. Let readers open the holdings behind each product type or provider and use a separate catalog to try adding sample sources independently.

## User Stories

1. As someone opening the dashboard, I want to see that it starts with the savings in one report, so that I understand how this fits into a financial picture I can build over time.
2. As a Hebrew reader, I want Hebrew text and a right-to-left layout, so that I can read and navigate the dashboard naturally.
3. As someone trying the prototype, I want the header to identify the data as sample data, so that I know whose figures I am looking at.
4. As a report reader, I want to see the date the balances refer to, so that I know when the snapshot was taken.
5. As a report reader, I want the total in whole shekels, so that I can understand the scale of savings at a glance.
6. As a report reader, I want a product count and a list of the product families present, so that I can see what the report covers.
7. As someone opening the dashboard for the first time, I want to start with savings access, so that I can see how much was available for withdrawal on the report date.
8. As a report reader, I want to switch between access, purpose, product type, and provider without changing the underlying report, so that I can compare different breakdowns of the same savings.
9. As a report reader, I want the date, total and count to match across views, so that I can compare the breakdowns against the same baseline.
10. As someone unfamiliar with product terminology, I want savings grouped by their usual purpose, so that I can tell where most of my reported savings sit.
11. As a report reader, I want each purpose group to show its total, count and context, so that I can explain what the group represents.
12. As someone cross-checking a line in the report, I want a breakdown labeled with the report's formal product types, so that I can recognize the corresponding category.
13. As a report reader, I want a count and balance for each product type, so that I can compare the categories.
14. As a visual reader, I want to see a proportional bar and a percentage legend, so that I can quickly see how the total is distributed.
15. As a reader who cannot distinguish the chart colors, I want names and shares in the legend text, so that I can read the distribution independently of color.
16. As a report reader, I want the breakdown to show categories present in the report, so that I can identify the kinds of savings listed.
17. As a report reader, I want inactive products, temporary-risk products and small balances included, so that I can reconcile the dashboard with the report.
18. As a report reader, I want products with repeated reference numbers counted individually, so that I can reconcile repeated references with distinct entries.
19. As a report reader, I want the total to use reported balances, so that salary, fees and projected monthly pensions stay distinct from accumulated savings.
20. As a report reader, I want a known zero displayed as zero, so that I can distinguish it from a missing value.
21. As a report reader with a missing balance, I want the product counted and the known sum labeled partial, so that I can tell how much of the report the total covers.
22. As a report reader viewing a group or type with no reported balances, I want it labeled as missing a balance, so that I can tell why there is no amount.
23. As a report reader viewing a partial report, I want the chart to explain that its shares use the known balances, so that I can interpret the percentages correctly.
24. As a report reader with no positive known total, I want a clear message in place of the chart, so that I can tell why there is no distribution to compare.
25. As someone wondering how much I can access today, I want to see which withdrawal information I still need, so that I know what to check next.
26. As a report reader with one product, I want natural singular wording, so that the summary and breakdown read clearly.
27. As a report reader with an empty report, I want a clear empty message, so that I can distinguish the absence of products from a known zero balance.
28. As a narrow-screen user, I want labels, amounts and the view switch to fit without sideways scrolling, so that I can use the dashboard on a phone.
29. As a prototype reviewer, I want direct links to each sample scenario, so that I can reproduce and review the dashboard states.

30. As a report reader, I want to expand a product-type row in the overview, so that I can see which holdings make up its subtotal.
31. As a report reader, I want the detail header to show the formal type, subtotal and holding count, so that I can reconcile it with the overview.
32. As a report reader, I want to see each holding’s managing institution, reported reference, status and balance, so that I can identify it in the report.
33. As a report reader, I want separate holding rows and the largest known balances first, so that I can recognize each holding and see where most of the money sits.
34. As a report reader, I want to reopen a detail link and return to the same product-type overview, so that I can keep inspecting the report in context.
35. As someone gathering financial information, I want a catalog of sources and what they contribute, so that I can decide which to add.
36. As someone trying the prototype, I want to add either supported sample source first, so that I can start with the report I have available.
37. As someone switching between screens, I want to see which sources I added when I return, so that I can track what I’ve already provided.
38. As a report reader, I want separate source additions to leave the reported savings total consistent, so that I can still reconcile it with the savings report.
39. As a narrow-screen user, I want holding fields to stack, so that I can read the institution, reference, status and balance on a phone.

## Implementation Decisions

- The provider view groups products by provider ID, shows each provider’s count, subtotal and share of known balances, and expands one card at a time to show individual product types and balances. Sort cards and products by known balance descending with missing balances last. Use a full-width first card and two columns below it, stacking at narrow widths. Keep scenario and view when returning from Data Sources.

- Extend the existing React and TypeScript frontend. Import the local synthetic JSON fixture and keep scenario selection and aggregation separate from the view components. Use the fixture for products, formal labels, locale, currency and the report date.
- Render one scenario at a time. `?scenario=<id>` opens `mixed-portfolio`, `partial-import`, `one-large-product` or `empty-portfolio`. An absent or unrecognized ID opens `mixed-portfolio`. The default view is `לפי זמינות למשיכה`. Use `?view=access` or `?view=purpose` to open either view directly.
- Set the page language to Hebrew and direction to RTL. Use `he-IL` and `ILS` from the fixture. Handle the report date as date-only. Keep the currency symbol with the whole-shekel value and isolate mixed-direction values.
- Use a shared header with the green mark and `Savings Sherpa` wordmark on the right and `נתוני דוגמה` and the report as-of date on the left. The fixture date reads `נכון ל־31 באוקטובר 2026`.
- Add `תמונת מצב` and `מקורות מידע` to the shared shell. Use native links for destinations, buttons for actions and the existing native radio control for the overview switch.
- Give each overview its own intro. Use `למה הכסף שלי מיועד?` with `תמונת מצב של החיסכון לפנסיה, קרנות ההשתלמות וההשקעות.` for the purpose view. For the single-product scenario use `תמונת מצב של החיסכון שמופיע בדוח.` as the subtitle. Use `אילו מוצרים פיננסיים יש לי?` with `כמה כסף יש בכל סוג של מוצר שמופיע בדוח?` for the product-type view. Keep the `אופן תצוגה` switch below the intro and above the shared summary.
- Put `סך החיסכון לפי הדוח` and the reported total on the right of the summary. Put the count and the product families present on the left. Use natural Hebrew singular and plural forms for counts and notes. Switching updates the intro, breakdown and note using the same report, total, families and count.
- Count every product row, including rows with missing balances and all product statuses. Use the product ID as row identity. Reported references can repeat. Sum whole-shekel reported balances, including small values. Keep salaries, fees, projected monthly pensions and the source catalog statuses separate from reported balances.
- Show `איפה הכסף שלי נמצא` above the purpose group cards. The right-to-left order is `חיסכון לפנסיה` for comprehensive and general pension, `קרנות השתלמות` for study funds, and `חיסכון להשקעה` for investment provident funds. Show only groups with products. Group by the usual purpose of the reported product type. Each card shows its label, balance, product count and contextual line as specified in the dashboard design.
- End the purpose view with `לכמה כסף יש לי גישה עכשיו?` and `כדי לדעת כמה כסף זמין למשיכה, צריך לבדוק את מועדי המשיכה והתנאים.` The note explains which information is needed to determine the amount available for withdrawal.
- In the product-type view, place the `התפלגות החיסכון` card on the right and the wider product-type list on the left. Each row has the formal label and count on the right and the amount on the left. Omit absent types. Order the rows and legend as comprehensive pension, general pension, study fund and investment provident fund. Use that order from the right edge of the bar, with the respective colors `#23594B`, `#61927F`, `#C6A369` and `#8C9DB2`.
- For the report, purpose groups and product types, display the known balance sum whenever at least one balance is reported. A `0` is a known balance, and `null` is missing. Label a displayed sum `סכום חלקי` if any contributing balance is missing. If all contributing balances are missing, show `אין יתרה מדווחת` in place of the amount. Next to the shared total, show `יש מוצרים ללא יתרה מדווחת` when any product is missing a balance.
- For a positive known total, calculate product-type shares using the sum of known balances as the denominator. Size bar segments using unrounded shares and round legend values to the nearest whole percentage point. Show `לפי היתרות הידועות בלבד` when balances are missing. A type with a known zero sum has a 0% legend entry. A type with every balance missing shows `אין יתרה מדווחת` in the legend and has no segment. When the known total has no positive value, replace the bar and legend with `אין יתרות חיוביות להצגת התפלגות`.
- End the product-type view with `מה כלול בסכום?`. For complete data, use `הסכום כולל את 12 המוצרים שמופיעים בדוח הזה.` with the actual count and singular wording when appropriate. For a partial total, use `הסכום כולל רק מוצרים שעבורם מופיעה יתרה בדוח.` When every balance is missing, use `בדוח הזה לא מופיעות יתרות עבור המוצרים.`
- For an empty report, keep the shared header and show `אין מוצרים להצגה` and `בדוח הזה אין מוצרים שאפשר להציג.` Omit the savings amount, breakdown and view switch.
- Let each product-type row expand in place to show the institution and balance for each holding. Keep one preview open at a time. End the preview with a small `לתצוגה מפורטת` link to the dedicated detail screen. On that screen, show the formal type name, subtotal, holding count and report date. Under `הקרנות בדוח` or `הקופות בדוח`, show one row per matching holding with its managing institution (`גוף מנהל`), reference when available, reported status and balance. Use the fixture labels, key each holding by ID, and reuse the existing balance rules. Sort known balances highest first, then missing balances, with fixture order for ties. Stack fields within each holding on narrow screens.
- Encode scenario and type in the detail URL. An absent or invalid type falls back to the product-type overview for that scenario. The `חזרה לסוגי המוצרים` link and browser Back after following the detail link both return to that scenario's product-type overview.
- The sources catalog shows what each source contributes. For `תוצאות החיפוש בהר הכסף` and `פירוט חיובי כרטיס אשראי`, show `טרם נוסף` initially. The native `הוספת דוח` button changes that sample source's status to `הדוח נוסף` on the catalog. Keep one item per source and preserve both statuses during in-app navigation. Show `דוח תנועות בחשבון הבנק` with `בהמשך`. The overview works before any source is added.
- Follow the two 1,380 px Figma frames for the visual hierarchy, typography, color, spacing and proportions. The desktop purpose view uses equal columns. At narrower widths, reflow the cards and stack the distribution card above the product-type list. On mobile, stack the summary with the amount first. Use logical CSS properties, semantic headings and lists, and a text legend that fully describes the chart so the decorative bar can be hidden from assistive technology.

### Savings access

- Lead with the available amount before tax or fees on the report date. Keep the reported savings total separate. Show a confirmed positive amount with an uncertainty note when some data is missing. Show `לא ידוע` when missing information could affect the result and there is no confirmed positive amount. Otherwise show the confirmed zero.
- Use explicit mock withdrawal portions. An entry with no amount covers the whole product. For a split product, allocate the unclassified remainder to unknown access. An unconditional release date on or before the report date counts as available. An unresolved condition takes precedence over a date. Keep missing balances separate from unknown access.
- Show populated groups in order: available, known future date, condition, unknown. Size the bar using the known report total when it is positive. Expand one group at a time to see product types, providers, amounts, dates and conditions. Sort dated entries by earliest release. Explain what information to look for by the unknown group.
- Place the savings timeline directly below the access breakdown. Start with the available amount at the report date. Combine confirmed future releases by date, earliest first. Show the products, amount released on that date, and running known amount before deductions. Display dated rows with missing balances and mark running amounts as partial when information is missing. Show a brief message if the report has no confirmed future release dates.

## Testing Decisions

- For savings access, split the ₪152,740 study fund into ₪30,000 available, ₪70,000 dated, and ₪52,740 unknown. The ₪746,280 pension is condition-based. The groups must reconcile to ₪1,289,040. Check a release date equal to the report date, a date with a missing balance, a confirmed zero, unknown access, and the empty state. Check direct links, inline expansion, and Data Sources navigation.
- In the mixed report, verify that the timeline shows ₪30,000 at the report date, ₪100,000 on 1 January 2028, and ₪143,120 on 1 July 2030 after the ₪43,120 study fund release. In the partial report, verify that a known release date remains visible when its balance is missing.

- Open `?view=provider` and check that the report total and provider subtotals reconcile. Expand a provider with repeated product types and verify each product gets its own row. Check exclusive expansion, zero and missing balances, the single-provider and empty scenarios, and the narrow layout.

- Use the rendered app as the single test seam. Continue the existing Chrome DevTools checks through scenario URLs, links, radio options and buttons. Verify what the reader sees and what happens on navigation.
- For the default scenario and an unrecognized preview ID, verify the default savings-access view and the same 12 products and ₪1,289,040 across views. Expect three purpose groups with ₪885,010, ₪312,060 and ₪91,970 in order. Expect four types with ₪746,474, ₪138,536, ₪312,060 and ₪91,970 and legend values 58%, 11%, 24% and 7% in order. Verify that switching changes the intro, breakdown and note while preserving the selected scenario, date, total and count.
- For `partial-import`, verify three products and a partial total of ₪112,840. The study-fund group and type each show a partial ₪0. Verify the product-type note, the chart qualification and the 100% pension and 0% study-fund legend values.
- For `one-large-product`, verify ₪2,148,720, one pension card, one product-type row, a single 100% segment and natural singular Hebrew. For `empty-portfolio`, verify the header and the empty message along with the absence of a savings amount, a breakdown and a view switch.
- Exercise additional report inputs through the dashboard. When all balances are missing, verify the missing amount and the all-missing note. When all balances are reported zeros, verify ₪0. Both states show the message in place of the bar and legend. With a positive total and an entirely missing product type, verify that the type appears in the legend with the missing-balance wording and has no segment.
- Expand general pension in the mixed report and verify the overview stays in place. Expand another row and verify the first closes. Follow the link from the general-pension preview to the detail screen. Verify two holdings with ₪138,520 and ₪16 and a subtotal of ₪138,536. Open study-fund detail in `partial-import` and verify a zero row, a missing-balance row and a partial ₪0 subtotal. Check direct detail links, invalid or absent type fallback, the return link and browser Back within the same scenario.
- Start with the credit card source, then add הר הכסף. Verify independent status changes, one entry per source, the bank source's `בהמשך` label, and persistence when navigating away and back. Confirm that the savings total stays the same.
- Compare the rendered overview to the Figma frames at about 1,380 px. At 360 px check for readable Hebrew and large amounts, stacked holding fields and absence of horizontal scrolling across the screens.
- In a prototype walkthrough, ask the participant to find where most of their reported savings sit, explain the holdings behind a product-type subtotal and find where to add a credit card report first.

## Out of Scope

- Report previews, file uploads, report parsing, live account or source connections, and adding a bank report.
- Editing individual holdings and assigning savings to personal goals.
- Real-world withdrawal eligibility or net payout calculations, cash-flow modeling and retirement projections.
- Branding changes.

## Further Notes

- The [dashboard design](../../designs/savings-sherpa-dashboard-spec.md) holds the Figma references, visual measurements, category wording and complete examples. The view switch and responsive behavior extend those frames.
- The [local synthetic fixture](../../data/savings-sherpa-mock-data.json) is the data source for this build. The [glossary](../../GLOSSARY.md) defines the savings report, savings product, product type, purpose group, reported balance and partial total.
