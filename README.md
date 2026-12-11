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
| `docs/` | Clickable prototype (deployed on Vercel from `main`) |
| `notes/` | Problem statement, RICE, metrics, roadmap, meeting notes |
| `deliverables/` | Final PDF deck, executive summary and submission files |

## Data

`data/raw/Shopee_Case_Dataset.xlsx` is the case dataset provided with the brief. It is simulated, not real Shopee data.

## Problem and key insights from the dataset

Across the whole purchase funnel, the Cart → Checkout step for 18–24 year olds is the weakest point and the only step that is getting worse. From September to November 2026, only 40.2% of their carts moved on to checkout, compared with 48.8% for the 25–29 group. Over 12 months the rate fell from 45.1% to 39.6%, while the other age groups stayed roughly flat.

The main cause is the shipping fee on small baskets. The median 18–24 basket is about ₫104,000, far below the ₫200,000 free-shipping threshold, so 78% of their carts pay for shipping. Carts that pay shipping reach checkout only 32.5% of the time, versus 61.9% for carts with free shipping (OR 0.44). Once shipping is taken into account, age no longer makes a difference. Right around the threshold, carts worth ₫170,000–199,000 check out at 40.0%, while carts worth ₫200,000–230,000 reach 66.5% (p = 3.6e-8). Delivery time barely matters (OR 0.94), and vouchers and payment methods are not the cause either. The young shopper survey points the same way: a high shipping fee is the most common reason for abandoning a cart (chosen by 48.5% of those who left a cart), and 40.2% of them bought the same item on another platform.

Closing half the gap to the 25–29 group (reaching 44.5%) would add about 10,000 orders a month (+11%). Note: the dataset is simulated data provided with the brief, not real Shopee data.

Details: [analysis/README.md](analysis/README.md) · [full analysis report (VN)](analysis/reports/SAIGONESE_DataAnalysis.pdf) · [baseline, metrics and measurement plan (VN)](analysis/reports/SAIGONESE_MetricsPlan.pdf) · [short report (EN)](analysis/reports/Shopee_Shipping_Hypothesis_EN.pdf) · [executive summary](deliverables/exec-summary/Shopee_ExecSummary_VN.pdf)

## Solution: Shipping Together

The prototype runs live at [saigonese-solution-prototyp.vercel.app](https://saigonese-solution-prototyp.vercel.app), and its source code is in the `docs/` folder.

**From product page to cart.** On the product page, shoppers see which hub the item ships from and the estimated shipping fee. Scrolling down, they find suggestions for products in the same category from the same hub. When they add an item to the cart, the app reminds them of items from the same hub already in their cart. The sheet adds up what the trip would be worth if all of them are ticked. In the cart, items from the same hub are grouped into a Shipping Together group. Ticking 2 or more items gets 35% off the estimated shipping fee right away, and the higher the total, the bigger the discount: under ₫100,000 gets 35% off, ₫100,000 to ₫149,000 gets 50% off, ₫150,000 to ₫199,000 gets 75% off, and ₫200,000 or more ships free. A progress bar shows the four tiers, each with its discount and the shipping still to pay (₫15,000, ₫12,000, ₫6,000 and ₫0 against a standard ₫23,000), and highlights the tier the trip has reached.

**At checkout.** Shoppers choose one of three ways to pay: COD, ShopeePay wallet or bank. If they pay upfront, they are charged at the moment of ordering, like a normal order. When the trip reaches a higher discount tier, the overpaid shipping is refunded instantly to ShopeePay. With COD, the shipper collects the final shipping fee on delivery, so no refund is needed. If a shopper is about to leave the page while shipping is 15% or more of the order value, Shopee shows a popup with a voucher that caps shipping at 15% of the order value. This popup appears at most once every 24 hours.

**After ordering.** Extra orders from the same hub placed within 24 hours join the same trip, so grouped orders show a delivery time of 3 to 4 days. The Notifications tab tells shoppers when grouping succeeds ("Shipping Together confirmed"), when a new order joins the trip, and when the trip has closed and is on its way.

**Demo page.** The left panel opens with a short description of the solution and of the demo user, Linh, a 20-year-old student who needs a ₫59,000 shampoo but faces ₫23,000 shipping (39% of the order). Below it is an auto-play demo of 2 cases (grouping with an item already in the cart, and the exit popup) and 6 clickable main steps that walk through the product page, add to cart, cart, ticking a second item, checkout and notifications. The demo can be paused, stepped back and forth, explored freely or restarted from the beginning. The right panel compares shipping fees with and without grouping, explains in plain words how the fee is calculated, and has 4 auto-play scenarios in a 2×2 grid, each with a description that opens on tap: placing a second order the next day, buying an item from another hub, leaving the checkout page, and a refund after paying upfront. The page opens in Vietnamese by default, with a toggle to switch to English. Any push to the `main` branch updates the live site automatically.
