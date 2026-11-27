# LedgerNest — Household Budget Studio

[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/lewismarilyn177-spec/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/lewismarilyn177-spec/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)

An interactive household budget site built for [make.fun's "Make the best household budget site" bounty](https://make.fun/c/best-household-budget-site-20261126-1457).

## What it does
- **Dashboard** — monthly KPIs (income, spending, saved, savings rate), planned-vs-actual bars per category, spending-mix donut, recent transactions, budget-health table, 12-month savings trend.
- **Transactions** — full ledger with running balance, month/category filters and live search.
- **Categories** — budget vs actual per category with instantly editable monthly budgets.
- **Savings** — savings-by-month chart, goal progress and a what-if planner (extra saving, expected return, years).
- **Tips & Guides** — a live 50/30/20 rule calculator fed by the household's real figures.

## How it's built
Plain static files under `app/` — no framework, no build step, no network requests.
Hand-written SVG chart renderers, one dataset module driving every page (12 months of
2026 for a demo household), fully responsive down to 390px phones.

## Run it
```bash
node serve.ts   # then open http://localhost:8080
```
