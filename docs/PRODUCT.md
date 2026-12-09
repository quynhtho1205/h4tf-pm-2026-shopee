# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Delegated: static single-file HTML/CSS/JS (`prototype/index.html`), no build step, so the team can host it on GitHub Pages (`docs/` of the team repo) and judges can open it from a link.

## Users

Primary: Shopee shoppers aged 18-24 (students and first-jobbers) who buy one real need at a time. Median basket ~104k VND (essentials ~48k), so a ~23k shipping fee is 27-54% of the order and 78% of their carts pay shipping (Case dataset, simulated).
Secondary audience for this prototype: H4TF PMA 2026 judges, who operate it once to check the flow and the money logic.

## Product Purpose

"Shipping Together" lets a shopper order now with ₫0 shipping, pick a delivery day within 5 days, and receive everything ordered before the cut-off (the night before delivery) in one parcel. If the parcel reaches 200,000 VND, shipping is free. If not, at the cut-off the shopper chooses: ship it for a reduced ₫15,000 (instead of the standard ₫23,000, as a reward for waiting) or cancel for a full refund. Success = higher Cart -> Order placed rate for 18-24 without a rise in 24h cancellations (baseline 5.9%) or returns.

## Positioning

Shipping cost is lowered by removing parcels, not by subsidising each order, and nobody is asked to buy more to qualify.

## Operating Context

Lives inside the existing Shopee app flow: Product page -> Cart -> Checkout (shipping option) -> Order placed -> My purchases. Judges open it on a laptop; the shopper surface is a phone.

## Capabilities and Constraints

- Brief boundaries: no FOMO, countdowns or impulse pressure; no feature that mainly increases time spent; solve with Order Conversion levers; flag Logistics dependency (cross-shop consolidation at SPX hubs).
- Submission is English-only, so the prototype defaults to English with a Vietnamese toggle.
- Prototype logic is graded: shipping fees, vouchers and totals must recalculate correctly; back/change/cancel actions must work.
- All numbers are simulated case data, never real Shopee figures.

## Brand Commitments

Inherit the current Shopee app design language (orange #EE4D2D primary, Shopee shipping teal, system sans, white cards on light gray). Brief guideline colours: #EE4D2D, #C2410C, #0D2146, #FCD0C7, #E0A800. Label it as a student prototype, not affiliated with Shopee.

## Evidence on Hand

Case dataset (simulated) in the team repo `data/raw/Shopee_Case_Dataset.xlsx`; team analysis in `analysis/`. No real user testimonials or Shopee internal data; do not fabricate any.

## Product Principles

1. Real needs only: never suggest extra items to reach the threshold.
2. Say the cost up front: shipping, date and refund rule visible before the order is placed.
3. The shopper stays in control: change day, cancel or ship standard at any time.
4. Familiar over novel: one new shipping option inside screens shoppers already know.
