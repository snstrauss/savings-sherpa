# 04: Open the holdings behind a product type

**What to build:** Let readers expand a product-type row in `תמונת מצב` to see the individual holdings behind its reported subtotal. Give each overview view its own intro and make the detail screen directly reachable for the same report scenario.

**Blocked by:** None (can start immediately).

**Status:** ready-for-agent

[Dashboard spec](../spec.md)

- [ ] The purpose and product-type views use their approved titles and subtitles. The single-product purpose view uses its general subtitle. Switching updates the intro, breakdown and note and preserves the report date, total, families and count.
- [ ] Each product-type row expands and collapses a preview of holding institutions and balances in place. Opening one row closes the previous preview. A small `לתצוגה מפורטת` link at the bottom opens the detail screen. The detail URL identifies the scenario and type. An absent or invalid type opens the product-type overview for that scenario.
- [ ] The detail header shows the report date, and the detail content shows the formal type, subtotal and holding count. Under `הקרנות בדוח` or `הקופות בדוח`, list each holding’s managing institution, reference when available, reported status and balance. Use fixture labels and holding IDs. Preserve separate entries with repeated references. Order known balances highest first, then missing balances, with fixture order for ties.
- [ ] In the mixed report, general pension shows two holdings of ₪138,520 and ₪16 and a subtotal of ₪138,536. In `partial-import`, the study-fund detail shows a partial ₪0 subtotal, with the reported zero and the missing balance in separate rows.
- [ ] Following `חזרה לסוגי המוצרים` or using browser Back after following the detail link returns to the product-type overview with the same scenario.
- [ ] Verify the overview and detail in Chrome DevTools. At 360 px, holding fields stack and the screens fit without sideways scrolling.
