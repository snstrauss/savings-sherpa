# savings-sherpa

A Hebrew dashboard for understanding the savings listed in a financial report.

## Run locally

```sh
npm ci
npm run dev
```

The dashboard opens with the mixed mock report. Add a scenario to the URL to
preview the other reports.

- `?scenario=partial-import`
- `?scenario=one-large-product`
- `?scenario=empty-portfolio`

Run `npm run typecheck` to check TypeScript or `npm run build` to produce the
static app. The [dashboard spec](.scratch/savings-sherpa-dashboard/spec.md)
describes the browser acceptance checks.
