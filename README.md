# H4TF PM 2026 · Shopee Order Conversion

> Graduation Project: helping young shoppers turn intent into real orders.

Product Discovery for H1 2027 focused on one funnel problem for young shoppers on Shopee: Product page to Order placed.

## Folder map

| Folder | What goes there |
|---|---|
| `data/raw/` | Case dataset (simulated), untouched source files |
| `data/processed/` | Cleaned and derived tables |
| `analysis/notebooks/` | Analysis notebooks and scripts |
| `analysis/reports/` | HTML and PDF exports of the notebooks |
| `analysis/charts/` | Exported charts used in the deck |
| `research/` | User research, competitor scans, references |
| `docs/` | Clickable prototype (served by GitHub Pages) |
| `notes/` | Problem statement, RICE, metrics, roadmap, meeting notes |
| `deliverables/` | Final PDF deck, executive summary and submission files |

## Data

`data/raw/Shopee_Case_Dataset.xlsx` is the case dataset provided with the brief. It is simulated, not real Shopee data.

## Current findings (7 Dec 2026)

- **Problem:** 18-24 shoppers drop off at Cart → Checkout (40.2% in Sep-Nov 2026 vs 48.8% for 25-29), and the rate has fallen from 45.1% to 39.6% over 12 months.
- **Root cause:** shipping fees on small baskets. 78% of 18-24 carts sit below the 200k free-shipping threshold; checkout jumps from about 40% to 66% across it. Vouchers, payment, cancellations and delivery time were ruled out.
- **Opportunity:** closing half the gap adds about 10,000 orders a month (+11%).

Details: [analysis/README.md](analysis/README.md) · [full report (VN)](analysis/reports/SAIGONESE_DataAnalysis.pdf) · [baseline, metrics and measurement plan (VN)](analysis/reports/SAIGONESE_MetricsPlan.pdf) · [short report (EN)](analysis/reports/Shopee_Shipping_Hypothesis_EN.pdf) · [executive summary deck](deliverables/exec-summary/Shopee_ExecSummary_VN.pdf)
