# safex-service-estimator
# SafeX Service Comparison & Pricing Estimator

## What this is
A self-serve pricing and timeline estimator for five SafeX service lines. Visitors compare tiers side-by-side, then use an interactive calculator to scope out a project and get an instant price range and timeline — before ever talking to sales.

## Services & tiers
Five service lines, each with Basic / Standard / Premium tiers:

- **Web Development** — Basic: 5 pages, responsive design, contact form · Standard: 10 pages, CMS integration, basic SEO · Premium: custom app features, e-commerce, advanced SEO, 3mo support
- **Security Assessment** — Basic: vulnerability scan, up to 10 endpoints · Standard: penetration testing, up to 25 endpoints, remediation plan · Premium: red-team engagement, up to 75 endpoints, compliance mapping
- **Marketing Campaign** — Basic: single channel, basic analytics · Standard: multi-channel, A/B testing · Premium: full-funnel, paid ads management, monthly reporting
- **Cloud Infrastructure** — Basic: 1 environment migration, basic monitoring · Standard: multi-environment, automated backups, 24/5 monitoring · Premium: full DevOps pipeline, 24/7 monitoring, disaster recovery
- **Data Analytics / BI** — Basic: 1 dashboard, static source · Standard: multi-source dashboard, scheduled refresh · Premium: real-time dashboards, predictive analytics, training

Standard is marked as the most-booked tier in the comparison table.

## How the pricing calculator works
Each service has a **tier base price + weeks**, a **scope slider**, an **add-on list**, and an optional **rush toggle**:

1. **Tier base** — selecting Basic/Standard/Premium sets a starting price and timeline.
2. **Scope slider** — adds cost/time beyond what the tier includes (e.g. extra pages, extra endpoints, extra environments, extra data sources, or extended campaign duration). Each unit has its own `pricePerUnit` and `weeksPer` rate defined per service.
3. **Add-ons** — each service has 4 optional add-ons (e.g. e-commerce module, compliance mapping, 24/7 monitoring), each with a flat price and week addition. Checked add-ons are summed in.
4. **Rush delivery** (optional) — adds a flat **+25% to price** and cuts the timeline to **~70% of normal** (30% faster), with a 1-week floor.
5. **Range display** — the final total is shown as a **±10% range** (rounded to the nearest $50 for price, nearest half-week for timeline) rather than one number, since this is a planning estimate, not a quote.

The full breakdown (tier base, scope addition, each add-on, rush surcharge) is listed under "What's driving this number" so the number is never a black box.

The current configuration is also encoded into the URL query string, so a link to the page reproduces the exact same estimate (used by "Copy shareable link" and the quote form).

## Assumptions
All prices, tiers, and unit rates are **mock/illustrative figures** for demo purposes — they do not reflect real SafeX rates or scoping. This project is a sales-enablement/UX demo, not a live pricing tool.

## How to run it
No build step or dependencies — it's static HTML/CSS/JS.

- Simplest: open `index.html` directly in a browser.
- Or serve it locally (recommended, avoids any local-file quirks):
  ```bash
  python -m http.server
  ```
  then visit `http://localhost:8000`.