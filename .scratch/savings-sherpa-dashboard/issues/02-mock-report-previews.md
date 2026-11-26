# 02: Open all four mock reports by URL

**What to build:** Let a reviewer open each sample savings report directly and understand its purpose groups, including reports with missing balances, one product or no products.

**Blocked by:** [01 · Show the default savings report by purpose](01-default-purpose-view.md).

**Status:** ready-for-agent

[Dashboard spec](../spec.md)

- [ ] `?scenario=<id>` opens `mixed-portfolio`, `partial-import`, `one-large-product` and `empty-portfolio` directly. An absent or unrecognized ID opens `mixed-portfolio`. Each preview summarizes the selected report and shows the product families present.
- [ ] `partial-import` shows three products and a partial ₪112,840 total with `יש מוצרים ללא יתרה מדווחת`. The study-fund group shows a partial ₪0, and the investment group is absent.
- [ ] `one-large-product` shows ₪2,148,720 and one pension card, with natural singular Hebrew in the summary and card. Verify that the seven-digit amount fits at 360 px.
- [ ] `empty-portfolio` keeps the shared header and shows `אין מוצרים להצגה` and `בדוח הזה אין מוצרים שאפשר להציג.` The savings amount and breakdown are absent.
- [ ] Verify additional report inputs through the rendered dashboard. When all balances are missing, the summary and affected cards show `אין יתרה מדווחת` in place of an amount. When all balances are reported zeros, they show ₪0. Reserve `סכום חלקי` for a displayed sum with a missing contributing balance, including a known sum of zero.
