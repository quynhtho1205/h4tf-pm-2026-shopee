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

"Shipping Together" (v2, after mentor review on 10 Dec 2026) groups items that are already in the shopper's cart and ship from the same hub, so they are picked up in one trip and pay one shipping fee. The cart shows the group with a progress bar to 200,000 VND. Fee for a trip of 2+ items: under 100k −35%, 100–149k −50%, 150–199k −75%, from 200k free. Orders from the same hub within 24 hours join the same trip, and any better tier is refunded to ShopeePay. If a shopper taps back at checkout while shipping is at least 15% of the order, an exit popup (max once per 24h, no timer) offers a shipping voucher that caps shipping at 15% of the order (min ₫5,000) or grouping with same-hub cart items. Tier % and the 15% cap are A/B parameters. Discovery layer (12 Dec 2026, mentor feedback): suggestions on the product page and in search come from the shopper's search and view history across categories (Shopee already personalises this); Shipping Together only ranks same-hub items first and adds one teal label that names the cart item it would ship with and the trip fee ("Ships with A5 notebook · trip shipping ₫12,000"). No colour per hub: the shopper never needs to know the hub, only which cart item it ships with. Tapping the label opens a sheet with the cart items in that trip, the progress bar, and separate vs together shipping. Search has a "Ships with your cart" filter chip showing thumbnails of the cart items, ordered by the trip closest to its next tier. Trip reminders (only while the trip is under ₫200,000, the 24h window itself is unchanged): an in-app push when 12 hours are left and a Zalo ZNS message when 2 hours are left (SMS if the shopper opted in to SMS only, otherwise in-app). Copy: "Need anything else? N hours left to add to your <item> trip. Add ₫X from the same hub for <next tier>." No sends 22:00-07:00 (Decree 91/2020 ad window; moved to 21:00), skipped if the app was used in the last hour. Success = higher Cart -> Checkout -> Order rate for 18-24 without a rise in cancellations or returns.

## Positioning

Shipping cost is lowered by sharing pickup trips by hub, not by subsidising each order, and nobody is asked to buy items that are not already in their cart.

## Operating Context

Lives inside the existing Shopee app flow: Home -> Product page -> Add to cart -> Cart (Shipping Together group) -> Checkout (exit popup) -> Order placed -> My purchases. Judges open it on a laptop; the shopper surface is a phone.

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

1. Real needs only: suggestions come only from what the shopper already searches for and views; the label states facts (which cart item, trip fee) and never pushes to reach the threshold.
2. Say the cost up front: progress to 200k, tier and fee visible in the cart before checkout.
3. The shopper stays in control: cancellations and returns work exactly as Shopee's current policy.
4. Logistics-aware: group by hub, keep the window to 24h (Shopee's pickup cycle), no long holding in a warehouse.
5. No pressure: no countdown timers; the exit popup shows at most once per 24 hours.
