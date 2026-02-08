# wcTempe affiliate growth plan

## Objective
Build a compliant, public-data-only pipeline that identifies high-density pickup zones and drives QR saturation for the Maricopa focus, with safe expansion to other Fetii markets.

## Ground rules
- Use public data only and respect site terms.
- Prefer official APIs over scraping when available.
- Rate-limit all requests and cache responses.
- Store no personal data from scraped sources.

## Phase 1 - Data targets (Maricopa focus)
- Places density: nightlife, hospitality, events, venues.
- Events: Ticketmaster, Eventbrite, venue calendars.
- Universities: schedules and academic calendars.
- OpenStreetMap POIs: nightlife, hotels, venues.
- Census: population growth and density trends.

## Phase 2 - Pipeline outline
1) Collect targets list (zones and cities).
2) For each target, query public data sources.
3) Normalize results into a single schema.
4) Score and rank zones.
5) Export heatmap-ready files (CSV/GeoJSON).

## Phase 3 - Distribution execution
- Tier 1 weekly drops
- Tier 2 monthly drops
- Tier 3 quarterly drops
- Digital push: social and geo-tagged posts

## Compliance notes
- Avoid scraping if API terms disallow it.
- Log request source and timestamp for audits.
- Provide attribution where required.

## Next steps
- Confirm the stack (Node or Python).
- Confirm which sources are allowed in your legal policy.
- Build the first data collector and heatmap output.
