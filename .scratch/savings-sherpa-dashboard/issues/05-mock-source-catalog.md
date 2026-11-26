# 05: Try adding sources from the catalog

**What to build:** Let readers open `מקורות מידע` from the shared shell, see what each source contributes, and try adding either supported sample source. Each addition updates that source’s status on the catalog.

**Blocked by:** [04 · Open the holdings behind a product type](04-product-type-holdings.md) for shared screen navigation.

**Status:** ready-for-agent

[Dashboard spec](../spec.md)

- [ ] The shared shell offers `תמונת מצב` and `מקורות מידע` as native destination links. The overview is usable before any source is added.
- [ ] The catalog describes `תוצאות החיפוש בהר הכסף`, `פירוט חיובי כרטיס אשראי` and `דוח תנועות בחשבון הבנק`. Both supported sources start at `טרם נוסף`. The bank entry shows `בהמשך`.
- [ ] The native `הוספת דוח` button immediately changes only the selected source to `הדוח נוסף` and keeps the reader on the catalog. Either supported source can be added first, and each source has one entry.
- [ ] In Chrome DevTools, add the credit card source first, navigate to the overview and back, then add הר הכסף. Both statuses survive navigation, and the savings total still matches the selected savings report. Verify that the catalog fits at 360 px.
- [ ] In a prototype walkthrough, observe whether a participant can locate most of the reported savings, explain the holdings behind a product-type subtotal, and find where to add a credit card report first.
