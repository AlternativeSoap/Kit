# Kit

**Live site:** [https://alternativesoap.github.io/Kit/](https://alternativesoap.github.io/Kit/)

Kit is a search-first toolkit for everyday tasks. You type what you need, and Kit opens a focused tool or a clear Instant Answer instead of sending you through menus and clutter.

## What it is for

Kit is meant to remove friction from small, practical jobs: convert something, calculate a cost, plan a load, check a date, generate a value, or jump to the right place quickly. It is built for people who want a result now, not another dashboard to learn.

## What it can do

- Search across built-in tools and curated external sites
- Run local calculators for freight, pay, dates, math, text, network, and more
- Plan trailer loads with a simple and advanced loading-meter view
- Estimate fuel and electricity costs, including live Danish spot power when available
- Work in English and Danish
- Keep preferences and recent tools on your device
- Use the phone layout with bottom tabs for search, library, and settings
- Pin favorite tools from search
- Add Kit to the home screen and reopen cached pages when the network is down

## Why it was made

Most “tool sites” bury useful things behind ads, accounts, and noisy layouts. Kit was made to stay calm, local-first, and useful: one search field, clear tools, and answers that help you finish the task.

## Run locally

```bash
npm install
npm run dev
```

Build a static copy and serve it with:

```bash
npm run build
npm run start:static
```

When the GitHub Pages export is used, Kit is published under `/Kit`. Tool freshness notes live in `docs/tool-freshness.md`.

## Home screen and offline

On a phone you can add Kit to the home screen. After a visit, the service worker can reopen cached pages. Instant answers and already loaded tools still work without a new network fetch. Fresh live prices, weather, and maps still need a connection.
