# Savings Sherpa — dashboard prototype spec

**Version 0.6 · 26 November 2026**

Build a desktop-first Hebrew dashboard that helps someone make sense of a savings report. The prototype opens with savings access and also groups the same report by purpose, product type, or managing provider. It should take a user from the reported total to an understandable breakdown and let them see the individual holdings behind a product type or provider subtotal. A separate sources screen lets the user see what they could add and try adding reports one at a time.

## 1. Product intent

Savings Sherpa is a personal financial map. The first thing the user wants is a picture of their situation they can hold in their head. The report already has formal product names and figures. The dashboard helps the user see how those figures fit together, then lets them read the same information using the terminology found in the report.

The wider product is meant to help users make sense of information from Israeli services such as הר הכסף and הר הביטוח. Over time, the map could help users investigate questions like “Can I afford to take a lower-paying job?” and “When could I retire?” The first iteration focuses on understanding reported savings. It should also make the next piece of information worth finding clear, such as withdrawal dates or conditions.

A successful prototype lets someone explain how much savings the report shows, open a category to see which holdings make up its balance, and find the right source when they want to add more information.

## 2. Inputs and implementation decisions

| Input | Use |
| --- | --- |
| [Figma comparison board](https://www.figma.com/design/AMk8VmZWArXCb3rMo6FbWj/Untitled?node-id=5-40) | Overview of the two concepts and their shared components. |
| [A · לפי ייעוד](https://www.figma.com/design/AMk8VmZWArXCb3rMo6FbWj/Untitled?node-id=5-47) | Reference for the purpose view. |
| [B · לפי סוג מוצר](https://www.figma.com/design/AMk8VmZWArXCb3rMo6FbWj/Untitled?node-id=5-67) | Reference for the product-type view. |
| [savings-sherpa-mock-data.json](https://chatgpt.com/library?file_id=libfile_341572eabed48191941bf10166b86368&account_id=personal) | Development fixture for holdings, labels and four test scenarios. Place the JSON in the project as a local development fixture. |

**Confirmed direction:** Hebrew and RTL throughout the interface. Keep the visual identity and hierarchy of the Hebrew Figma frames.

**Prototype decisions for this build:** Default to `לפי זמינות למשיכה` and use `mixed-portfolio` on initial load. The switch and reduced-width layout extend the desktop Figma concepts. Retain the `Savings Sherpa` wordmark as drawn. “sharpa” is the project name used in discussion, so branding can be revisited independently of this build.

Use the existing React and TypeScript frontend. Keep data selection and aggregation separate from the view components. The prototype includes the overview, a product-type detail view, and a separate data-sources view. Use the existing fixture for holdings. Simulate adding a source with a local status change. File uploads, report previews, parsing, account connections, real-world withdrawal eligibility rules, and cash-flow or retirement modeling are future iterations.

## 3. Dashboard experience

### Navigation

Add two primary destinations to the shared shell, `תמונת מצב` and `מקורות מידע`. The view switch belongs inside the overview. Each row in `לפי סוג מוצר` opens an inline preview with a link to the product-type detail view. Use the Figma frames for the purpose and product-type views and the supplied screenshots for the provider cards.

### Shared shell

1. White header with the green mark and wordmark on the right. Show `נתוני דוגמה` and the report as-of date on the left in the form `נכון ל־{תאריך}`.
2. Right-aligned page title and subtitle for the selected view. Place the existing native radio control below the intro and above the summary banner. Label it `אופן תצוגה` with the visible options `לפי זמינות למשיכה`, `לפי ייעוד`, `לפי סוג מוצר`, and `לפי גוף מנהל`. Use native links for destinations and native buttons for actions.
3. Shared dark-green summary banner with `סך החיסכון לפי הדוח` and the prominent amount on the right. Put the product count and a short list of the product families present in the scenario on the left. The full sample reads `12 מוצרים בדוח` and `קרנות פנסיה, קרנות השתלמות וקופות גמל להשקעה`. Use singular copy for one product.
4. Switching views updates the intro, breakdown and note. It keeps the report date, total, product count and fixture scenario the same. The Figma comparison heading, A/B captions and component showcase are design-board annotations.

### Starting view · לפי זמינות למשיכה

Ask `כמה מהחיסכון שלי זמין למשיכה?` and lead with the confirmed amount before tax or fees as of the report date. Show the full reported savings total separately. Group the reported amounts by availability now, a known future date, an unresolved condition, or unknown access. Show the shares of the known total in a segmented bar. Expand groups in place to see product types, providers, amounts, and any known dates and conditions.

Use the local feature spec for the classification rules and fixture examples.

Place `מתי עוד כסף יהיה זמין לי?` directly below the access breakdown. Start at the report date, then show each confirmed future release date with its products, released amount, and running total of known available amounts. Combine releases on the same date. Keep missing amounts visible and mark known running totals as partial when amounts are missing.

### A · לפי ייעוד

- Title `למה הכסף שלי מיועד?`
- Subtitle `תמונת מצב של החיסכון לפנסיה, קרנות ההשתלמות וההשקעות.` For the single-product scenario, use the more general `תמונת מצב של החיסכון שמופיע בדוח.`
- Below the summary, show `איפה הכסף שלי נמצא` and three equal cards at the desktop reference width. Render only groups that contain products, in the order below from right to left. Each card has a name, balance, product count and one line of context.

| Order | Card | Group membership | Full sample | Context |
| --- | --- | --- | --- | --- |
| 1 | חיסכון לפנסיה | `comprehensive_pension`, `general_pension` | ₪885,010 · 5 קרנות פנסיה | כסף שנצבר בקרנות הפנסיה. |
| 2 | קרנות השתלמות | `study_fund` | ₪312,060 · 5 קרנות השתלמות | מועדי המשיכה משתנים בין הקרנות. |
| 3 | חיסכון להשקעה | `investment_provident_fund` | ₪91,970 · 2 קופות גמל להשקעה | תנאי המשיכה חסרים בדוח. |

End with the pale-green note `לכמה כסף יש לי גישה עכשיו?` followed by `כדי לדעת כמה כסף זמין למשיכה, צריך לבדוק את מועדי המשיכה והתנאים.` Treat it as explanatory copy. See the savings-access view for the information supplied by the mock report.

### B · לפי סוג מוצר

- Title `אילו מוצרים פיננסיים יש לי?`
- Subtitle `כמה כסף יש בכל סוג של מוצר שמופיע בדוח?`
- Below the summary, put the `התפלגות החיסכון` card on the right and a wider stack of product-type rows on the left. Each row puts the formal product label and count on the right and the balance on the left. Make the full row a control that expands and collapses its holdings preview. Use the fixture's Hebrew labels and stable order below. Omit absent types.
- The breakdown card has a horizontal stacked bar starting with the first category at the right edge, then a text legend in the same order. Derive segment widths from unrounded shares and round the visible labels to the nearest whole percentage point. The legend carries the category names and percentages independently of the colors.

| Type | Label | Full sample | Legend | Color |
| --- | --- | --- | --- | --- |
| `comprehensive_pension` | קרן פנסיה חדשה מקיפה | ₪746,474 · 3 קרנות | 58% | `#23594B` |
| `general_pension` | קרן פנסיה חדשה כללית | ₪138,536 · 2 קרנות | 11% | `#61927F` |
| `study_fund` | קרן השתלמות | ₪312,060 · 5 קרנות | 24% | `#C6A369` |
| `investment_provident_fund` | קופת גמל להשקעה | ₪91,970 · 2 קופות | 7% | `#8C9DB2` |

End with the pale-green note `מה כלול בסכום?`. For complete data use `הסכום כולל את 12 המוצרים שמופיעים בדוח הזה.`, with the dynamic count and singular form. For a partial total use `הסכום כולל רק מוצרים שעבורם מופיעה יתרה בדוח.` When every balance is missing, use `בדוח הזה לא מופיעות יתרות עבור המוצרים.`

### C · לפי גוף מנהל

- Use the title `איפה הכסף שלי?` above the shared report summary.
- Group products by provider ID. Show the fixture’s provider name, account count, reported subtotal, and share of the report’s known balances. Sort by known subtotal descending with unknown subtotals last. Omit the bar when the provider subtotal is unknown or the report has no positive known total.
- The first card spans two columns. The remaining cards flow right to left in two columns. At narrow widths, use one column.
- Expand one card at a time in place. Use `+` when collapsed and `−` when expanded. Show one row per product with its type and balance, ordered by known balance descending with missing balances last. Keep repeated product types as separate rows.
- Open directly with `?view=provider`. Preserve the selected scenario when switching views and when visiting `מקורות מידע` and returning.

## 4. Product-type detail

Expanding a product-type row reveals one line per holding with its managing institution and balance. Keep the user in the overview and show one preview at a time. Place a small `לתצוגה מפורטת` link below the holdings.

That link opens the dedicated detail view. Lead with the selected formal type name, its reported subtotal and its holding count. Under `הקרנות בדוח` or `הקופות בדוח`, show one row per matching holding in the selected scenario. Each row shows the managing institution (`גוף מנהל`), reported reference when available, reported status, and balance. Show the report as-of date in the header. On narrow screens, stack the fields within each holding.

Use the fixture's provider and status labels. Two holdings at the same institution remain separate rows, even if their references are identical. Use `id` for identity. Preserve a reported zero, display `אין יתרה מדווחת` for an unknown balance, and use the same partial-subtotal rules as the overview. Order holdings by known balance, highest first, followed by missing balances. Keep fixture order for ties.

For `קרן פנסיה חדשה כללית` in the default scenario, the detail must reconcile to `138,536 ₪` across two rows:

| הגוף המנהל | אסמכתה | סטטוס | יתרה |
| --- | --- | --- | --- |
| אופק דמו פנסיה וגמל | DEMO-0042 | ריסק זמני | 138,520 ₪ |
| פסגה דמו פנסיה / מסלולים | DEMO-0091 | לא פעיל | 16 ₪ |

Provide `חזרה לסוגי המוצרים`. This link returns the user to the product-type overview for the same scenario. Browser Back after following the detail link also returns to that overview. Give the detail URL enough information to reopen the same scenario and type. If the type is absent or invalid, fall back to the product-type overview for that scenario.

## 5. Data sources

The `מקורות מידע` screen lists every source in the first prototype, including ones the user has yet to add. For each source, show what it can contribute, its status, and an action when available. The user can add either supported source first, leave the screen at any point, and return to a working overview.

| Source | What it can contribute | Prototype behavior |
| --- | --- | --- |
| תוצאות החיפוש בהר הכסף | אינדיקציה לחסכונות לא פעילים שכדאי לבדוק מול הגוף המנהל. | `הוספת דוח` marks this sample source as `הדוח נוסף`. |
| פירוט חיובי כרטיס אשראי | תמונה של חיובי הכרטיס בתקופת הדוח. | `הוספת דוח` marks this sample source as `הדוח נוסף`. |
| דוח תנועות בחשבון הבנק | תמונה של תנועות כמו הכנסות, העברות ותשלומים מחשבון הבנק. | Optional next source. Show `בהמשך` in the catalog for this iteration. |

Supported sources start at `טרם נוסף`. Selecting `הוספת דוח` updates that source's status immediately and keeps the user on the catalog. Keep one entry per source and retain the two statuses during in-app navigation. The overview works before any source is added.

## 6. Data and calculation rules

- Load one item from `scenarios[]` at a time. Allow a preview override via `?scenario=<id>` so all four states can be opened directly. Fall back to `mixed-portfolio` for an absent or unrecognized ID.
- Read `reportAsOfDate` as a date-only field. Use the fixture's `he-IL` locale, `ILS` currency and `labelsHe.productTypes`. Format balances as whole shekels and render date and currency correctly in the RTL layout. Isolate mixed-direction values and keep the currency symbol with the amount.
- Count all product rows in the selected scenario. Identify rows by `id`. The display-only `reportedReference` can repeat. Include active, inactive and temporary-risk records in counts and balances. Preserve small reported amounts.
- Aggregate `balanceIls` by product type and map each type to exactly one purpose group. Use the same selected rows for both views. Use whole-shekel values for arithmetic. Aggregate balances from the holdings in the savings report. Projected monthly pensions, salaries, fees, and data added through the הר הכסף and credit card reports do not enter this calculation.
- A reported `0` is a known balance. `null` means the value is missing. An aggregate with at least one known value shows the sum of known balances. If that aggregate also has a missing balance, label the displayed sum `סכום חלקי`. When every balance in an aggregate is missing, display `אין יתרה מדווחת` in place of the amount. Show `יש מוצרים ללא יתרה מדווחת` next to the shared total whenever any product is missing a balance.
- Compute shares against the total of known balances. If the report is partial, show `לפי היתרות הידועות בלבד` in the breakdown card. A known zero can appear as 0% in the legend when the denominator is positive. A type with all balances missing displays `אין יתרה מדווחת` in the legend and has no chart segment. If there is no positive known total, replace the bar and legend with `אין יתרות חיוביות להצגת התפלגות`.
- An empty scenario keeps the header and replaces the summary and breakdown with `אין מוצרים להצגה` and `בדוח הזה אין מוצרים שאפשר להציג.` The empty state has no savings amount or view switch.

## 7. Layout and visual system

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

Set `lang="he"` and `dir="rtl"` on the page and use logical CSS properties. At reduced widths let cards reflow and stack the breakdown above the row list. On mobile, stack summary columns with the amount first. Keep Hebrew labels readable and allow long labels and large amounts to fit without horizontal scrolling. Use semantic headings and lists. If the legend fully describes the chart, hide the decorative bar from assistive technology.

## 8. Acceptance checks

| Scenario or interaction | Expected result |
| --- | --- |
| Default `mixed-portfolio` | Both views show ₪1,289,040 and 12 products. A shows three groups. B shows four product types in the table order above. Amounts match the fixture and the Figma sample. |
| Switch between A and B | The intro, breakdown and note change, and the selected option is visible. Report date, amount and count remain consistent. |
| `partial-import` | Three products and ₪112,840 in known balances. The overall amount is partial. The study-fund group and type show a partial ₪0 from one known zero and one missing balance. The product view identifies the share as based on known balances and shows 100% pension / 0% study funds. |
| `one-large-product` | One product and ₪2,148,720. A shows only the pension card. B shows one row and a 100% segment. Singular counts read naturally. |
| `empty-portfolio` | The shared header and empty message render cleanly. |
| Missing balances or all zeros in an added test case | All missing gives an unknown amount. All reported zeros gives ₪0. Neither state renders a proportional bar. |
| Product-type holdings | Expand `קרן פנסיה חדשה כללית` in place. Verify the two holdings add to 138,536 ₪. Expand another row to close the first. Follow `לתצוגה מפורטת` and return to the same product-type overview and scenario. |
| Provider holdings | In the mixed report, expand אופק דמו פנסיה וגמל. Verify four products totaling ₪976,770, including two separate investment fund rows. Open another card and verify the first closes. Check zero and unknown balances in the partial report. |
| Partial and small holdings | Open the study-fund detail in `partial-import`. Verify the reported zero and missing balance appear as separate states. In the default scenario, the 16 ₪ holding remains visible. |
| Data sources | Open `מקורות מידע`. Use `הוספת דוח` for the credit card report first, then for הר הכסף. Verify that each action updates only its source, both statuses survive in-app navigation, each source has one entry, and the savings total remains the same. The bank report is visible with `בהמשך`. |
| Desktop and narrow widths | Compare both overview views to their Figma frames around 1,380 px. At 360 px verify that all screens fit without sideways scrolling and that fields stack within each holding. |

Once the prototype runs, try three tasks: identify where most of the reported savings sit, open a product type and explain which holdings make up its balance, and find where to add a credit card report without having to provide any other source first.
