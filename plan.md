# Listed Buildings Discovery App — Delivery Plan

This plan sequences the first release defined in [`mvd.md`](./mvd.md) and governed by [`spec.md`](./spec.md). It is documentation for future implementation; it does not authorize implementation choices that remain open.

## Phase 0 — Resolve release gates

- Confirm the exact NHLE dataset, access method, attribution/license obligations, data refresh approach, and treatment of missing or changed records.
- For generated summary fields, confirm how unknown or estimated architectural style and epoch values should be qualified. Filter-specific data verification and enrichment are deferred with the filters.
- Select an approved source for square building images, including licensing/attribution, or approve a neutral placeholder.
- Approve the map provider and its service terms. Evaluate the stated Leaflet/OpenStreetMap assumption before considering the stated Google Maps fallback.
- Decide the backend boundary, runtime/deployment approach, and how required credentials will be held outside the repository.
- Approve an authentication approach and account lifecycle sufficient for editing name, password, and email and logging out.
- Set a numeric paid API/LLM cost threshold and its measurement period; decide whether/how summaries are cached. **Do not enable paid LLM usage before this gate is complete and the cap can be enforced.**
- Confirm that chat, building discussions, and social profiles beyond basic account settings are deferred from this release, as chosen by the user. Define moderation/privacy requirements before scheduling those features later.

## Phase 1 — Establish discovery data and location

- Inspect the selected NHLE data and implement a reproducible way to obtain/filter listed-building records.
- Request browser geolocation for nearby discovery and handle permission denial/unavailability with a clear user-facing state.
- Define the nearby search behavior using the approved dataset and location fields; do not imply location accuracy or source coverage beyond what is verified.
- Validate the data fields and mapping needed by the grid and map views.

## Phase 2 — Build the discovery experience

- Implement the grid layout with four square-image cards per row and the approved image/fallback behavior.
- Implement the map view using the approved map provider.
- Check that grid and map present the same nearby building set and remain usable when no nearby records match.

## Phase 3 — Add history summaries

- Implement the backend agent boundary chosen in Phase 0.
- Retrieve allowed source snippets from Wikipedia and/or Historic England listing text for the selected building.
- Prompt the approved LLM for the structured output specified by the product requirements.
- Keep provider secrets out of client code and repository files.
- Add the approved cost enforcement and cache policy before any paid LLM path can run; ensure missing configuration or exhausted budget cannot trigger paid calls.
- Validate representative summaries against their source snippets and handle missing source material or provider failures without presenting fabricated success.

## Phase 4 — Deliver account settings

- Integrate the approved authentication approach.
- Implement the settings icon/page and name, email, password, and logout actions according to the provider's approved lifecycle and security behavior.
- Verify that credential changes and logout behavior are handled by the selected authentication mechanism, not exposed in application code or logs.

## Phase 5 — Verify release criteria

- Test location-based discovery with permission granted and denied/unavailable.
- Verify four cards per row, square image presentation, and map results.
- Verify building selection returns a structured history summary and handles unavailable source/LLM results safely.
- Verify each settings action and logout using the approved authentication approach.
- Check that no secrets are present in tracked files and that paid calls cannot run without an approved/enforced cost limit.
- Review data/image attribution, map terms, location privacy, and known uncertainties before release.
- Confirm each acceptance item in [`mvd.md`](./mvd.md) and document any remaining release blocker rather than claiming completion.

## Post-MVP

After the discovery release, implement architectural-style/epoch filters once their data source and unknown-value behavior are approved. Only after separate product and moderation decisions, implement fuller profiles, one-to-one chat, per-building discussion, and the associated reporting, moderation, retention, and privacy behavior.
