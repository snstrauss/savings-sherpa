# 03: Compare the same report by product type

**What to build:** Let the reader switch between purpose groups and formal product types for the same savings report. Show the distribution of known balances and explain what the reported total covers.

**Blocked by:** [02 · Open all four mock reports by URL](02-mock-report-previews.md).

**Status:** ready-for-agent

[Dashboard spec](../spec.md)

- [ ] Open nonempty reports in `לפי ייעוד`. Place the `אופן תצוגה` switch above the summary, with `לפי ייעוד` and `לפי סוג מוצר` as its options. The selected option is visible and programmatically exposed, and keyboard switching keeps focus on the control. The empty report has no switch.
- [ ] Switching changes the breakdown and note and preserves the selected report, intro, date, total, count and families.
- [ ] For the mixed report, the product-type rows use formal Hebrew labels in the order comprehensive pension, general pension, study fund and investment provident fund. Their amounts are ₪746,474, ₪138,536, ₪312,060 and ₪91,970, with respective product counts 3, 2, 5 and 2. The corresponding legend values are 58%, 11%, 24% and 7%.
- [ ] The stacked bar starts at the right edge and uses unrounded shares for its segment widths. The text legend identifies categories and percentages independently of color. Hide the decorative bar from assistive technology.
- [ ] For `partial-import`, verify the partial ₪112,840 shared total and partial ₪0 study-fund row, the 100% pension and 0% study-fund legend values, and `לפי היתרות הידועות בלבד`. For `one-large-product`, verify a single pension row, natural singular wording and a 100% segment. Omit absent product types.
- [ ] With a positive known total and a type with no reported balance, verify `אין יתרה מדווחת` in that row and its legend entry, with no segment for that type. When all balances are missing or all balances are reported zeros, show `אין יתרות חיוביות להצגת התפלגות` in place of the bar and legend.
- [ ] Verify that `מה כלול בסכום?` uses the correct count for complete reports, describes the known-balance sum for partial reports, and uses `בדוח הזה לא מופיעות יתרות עבור המוצרים.` when every balance is missing.
- [ ] Compare both rendered views to the desktop references at about 1,380 px. At 360 px, verify focus, labels and amounts without sideways scrolling, and place the distribution card above the rows.
- [ ] In the prototype walkthrough, observe how each view helps a participant find where most of the savings sit, match a product type to the report, and explain what they need to check to know how much they can withdraw.
