# Analysis: shipping-fee hypothesis (18-24 Cart → Checkout)

Source for every number: Case dataset (simulated), `data/raw/Shopee_Case_Dataset.xlsx`.

| Path | What it is |
|---|---|
| `notebooks/SAIGONESE_DataAnalysis.ipynb` | Full analysis in Vietnamese: cleaning, EDA, funnel, hypothesis tests, alternatives, regression, survey, sizing, solution directions, follow-up survey (appendix) |
| `notebooks/SAIGONESE_MetricsPlan.ipynb` | Baseline and opportunity sizing, metric framework (primary, secondary, guardrails), post-launch measurement plan (events, segment cuts, A/B design, decision rule) |
| `notebooks/Shopee_Shipping_Hypothesis_EN.ipynb` | Shorter English version |
| `reports/` | HTML and PDF exports of the notebooks (PDF without code) |
| `charts/` | Chart images exported from the Vietnamese notebook |

Run the notebooks from `analysis/notebooks/` (they read `../../data/raw/`). Needs pandas, openpyxl, matplotlib, scipy, statsmodels.

Key result: 78% of 18-24 carts sit below the 200k free-shipping threshold; checkout jumps from about 40% to 66% across that threshold; the age effect disappears once paid shipping is controlled. Baseline 18-24 Cart → Checkout 40.2% (Sep-Nov 2026).
