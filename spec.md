# Listed Buildings Discovery App — Product Specification

## 1. Purpose

Help visitors discover listed buildings near them, explore them in grid or map form, and learn about a selected building's history. Architectural-style and epoch filtering remains a staged product goal. The supplied intent is preserved in [`intent.md`](./intent.md); this document makes its requirements and unresolved decisions explicit.

## 2. Users and outcomes

- **Primary user:** A visitor or tourist exploring an area.
- **User outcome:** Find nearby listed buildings beyond familiar tourist hotspots and get a useful historical overview.

## 3. Product scope

### Required by the intent

- Find nearby listed buildings using the user's current location and the Historic England National Heritage List for England (NHLE) open geospatial dataset.
- Present buildings in a grid and a map view.
- On building selection, use a lightweight backend agent to gather source snippets (Wikipedia API and/or Historic England listing text) and request a structured LLM-generated summary.
- Provide account settings to edit name, password, and email, and log out.
- The original intent also includes user profiles, one-to-one chat, and per-building community discussions.
- Filtering by architectural style and epoch remains a product goal but is staged after the discovery release.

### First-release boundary

The user chose to stage architectural-style/epoch filters, profiles beyond basic account settings, user-to-user chat, and per-building discussions until after the discovery core. These are not discovery-release acceptance criteria. The first release is defined in [`mvd.md`](./mvd.md); staging does not remove these features from the product's longer-term intent.

## 4. User flows

1. **Discover nearby buildings:** The visitor opens the app; the app requests current location and displays nearby listed buildings in the grid and map views.
2. **Learn about a building:** The visitor selects a building; a backend agent gathers available source snippets and returns a structured historical summary.
3. **Manage account:** The user opens settings from the settings icon, edits name, password, or email, or logs out. The authentication provider and exact account lifecycle are approval-gated.

### Proposed handling for unavailable location

If browser location access is denied or unavailable, show a clear explanation and retry path rather than silently claiming results are nearby. Whether to offer manual place search in the first release is an owner decision; it is not part of the confirmed MVP.

## 5. Functional requirements

- **FR-1 — Nearby data:** Retrieve listed-building records from the selected NHLE source, including the available name, location, and listing grade fields; use current location to identify nearby records.
- **FR-2 — Grid:** Show the identified buildings as square-image cards, with four items per row as stated in the acceptance criteria.
- **FR-3 — Map:** Show identified buildings in a map view. Leaflet.js with OpenStreetMap is the intent's preferred assumption; Google Maps Platform is a stated fallback, subject to owner approval and provider requirements.
- **FR-4 — Historical summary:** On building selection, a backend agent queries the Wikipedia API by building name and coordinates and may use Historic England listing text. It passes retrieved snippets to an LLM with structured-output instructions. Intended output includes a history summary, architectural style, estimated construction year/epoch, and venue type.
- **FR-5 — Settings:** A settings icon opens a settings page where an authenticated user can edit their name, password, and email, and log out.
- **FR-6 — Deferred community features:** Support for fuller user profiles, one-to-one chat, and building discussions remains a future product requirement, not a first-release requirement.

### Staged functional requirement (post-discovery)

- **FR-7 — Architectural filters:** After the discovery release, allow filtering buildings by architectural style and epoch. Verify the authoritative source for those values (dataset fields versus generated/enriched metadata) and approve the handling of unknown or estimated values before implementing filters.

## 6. Nonfunctional requirements and guardrails

- **Secrets:** Never commit API keys, tokens, passwords, or other credentials. Any required provider credential must be held outside the codebase and accessed through an approved server-side secret mechanism.
- **Cost:** Paid API or LLM usage must not be enabled until the owner defines and approves a cost threshold and the implementation can enforce it. A missing threshold must fail closed for paid calls.
- **Location:** Request location only for the nearby-building experience. The product's location retention and privacy policy need owner review before release.
- **Data quality:** Do not imply that generated style, epoch, construction year, or history is authoritative when the source material does not support it. Source availability and attribution behavior need approval.
- **Images:** The grid requires square images, but NHLE does not provide photos. A permitted image source or approved fallback is a release dependency.

## 7. Acceptance criteria

The following criteria come directly from the intent:

- [ ] The app displays listed buildings near the user, based on the user's current location.
- [ ] Buildings are displayed in a grid as square images, with four items per row.
- [ ] Clicking a building displays a summary of its main history, generated by the backend agent.
- [ ] A settings icon lets a user edit their name, password, and email, and log out.

The map view is also in the stated scope and must be included in the first-release definition; its interaction and display details need product approval. Architectural-style and epoch filters are intentionally excluded from these discovery-release criteria and staged for later.

## 8. Decisions and approval gates

These are proposals, not approved implementation choices:

| Topic | Proposed direction | Owner approval / information needed |
|---|---|---|
| Backend boundary | Keep any provider credentials and LLM calls server-side; Python/FastAPI is one candidate from the intent. | Confirm whether a backend service is required and select its deployment/runtime approach. |
| Heritage data | Use NHLE open geospatial data as the starting dataset. | Confirm the exact dataset endpoint/version, license and attribution, refresh cadence, and handling of missing or changed records. |
| Images | Use only a source with permission and attribution appropriate to the app; use a neutral placeholder if no approved image exists. | Select the source, licensing/attribution rules, and whether placeholders satisfy the square-image requirement. |
| Map provider | Start evaluation with Leaflet/OpenStreetMap as stated in the intent. | Approve provider and tile/service terms; decide whether and under what conditions Google Maps is an acceptable fallback. |
| Style and epoch filters | Defer filter UI and filter-specific data work until after discovery; keep generated style/epoch values qualified as estimates in summaries. | Before implementing filters, decide authoritative fields, confidence/unknown handling, and filter values when NHLE lacks those attributes. |
| Authentication | Select an authentication approach that supports account settings without exposing secrets. | Approve provider, signup/sign-in lifecycle, email changes, password reset/security behavior, and account deletion/retention policy. |
| Community and moderation | Stage chat and building discussions after the discovery core, per the user's choice. | Before enabling user-generated content, define moderation, reporting, abuse handling, and retention requirements. |
| LLM budget and caching | Enforce a server-side cap and consider caching summaries to reduce repeated calls. | Specify the numeric cost threshold, measurement period, paid provider/model, and cache policy before enabling paid LLM use. |

## 9. Dependencies and risks

- NHLE data availability, terms, attribution, and geospatial quality must be confirmed.
- Image licensing and supply may block the square-card requirement.
- Architectural style and epoch may not be present in the selected source and may need reviewed enrichment before the staged filters are implemented.
- Browser geolocation requires user permission and may not be available.
- The authentication approach must be selected to deliver the settings acceptance criterion.
- The backend, provider credentials, and cost enforcement must be in place before LLM-backed summaries can be enabled.
- Community functionality is intentionally deferred; adding it later requires moderation and privacy decisions.
