# 01: Show the default savings report by purpose

**What to build:** Open a Hebrew RTL dashboard that uses the default mock savings report to show the reported total, where the savings sit, and what the reader still needs to check about withdrawals.

**Blocked by:** None (can start immediately).

**Status:** ready-for-agent

[Dashboard spec](../spec.md)

- [ ] Opening the dashboard shows the `Savings Sherpa` wordmark, `נתוני דוגמה`, `נכון ל־31 באוקטובר 2026`, and the approved intro `התמונה הפיננסית שלי, צעד אחר צעד` / `מתחילים עם החיסכון שמופיע בדוח.`
- [ ] The summary shows ₪1,289,040, `12 מוצרים בדוח` and the three product families from the fixture. The amount includes small and inactive balances and products with repeated reported references.
- [ ] Under `איפה הכסף שלי נמצא`, the cards appear in right-to-left order: `חיסכון לפנסיה` with ₪885,010 and 5 products, `קרנות השתלמות` with ₪312,060 and 5 products, and `חיסכון להשקעה` with ₪91,970 and 2 products. Each card includes its explanatory line from the dashboard spec.
- [ ] The withdrawal note explains that the reader needs withdrawal dates and conditions to determine how much they can access.
- [ ] Verify the rendered dashboard against the purpose-view Figma reference at about 1,380 px, using the approved intro. At 360 px, the cards and summary reflow, the summary puts the amount first, and Hebrew labels and amounts fit without sideways scrolling.
