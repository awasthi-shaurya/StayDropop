# StayDrop — Software Requirements Document (SRD)

**Integrated baseline:** v4.1 reconciled system baseline + all compatible v3.0/v4.0 requirements  
**Document ID:** SD-SRD-004-CONSOLIDATED  
**Version:** 4.1 — Reconciled software requirements baseline  
**Decision date:** 29 December 2026  
**Status:** Normative requirements reconciled; provider, age-safeguard, public-AI and operational launch dependencies remain tracked  
**Market:** India hotels only for MVP  
**Platform:** Responsive web application  
**Language:** English for initial MVP  
**Pilot ceiling:** Up to 100 registered users  
**Commercial model:** Free initial MVP; no StayDrop payment processing  
**Source documents:** StayDrop SRD v3.0 (03 November 2026) and StayDrop SRD v4.0 (10 November 2026)

> **Product promise:** Compare before you book. Keep saving after you book.

## Document purpose and precedence

This consolidated SRD defines the system boundary, approved technology baseline, components, workflows, functional requirements, canonical data contracts, APIs, provider-adapter rules, matching and savings logic, security, non-functional requirements, tests, deployment and release gates for the integrated StayDrop product.

Version 4.1 applies the owner-approved decisions dated 29 December 2026: React/Vite and the approved Node/Supabase/Prisma stack replace the superseded Next.js/Vercel proposal; guest search is allowed while persistent/booking features require authentication; under-18 accounts are allowed subject to approved safeguards and any required guardian consent; public AI is disabled until a non-Gemini alternative provider is approved; conversational support is P1; and monitoring defaults to four IST windows. Compatible v3.0/v4.0 requirements remain active. Source PDF text extractions are retained as historical, non-normative appendices.

### Normative conventions

- **MUST / SHALL:** required system behaviour.
- **SHOULD:** strong recommendation.
- **MAY:** optional.
- **P0 / P1 / P2:** MVP / post-pilot / future.
- **CONFIRMED / PROPOSED / OPEN / DEPENDENCY:** baseline status; proposal; decision required; external prerequisite.
- A provider or AI capability remains disabled until its access, terms, security, technical suitability and intended-use authorisation are approved.

## 1. System overview and boundaries

StayDrop accepts pre-booking hotel search criteria and existing booking references. In pre-booking mode it queries enabled authorised sources, resolves provider properties to canonical hotels, normalises rates and returns transparent comparisons with authorised outbound links. In post-booking mode it extracts/confirms reservation attributes, schedules up to four price-check cycles per 24 hours for eligible bookings, matches offers to the original reservation, calculates supported savings and delivers notifications. All booking, cancellation, payment and rebooking actions occur outside StayDrop.

### In scope

- Responsive web frontend supporting anonymous guest search and authenticated account features. Guest searches use short-lived scoped sessions; persistent and booking features require Supabase Auth.
- Search API, search-session/criteria service, provider fan-out, partial-result aggregation and ranking.
- Canonical hotel identity and provider property mappings.
- Provider adapter registry for authorised search, offer details, rate rules, availability recheck, repeat monitoring and deep links.
- Canonical offer normalisation for price, fees, currency, room/rate, policy and availability.
- Pre-booking and post-booking deterministic comparison.
- Safe click-out and permitted attribution analytics.
- Booking URL/PDF intake, private storage, mandatory manual entry/correction, user confirmation and OCR/LLM extraction only after the public-AI provider approval gate.
- Scheduled monitoring, retries, idempotency, deduplication, savings and notification delivery.
- Email and in-app notifications; WhatsApp only after opt-in/approval; public OCR/LLM features behind an alternative-provider approval gate; grounded conversational support assistant is P1; telemetry and privacy workflows.

### Out of scope

- StayDrop checkout, payments, card vaulting or merchant-of-record activity.
- Automatic reservation creation, amendment, cancellation or rebooking.
- Unauthorised scraping, protected-page browser automation, CAPTCHA/anti-bot evasion, credential sharing or access-control circumvention.
- OTA passwords, cookies, payment-card details or hotel account credentials.
- International hotel coverage and native mobile applications in the initial MVP.
- Microservice-per-domain deployment for the 100-user pilot.

## 2. Confirmed constraints and owner-approved decisions

| Constraint / decision | System treatment | Status |
|---|---|---|
| Hotel properties located in India | Enforce geography at search/provider capability level | Confirmed |
| English UI and notifications | MVP locale | Confirmed |
| Up to 100 registered users, including eligible minor accounts | Hard pilot ceiling; independent request/booking caps still apply | Confirmed |
| Four monitoring cycles per 24 hours per eligible active booking | Best effort under provider quotas/outages | Confirmed |
| Default monitoring windows 00:00, 06:00, 12:00 and 18:00 | Asia/Kolkata timezone; central dispatcher; queue lag remains possible | Owner-approved |
| Authorised documented integrations only | Separate capability and permission per operation | Confirmed |
| Two independent attributed live sources for full cross-platform comparison | Launch gate | Confirmed / dependency |
| At least one source authorised for repeated monitoring | Separate monitoring launch prerequisite | Confirmed / dependency |
| Original booking URL and private PDF confirmation | Intake modes; manual entry/correction always available | Confirmed |
| Email and in-app; WhatsApp with explicit opt-in and approved route/templates | Notification policy | Confirmed |
| Free MVP; no StayDrop payment processing | Commercial/product boundary | Confirmed |
| Anonymous search | Short-lived, scoped and rate-limited guest sessions; no persistent saved/booking features | Owner-approved |
| Authentication for saved searches, bookmarks, booking imports, monitoring, account-linked history and alerts | Supabase Auth required | Owner-approved |
| Under-18 account eligibility | Permit accounts only with age-appropriate safeguards and any required guardian consent | Owner-approved direction; safeguards are release dependency |
| Public AI | Disable public AI requests until a non-Gemini alternative provider is approved for intended audience and data | Owner-approved |
| Gemini | Permitted internal testing only with synthetic/appropriately redacted data; no public consumer requests | Owner-approved |
| P0 AI capabilities | OCR, structured extraction and advisory property/room/policy mapping; public enablement gated by alternative-provider approval | Confirmed priority / dependency |
| Conversational support assistant | Authenticated, grounded assistant | P1 |
| Active booking, search and provider request limits | Must be independently configured; not inferred from registered-user cap | Open |

## 3. Approved architecture and technology baseline

The implementation stack in the companion TRD is the owner-approved technical authority. Preserve the existing StayDrop repository and folder conventions; migrate only what is necessary and do not replatform to Next.js. This SRD describes the agreed runtime responsibilities without prescribing a second implementation stack.

The approved deployment pattern is a modular monolith for the 100-user pilot. It is the architectural baseline, not a claim of benchmark-proven capacity; validate workload and provider limits before setting performance commitments.

| Layer | Approved baseline | System responsibility |
|---|---|---|
| Existing repository | Preserve current StayDrop repository, folders and working modules | Incremental changes only; no framework migration solely for architectural preference |
| Frontend | React + Vite + TypeScript | Responsive browser application; retain current routing and working pages |
| UI/styling | Tailwind CSS v4 and existing component system; retain shadcn/ui where already used | Accessible, responsive design system |
| Backend | Node.js + TypeScript using the existing server framework | Auth-aware API, validation and domain orchestration; no duplicate API server without need |
| Database | PostgreSQL on Supabase | Canonical catalog, searches, offers, bookings, observations and user records |
| ORM/migrations | Prisma | Version-controlled schema and migrations |
| Authentication | Supabase Auth | Authoritative identity provider; backend validates Supabase-issued access tokens |
| File storage | Supabase Storage | Private booking PDFs and derived files; short-lived signed URLs |
| Validation | Zod | HTTP inputs, environment configuration and any enabled AI structured outputs |
| Background jobs | Trigger.dev | Search fan-out, extraction, four-cycle monitoring, retries and notifications |
| Frontend hosting | Cloudflare Pages Free | Static React/Vite application; browser bundles contain no secrets |
| Backend hosting | Render Free for development/demo/limited pilot | Stateless Node.js API; cold starts and ephemeral filesystem are accepted limitations |
| Database/auth/storage hosting | Supabase Free for development/limited pilot | Subject to quotas, inactivity pausing and explicit backup/recovery arrangements |
| Primary AI preference | Gemini for permitted internal synthetic/redacted testing only | Public consumer AI remains disabled; Gemini is not the public production provider |
| Public AI alternative | Not yet approved | Public P0 OCR/LLM features remain disabled until provider, audience/minor eligibility and data safeguards pass review |
| Secondary AI candidate | OpenAI may be evaluated, not pre-approved as a fallback | No automatic routing or failover of customer content |
| Email | Provider-neutral adapter; Resend is a candidate | Sender/provider and deliverability remain open |
| WhatsApp | WhatsApp Business Platform through approved Cloud API/BSP | Explicit opt-in, approved templates and callback handling |

Background jobs execute outside user-facing request handlers. Provider adapters use typed contracts. A modular monolith is the deployment baseline; separate microservices are not required for the 100-user pilot. Free-tier hosting is suitable only for development, demonstrations and a limited pilot with visible degraded behaviour; it is not an uptime guarantee. Region, provider quotas, vendor DPAs and production-grade backup/recovery remain release dependencies.

## 4. Logical component architecture

| Component | Responsibility | Must not do |
|---|---|---|
| Web application | Search, results, hotel detail, comparison, handoff, booking flows, history, alerts and preferences | Expose provider/AI secrets or calculate authoritative savings in client code |
| Search orchestration | Validate criteria, create provider tasks, fan out within quotas, aggregate partial results | Wait indefinitely or exceed quotas |
| Property identity | Resolve canonical hotel and provider IDs with IDs, address, geo and evidence | Merge on fuzzy name alone |
| Provider registry/adapters | Expose approved capabilities and search/details/rules/recheck/deep-link operations | Enable unapproved sources or claim unsupported coverage |
| Offer normaliser | Convert provider payloads to canonical offer schema and price composition | Invent missing fees, terms, availability or totals |
| Pre-booking comparison | Group same-property/stay offers, classify equivalence and rank safely | Treat different hotels or materially different terms as identical |
| Click-out service | Validate authorised HTTPS target, record permitted click and redirect/open | Proxy checkout or collect payment |
| Booking intake/extraction | Create drafts, safely parse URL/PDF, OCR/LLM extract and capture confirmation | Start monitoring on unconfirmed/ambiguous data |
| Monitoring scheduler | Four daily cycles, quotas, idempotency, retries and state checks | Execute blocking jobs in HTTP request handlers |
| Post-booking matching/savings | Compare offers to original booking and calculate gross/net/state | Let AI override evidence or treat click as realised savings |
| Notification service | Create canonical alert and channel fan-out per preference/consent | Send WhatsApp without opt-in or duplicate unchanged offers |
| Observability/security | Safe metrics/logs/traces and privacy controls | Log PDFs, tokens, raw URL secrets or unnecessary personal data |

## 5. Core end-to-end workflows

### 5.1 Pre-booking search and comparison

1. Accept either a verified Supabase-authenticated principal or a valid short-lived guest-session credential.
2. Apply per-IP/session/user rate limits and validate query, India scope, check-in/out, rooms, adults, children and required child ages.
3. Create `hotel_search` and provider-run records with idempotency keys and short expiry/retention policy; assign exactly one owner context (user or guest session).
3. Select providers by enabled state, authorisation, capability, geography, partner status and query limits.
4. Dispatch in parallel within per-provider and global quotas.
5. Persist each provider outcome independently: `Success`, `Partial`, `NoInventory`, `Unavailable`, `RateLimited`, `Failed` or `Unsupported`.
6. Map provider property IDs to canonical hotel IDs using provider ID, address, geospatial and corroborating evidence.
7. Normalise offers: dates, occupancy, room/bed, meals, cancellation, payment, total, currency, fees, availability, deep link and timestamps.
8. Group by canonical hotel and stay; run deterministic equivalence checks and preserve known differences/unknown values.
9. Calculate lowest-equivalent-total and lowest-total-overall ranking groups separately; support other approved value sorts.
10. Return results at configured partial-result threshold/timeout; show pending and failed sources separately.
11. Validate selected offer/deep-link capability, record permitted click-out and direct user to provider.
12. Expire/refresh quotes per provider contract and freshness policy; never imply inventory reservation.

### 5.2 Provider click-out

Client submits offer ID, search ID and idempotency token. Server verifies session/ownership and click-out state, resolves only the stored authorised deep link, rejects arbitrary redirect targets, records provider/offer/time/attribution where permitted, then returns safe redirect/open behaviour. Provider owns final terms, availability, checkout and payment.

### 5.3 URL booking submission

Require Supabase authentication and verify booking ownership; guest sessions cannot submit, read or manage bookings. Accept HTTPS only; use strict host allowlist; validate redirects and DNS resolutions; reject private, loopback, link-local, multicast, reserved and metadata-service destinations; redact sensitive query parameters from logs. Resolve only permitted public identifiers or authorised APIs. Never fetch protected account pages or bypass login. Create a draft booking and ask for PDF or missing fields where needed.

### 5.4 PDF extraction and confirmation

Require an authenticated owner and create a short-lived user-scoped signed upload session to private storage. Validate extension, MIME, magic bytes, size, page count, checksum and malware status. Extract embedded text and preserve page/evidence references. Public AI/OCR/LLM requests are disabled until a non-Gemini alternative provider is approved for the intended audience (including minors where applicable), data categories and processing terms. Gemini is permitted for internal synthetic/appropriately redacted testing only. If the public-AI gate is not passed, provide manual field entry and correction; no booking-intake or monitoring workflow may depend on AI. When an approved provider is enabled, use only minimum necessary fragments, validate dates/currency/totals/occupancy/policies/confidence and preserve unknown/null separately from false/zero. Persist immutable extraction provenance. Present a review form. Monitoring cannot begin until mandatory fields are user-confirmed.

### 5.5 Post-booking monitoring

Select eligible active bookings due for one of four daily cycles. Create idempotent per-booking/per-provider jobs, apply queue/concurrency/quota/cost controls, build canonical criteria from confirmed reservation, call enabled authorised adapters, persist provider outcomes separately from offers, normalise and match, calculate savings only for supported Exact Match, create alert only after threshold/freshness/availability/deduplication checks, deliver notifications and record outcomes. Recheck state before provider calls and before persistence/alerting. Stop future jobs after pause, stop, remove, deletion, cancellation or checkout/completion.

## 6. Functional requirements

Existing source requirement IDs remain authoritative. The FR-GUEST and FR-SAFE rows are additive v4.1 requirements from the owner-approved reconciliation; the FR-AI priority split is clarified below.

| Area / IDs | Required behaviour | Priority |
|---|---|---|
| Search `FR-SEARCH-01..07` | India destination/hotel query; validate dates and occupancy; call only enabled authorised capable providers; persist per-source states; canonical property resolution; return source/time/currency/terms/availability/deep link; quotas, retries, timeouts and cost controls | P0 |
| Comparison `FR-COMP-01..05` | Group same hotel/stay/occupancy; Equivalent/Different/Insufficient labels; field reasons; rank lowest equivalent separately from lowest overall; exclude incomplete/stale/unavailable from winner | P0 |
| Outbound `FR-OUT-01..02` | Authorised HTTPS deep links, reject arbitrary redirects; idempotent click-out; never checkout or payment | P0 |
| Auth/ownership `FR-AUTH-01/02` | Supabase Auth for account features; server-side ownership plus database RLS for all user-owned data | P0 |
| Guest sessions `FR-GUEST-01..04` | Short-lived opaque guest sessions; anonymous search/results/click-out only; scoped ownership, expiry, rate limits and no persistent booking/save features | P0 |
| Age/safeguards `FR-SAFE-01..03` | Permit under-18 accounts only through approved age-appropriate safeguards and any required guardian-consent flow; minimise age/guardian data | P0 |
| Booking `FR-BKG-*` | Safe URL and PDF intake; manual entry/correction and user confirmation always available; OCR/LLM extraction only after approval; user controls; no OTA/card credentials | P0 |
| Monitoring `FR-MON-*` | Four scheduled cycles/day at 00:00, 06:00, 12:00 and 18:00 IST; authorised providers only; source-specific quotas/retries; idempotency; state checks and stop conditions | P0 |
| Price/history/alerts | Canonical price and policy normalisation; timestamped observations; no false movements; deterministic threshold and deduplication | P0 |
| Notifications | Email/in-app; WhatsApp only after opt-in/approved templates; delivery state/message IDs and callbacks | P0 |
| AI `FR-AI-01..03` | OCR, structured extraction and advisory mapping are P0 capabilities but public requests remain disabled until a reviewed non-Gemini alternative provider is approved; Gemini internal synthetic/redacted testing only; manual booking entry/correction is always available; AI never determines authoritative equivalence/availability/savings | P0 / gated |
| Conversational assistant `FR-AI-04` | Grounded support over authenticated user-owned records; no booking actions or invented live data | P1 |
| Privacy/operations | Access/export/deletion, retention controls, correlation IDs and safe job/provider/notification telemetry | P0 |

Full FR tables and v3.0 implementation-level FR identifiers remain in the complete source appendices.

## 7. Search criteria and canonical offer data

| Data group | Fields / handling |
|---|---|
| Search identity | `search_id`, optional `user_id`, `guest_session_id` or token hash, query type/text, creation/expiry, locale; exactly one owner context applies |
| Destination | Text, canonical destination ID, city/state/country and geo bounds; MVP country must be India |
| Stay | Check-in/out, timezone and nights; hotel-local date interpretation where known; checkout after check-in |
| Occupancy | Rooms, adults, children, child ages and per-room allocation; preserve provider-required ages |
| Property | Canonical/provider hotel IDs, name, address, city/state/country and geo; name alone is not identity proof |
| Room/rate | Original and canonical room names, category, beds, capacity, meal plan and rate-plan ID |
| Cancellation | Refundable flag, deadline, fee/penalty, source policy text and timezone; unknown is not free cancellation |
| Payment | Pay-now/pay-later, deposit, prepaid/pay-at-property and restrictions; no card data |
| Price | Base, taxes, mandatory fees, optional charges, full-stay total, currency and price basis; incomplete components remain explicit |
| Availability | State, inventory timestamp, recheck result and expiry; only source-backed current availability may be verified |
| Source evidence | Provider, offer/request IDs, timestamp, permitted evidence and deep link; do not store prohibited raw payloads or excess personal data |

## 8. Database design and canonical model

The v3.0 logical schema remains the baseline; v4.0 adds pre-booking search entities and offer context, and v4.1 adds explicit guest-session ownership/lifecycle. UUID primary keys, explicit foreign keys, UTC event timestamps, hotel-local `DATE` values and `NUMERIC` money fields are required. Use Prisma migrations against Supabase PostgreSQL. Names are illustrative and may be adapted to repository conventions.

| Entity/table | Key fields / purpose |
|---|---|
| `profiles` | `auth.users.id`, display name, email, phone E.164, locale, created/deleted timestamps; no duplicated auth secrets |
| `notification_preferences` | user, channel flags, WhatsApp opt-in/out timestamps and consent evidence |
| `hotels` | canonical name, address, city, state, country, geo and identity status; `country_code=IN` for MVP |
| `hotel_provider_mappings` | hotel, provider, provider hotel ID, confidence, verification status and evidence |
| `provider_configs` | provider, enabled flag, capabilities, limits, terms review timestamp and secret reference; credentials remain in secret manager |
| `guest_sessions` | opaque session-token hash, created/expiry/last-used timestamps, rate-limit counters and revocation state; no user profile or direct PII |
| `hotel_searches` | search criteria, optional authenticated user, guest-session reference/hash, status and expiry |
| `search_provider_runs` | per-provider run status, request ID, timing, outcome, duration and error code |
| `search_offers` | immutable pre-booking offer snapshots subject to provider terms |
| `search_offer_comparisons` | same-search canonical-hotel groups, class, field result JSON and rule version |
| `offer_clickouts` | permitted click events, attribution context, destination hash and idempotency key |
| `bookings` | user, hotel, source, sanitised URL, dates, occupancy, original total/currency and monitoring state |
| `booking_documents` | private storage key, MIME, size, page count, checksum, scan status and retention deadline |
| `booking_extractions` | immutable extraction result, model/version, schema version, confidence, evidence and state |
| `booking_rooms` | per-room source/canonical room, bed, meal, cancellation and payment conditions |
| `monitoring_jobs` | booking, due/start/finish, status, attempt, idempotency key and cycle key |
| `price_checks` | one provider attempt with outcome, duration, request ID and error code |
| `provider_offers` | immutable post-booking observation snapshot, terms, total, availability and timestamps |
| `price_comparisons` | booking/offer match class, field outcomes, reasons and rule version |
| `savings_opportunities` | gross/net figures, unknown cost flags and potential/verified/realised state |
| `alerts` / `notification_deliveries` | canonical alert, dedupe fingerprint, channel, provider message ID and delivery state |
| `assistant_sessions` / `assistant_messages` | user-scoped support context and grounded answers |
| `audit_events` | security-sensitive and administrative state changes, without secrets or raw document contents |

Integrity: enforce ownership/RLS; foreign keys and constraints; unique provider IDs; idempotency keys; non-negative money; checkout after check-in; explicit null/unknown semantics; append-only source observations/extractions where required; appropriate indexes on owner, status, due time, provider, hotel, date range and expiry.

## 9. Provider adapter architecture and readiness

Each adapter exposes typed capabilities independently (search, details, rate rules, availability recheck, repeat monitoring, deep link). Registry eligibility checks enabled state, authorisation/terms review, geography, capability, quota and health. Use sandbox/test credentials separately from production secrets. Store source-level provider outcome even when another source succeeds.

Provider interface contract must cover:

- `searchHotels(criteria)`
- `getHotelDetails(providerHotelId, context)`
- `getOffers(providerHotelId, stay, occupancy)`
- `getRateRules(offerId)`
- `recheckAvailability(offerId, context)`
- `monitorBooking(criteria)` or equivalent rate-shopping operation
- `buildAuthorisedDeepLink(offer/context)`
- provider status/error mapping and webhook verification where supported

Capabilities are disabled until commercial, legal, privacy, security and technical approval. Rate-shopping/search access is not implied by supply connectivity access. Never claim all roadmap providers are connected.

## 10. Pre-booking matching and ranking algorithm

Comparison follows deterministic rules in order:

1. **Property identity:** canonical hotel IDs must agree and be supported by provider ID/address/geospatial evidence; uncertain identity does not merge.
2. **Stay:** exact check-in and check-out, interpreted in hotel-local context where known.
3. **Occupancy:** exact rooms, adults, children, required ages and per-room allocations.
4. **Room/bed:** equivalent category, configuration and material capacity; known material difference creates alternative, unknown blocks equivalence.
5. **Meals:** equivalent meal inclusion and eligible guest coverage.
6. **Cancellation:** equivalent refundability, deadline, penalties and policy timezone.
7. **Payment:** equivalent prepayment, pay-at-property, deposit and restrictions.
8. **Price:** comparable full-stay total with taxes and mandatory fees; incomplete price blocks equivalent winner.
9. **Currency:** same currency or approved timestamped FX conversion.
10. **Availability/freshness:** fresh/available at observation time and revalidated where required.
11. **Ranking:** lowest total among equivalent offers; lowest total overall as a separately labelled group; other supported sorts only where terms are known.

Pre-booking labels: `Equivalent Rate`, `Different / Comparable Rate`, `Insufficient Data`. Incomplete, stale or unavailable offers cannot be equivalent-price winners. Persist field-level outcomes, reasons, evidence and comparison rule version.

## 11. Post-booking matching and savings engine

Preserve `Exact Match`, `Comparable Alternative` and `Not Comparable`; internal states may include `Needs Evidence`, `Inconclusive` and `Stale`. Only a fresh available Exact Match with complete price and deterministic evidence can create a verified savings opportunity.

Use decimal arithmetic, retain original currency and separate gross from estimated net. Unknown cancellation cost, fees or refund timing remain unknown/incomplete. Potential savings is an estimate; verified opportunity is a rule-qualified observation; realised savings requires user-reported or otherwise supported final booking/refund details. Click-outs and notification opens never prove realised savings. Alert threshold, cooldown and minimum improvement are open configuration decisions.

## 12. Search orchestration, scheduler and cost controls

### Search controls

- Provider eligibility before dispatch; parallel fan-out with provider and global concurrency controls.
- Persist independent provider states; return partial results after configured threshold/deadline.
- Per-provider connect/read/total timeouts. Failure is not a price observation.
- Bounded exponential backoff with jitter for transient failures; honour `Retry-After`; do not retry permanent scope/credential errors indefinitely.
- Unique search + provider + attempt idempotency keys.
- Cache only if agreement permits; configure TTL per provider and field.
- Track request counts and estimated costs by search/user/day; enforce budgets/circuit breakers.
- Expire search sessions/offers according to source rights; refresh before click-out only when supported.

### Monitoring controls

- Four scheduled cycles per 24 hours per eligible booking, best effort under provider quotas.
- Use Asia/Kolkata (IST) as the approved monitoring schedule timezone, with default dispatcher windows at 00:00, 06:00, 12:00 and 18:00 IST. The dispatch time is not a guarantee that provider tasks finish at that minute.
- Store event timestamps in UTC and persist the intended IST cycle date/number for idempotency; hotel stay dates remain hotel-local date values.
- Stable booking + local date + cycle + provider job identity.
- Provider concurrency caps and global backpressure.
- Bounded retries with jitter; honour retry-after; classify permanent authorisation/contract errors.
- Recheck booking state before provider call and before persistence/alert.
- Pause/stop/remove/delete/cancel/checkout stops future jobs.
- Capacity example from source: 100 users × one active booking × four cycles × seven sources can be up to 2,800 provider attempts/day before retries. This is a scenario, not a forecast. Actual limits must be configured.

## 13. API design

All APIs use `/api/v1`, JSON for ordinary requests/responses, server-side validation, ownership checks and a standard error envelope. Search creation/results may be accessed by either a verified Supabase user or a valid guest-session credential. Guest credentials are short-lived, opaque, session-scoped and rate-limited; they grant no access to booking/account endpoints. Booking, document, monitoring, profile, saved-search and account-linked history/alert endpoints require Supabase authentication and ownership checks. Provider/AI secrets remain server-side. Long-running provider work is asynchronous and returns a search/operation ID rather than blocking indefinitely.

| Method / path | Purpose |
|---|---|
| `POST /api/v1/guest-sessions` | Issue a short-lived opaque guest-session credential for anonymous search; enforce expiry and abuse controls |
| `POST /api/v1/searches` | Create search for either an authenticated user or valid guest session; validate criteria; create provider runs; return search ID and initial state |
| `GET /api/v1/searches/{id}` | Search status, criteria summary, expiry and per-provider status |
| `GET /api/v1/searches/{id}/results` | Paginated properties/offers and source coverage |
| `GET /api/v1/searches/{id}/hotels/{hotelId}/offers` | Offers for one canonical hotel and search criteria |
| `GET /api/v1/searches/{id}/comparison` | Field-level comparison and ranking groups |
| `POST /api/v1/offers/{id}/clickout` | Validate session/offer and return authorised redirect; record permitted click-out |
| `POST /api/v1/bookings/url` | Create booking draft from safe original URL |
| `POST /api/v1/bookings/documents/upload-url` | Create short-lived private upload session and opaque document ID |
| `POST /api/v1/bookings/documents/{id}/process` | Queue idempotent PDF extraction |
| `GET /api/v1/bookings/{id}/extraction` | Return extraction values, confidence, evidence and missing fields |
| `POST /api/v1/bookings/{id}/confirm` | Confirm corrected data and create monitoring schedule |
| `GET /api/v1/bookings` and `GET /api/v1/bookings/{id}` | List/read owned bookings |
| `PATCH /api/v1/bookings/{id}` | Update permitted fields; material edits invalidate comparison and require reconfirmation |
| `POST /api/v1/bookings/{id}/pause` / `resume` | Change monitoring state after eligibility checks |
| `DELETE /api/v1/bookings/{id}` | Start deletion/retention workflow and stop future checks |
| `GET /api/v1/bookings/{id}/price-history` | Read timestamped observations and match classes |
| `GET /api/v1/alerts`; `POST /api/v1/alerts/{id}/read` | List/mark owned alerts |
| `PATCH /api/v1/notification-preferences` | Update channels and record consent transitions |
| `POST /api/v1/assistant/sessions/{id}/messages` | Grounded question using authenticated user-owned context only |
| `POST /api/v1/webhooks/{provider}` | Verify provider callback signature, timestamp and replay protection |

Source example search request: destination query `Goa`, check-in `2027-01-15`, check-out `2027-01-18`, one room, two adults, one child aged eight, currency INR. Canonical offer summary and standard error examples are preserved in source appendices.

Standard status conventions include 200, 201, 202, 400, 401, 403, 404, 409, 413, 422 and 429; error responses must be structured and must not disclose ownership-sensitive resource existence or secrets. Guest-session expiry/invalidity returns an appropriate unauthenticated/expired-session response and never falls back to a globally readable search.

## 14. AI integration requirements

### 14.1 P0 capabilities and public deployment gate

OCR, structured booking extraction and advisory property/room/policy mapping remain P0 product capabilities. Their public deployment is disabled until a non-Gemini alternative AI provider is explicitly approved for StayDrop's consumer-facing purpose, the all-ages audience (including under-18 users where applicable), the relevant booking-document data, privacy/security controls, region, retention and contractual terms. Gemini may be used only for permitted internal testing with synthetic or appropriately redacted test data. Gemini is not the public production provider under this baseline. OpenAI or another service is only a candidate until it passes the same review; it is not an automatic fallback.

Booking intake must remain functional without public AI. Users must be able to enter, correct and confirm mandatory reservation fields manually. OCR/LLM failure, provider unavailability or a disabled feature flag returns the user to manual entry/correction without losing the draft or original evidence.

### 14.2 AI behaviour when an approved provider is enabled

Use provider-agnostic interfaces for OCR, structured extraction, property/room identity assistance and cancellation/meal policy interpretation. AI request/response schema, model/version, prompt/schema version, confidence and evidence must be recorded. Validate output with Zod and domain checks. Unknown is not converted to false or zero. User must confirm material reservation fields before monitoring. AI is advisory and must not determine actual provider inventory, verified availability, price equality, match class or savings.

### 14.3 Conversational support assistant — P1

A grounded conversational support assistant is P1, not a P0 launch dependency. When enabled, it may answer only from the authenticated user's permitted stored booking, comparison, alert and observation context. It must not expose guest-session results belonging to another session, cross-user records, secrets or unverified live data; it must not perform booking actions. The assistant is disabled until the public AI approval gate has passed.

## 15. Security, privacy and URL/deep-link safety

- Enforce Supabase authentication and ownership at API/database levels for persistent user data; apply row-level security to user-owned searches, offers, bookings, documents, alerts and support data. Anonymous search is limited to a short-lived opaque guest session with scoped reads and strict rate limits; guest credentials cannot access booking or account endpoints.
- Keep all provider, AI and messaging secrets in a secret manager; never expose them to browsers or logs.
- Use HTTPS; strict allowlists; validate every redirect and DNS resolution; reject private, loopback, link-local, multicast, reserved and metadata-service IPs to prevent SSRF.
- Never fetch protected OTA account pages or bypass authentication/access controls.
- Redact tokens and personal query parameters from logs; do not log raw PDFs, booking references or unnecessary personal data.
- Store PDFs in private buckets with opaque keys and short-lived signed URLs. Validate extension, MIME, magic bytes, file size, page count, checksum and malware status.
- Verify inbound provider webhooks with signatures, timestamps and replay protection.
- Record WhatsApp consent evidence and stop messages after opt-out. For under-18 account holders, implement the approved age-appropriate safeguards and any required parent/guardian consent before account activation; the precise workflow is a pre-launch legal/privacy design gate.
- Define class-specific retention and deletion for guest sessions/searches, snapshots, PDFs, extracted data, alerts, assistant context, age/consent evidence and audit events. Guest sessions must have a short expiry and cannot become durable user histories unless the user signs in and explicitly saves/claims supported data.
- Provide data access/export/deletion workflows; maintain backups and recovery controls.
- Keep public AI/OCR/LLM processing disabled until a non-Gemini alternative provider is approved for the product audience, including minors where applicable. Review applicable Indian privacy rules, child/minor safeguards, provider terms and vendor data transfers with appropriate counsel before launch.

## 16. Non-functional requirements

- **Scale:** initial pilot up to 100 registered users; registered-user cap does not substitute for per-user/global search, request and booking caps.
- **Availability/fault tolerance:** source outages must degrade to partial results; background jobs must be retryable and idempotent.
- **Performance:** search first-result deadline, total timeout, p95 latency, extraction latency and API SLOs are OPEN; set only after provider sandbox/production measurements.
- **Reliability:** no duplicate monitor cycles/alerts from retries; failed provider checks never become prices.
- **Security:** ownership/RLS, SSRF prevention, secret management, private files and auditability are release requirements.
- **Data quality:** immutable source timestamp and evidence; money precision; explicit unknowns; deterministic match reasons.
- **Accessibility/responsiveness:** accessible responsive web interface in English for MVP.
- **Cost:** provider/AI/storage/hosting/email/WhatsApp costs measured by search and active booking/day with caps and circuit breakers.
- **Recovery:** RPO/RTO, backup frequency, retention and restore-test schedule remain OPEN and must be approved before production.

## 17. Error handling and failure behaviour

Provider timeouts, rate limits, errors, unsupported operations, no inventory and partial success must be distinct outcomes. A provider failure is never a zero price, no-availability conclusion across the market or evidence of movement. Preserve last successful observation with its original timestamp; mark it stale when policy requires. Retry transient failures with bounded backoff and honour provider `Retry-After`; disable or pause permanently invalid credentials/contract capabilities and alert operations. AI extraction failures return review/manual-entry path. PDF safety rejection must stop processing. Notification delivery failure is recorded and retried only under channel/provider policy. Invalid state transitions return conflict; over-limit uploads return 413; rate limits return 429 with safe retry guidance.

## 18. Observability and operational controls

Use correlation IDs across user request, search, provider runs, monitoring jobs, extraction, alert and notification. Emit structured, privacy-safe logs, traces and metrics for provider latency/outcome, quota use, result completeness, queue lag, job retries, extraction quality, offer freshness, false-alert tests, click-outs, notification acceptance/delivery, storage/AI/provider cost and error rates. Define dashboards and alerts for provider health, rate-limit saturation, stuck jobs, repeated extraction failures, notification failures, unexpected cost, security events and backup/recovery status. Maintain runbooks for provider outage, quota exhaustion, invalid credentials, AI vendor outage, job backlog, notification failures, suspected data exposure, deletion request and recovery.

## 19. Testing strategy and required test matrix

- **Unit:** criteria validation, URL/redirect/IP validation, canonical money/fee composition, hotel identity, match rules, savings arithmetic, lifecycle transitions, alert threshold/cooldown/dedupe, consent state.
- **Contract:** each provider adapter's capability matrix, request/response mapping, rate limits, `Retry-After`, errors, webhook signatures, deep links and source attribution.
- **Integration:** database constraints/RLS, guest-session scoping/expiry/rate limits, storage signed URLs, manual booking entry/correction, feature-gated OCR/LLM schema validation, queue retry/idempotency, email/WhatsApp callbacks, search fan-out and partial results.
- **Golden data:** same/different hotel, room/bed, occupancy, meals, cancellation, payment, taxes, currencies, stale quotes, unknowns and availability fixtures.
- **Security:** cross-user and cross-guest-session access attempts, guest-token guessing/replay/expiry, under-18 age/safeguard/consent tests, SSRF, DNS rebinding/redirect chains, arbitrary click-out, secret leakage, PDF MIME/magic mismatch, malware rejection, webhook replay and prompt injection/data leakage.
- **End-to-end:** guest search/session expiry and authenticated search, account registration including approved minor safeguards, comparison, click-out, booking URL/PDF with manual entry/correction (and gated extraction where approved), confirmation, four IST monitor windows, alert, pause/resume/stop/delete, notification consent and history.
- **Load/cost:** 100-user pilot scenario, concurrent search fan-out, provider quotas, queue backlog, retry storms and budget circuit breakers.
- **Acceptance:** full v4.0 SRD acceptance list and retained v3.0 acceptance gates in appendices.

## 20. Deployment, environments and migrations

Maintain isolated local/development, staging and production environments. Use test/sandbox credentials outside production, production secrets only in server-side secret storage, database migrations under version control, reviewed schema changes, rollback plans and deployment health checks. Production must have approved provider credentials, backup/restore, monitoring/error reporting, privacy/retention configuration and incident runbooks. Use the approved topology: React/Vite static frontend on Cloudflare Pages Free, Node.js/TypeScript API on Render Free, Supabase Free for PostgreSQL/Auth/Storage, Prisma migrations and Trigger.dev for background tasks. Free tiers are for development/demo/limited pilot only; do not promise production availability. Hosting region and cross-border transfer controls require explicit approval. Background tasks remain separately executable from web request handlers. Use staged enablement of provider capability flags; do not enable unapproved sources in production.

## 21. Implementation phases and release gates

1. **Foundation:** preserve repository/build/deploy pipeline; implement Supabase Auth, ownership/RLS, approved minor-safeguard hooks, profile, guest-session capability, core schema and baseline security tests.
2. **Search foundation:** guest/authenticated search request and session, destination/date/occupancy validation, provider registry, mock adapter, fan-out, provider-run status, scoped results and partial-result UX.
3. **Comparison and provider coverage:** canonical hotel mapping, offer normalisation, deterministic match/ranking, two-source authorised end-to-end provider proof and safe click-out.
4. **Booking intake:** URL safety, private upload, malware scanning, mandatory manual entry/correction and user confirmation; add OCR/LLM extraction only after alternative-provider approval.
5. **Monitoring and alerts:** central dispatcher at 00:00/06:00/12:00/18:00 IST, idempotent cycles, provider quotas, matching/savings, dedupe and email/in-app/WhatsApp gating.
6. **Pilot hardening:** cost caps, security/privacy/minor-safeguard review, UAT, restore/recovery and runbooks; P0 acceptance must pass for 100-user pilot and configured active limits. Grounded conversational support assistant remains P1.

## 22. Acceptance criteria and release gate

The release gate includes: valid India search and authorised provider runs; two independent attributed live rate sources (or qualified aggregator); transparent per-source partial results; golden-tested property and rate matching; complete/versioned offer snapshots; safe authorised click-out; safe URL/PDF intake with user confirmation; four daily monitoring cycles with quotas/idempotency/retries/stops; correct match/savings states; deterministic validation over AI; deduplicated consent-based notifications; no false price changes from failures/stale/incomplete data; RLS/API isolation; approved provider contracts, privacy, retention/deletion, backup/recovery, budget and incident runbooks; 100-user cap plus separate search/request/booking limits.

**Launch blockers:** mock adapters do not satisfy live-provider readiness. Without two authorised attributed rate sources, live cross-platform comparison stays disabled or clearly limited. Under-18 registration remains disabled until its approved safeguard/consent controls are implemented. Public AI/OCR/LLM remains disabled until a non-Gemini alternative provider is approved; manual booking entry/correction must work for P0. The grounded support assistant is P1.

## 23. Remaining open technical decisions before implementation freeze

Owner-approved choices are fixed in this v4.1 baseline; the following implementation or external dependencies remain open.

| Decision | Why it matters | Required next action |
|---|---|---|
| Exact guest-session token transport across Pages/API domains, TTL, abuse limits and optional sign-in conversion | Prevents session theft, cross-session access and abuse while preserving anonymous search | Design and security-test before API freeze |
| Age assurance, guardian-consent workflow where applicable, minor-specific support and retention | Implements the approved all-ages policy safely | Legal/privacy review and product design before under-18 launch |
| Alternative public AI provider, permitted audience/data categories and processing terms | Public P0 OCR/extraction/mapping remains disabled until approval | Vendor, privacy, security, age-eligibility and cost review before enablement |
| Two live sources / aggregator | Required to claim cross-platform comparison | Prove search → offers from distinct sources → comparison → deep link end-to-end |
| Provider capabilities and fan-out | Search and monitoring rights can differ | Maintain per-operation capability matrix |
| Cache/retention rights | Provider contracts can restrict snapshots/history | Define TTL and permitted fields per provider before schema freeze |
| Search result SLA | Provider latency drives user experience | Measure and set first-result deadline/timeout |
| Freshness/recheck windows | Determines whether offers may be called available | Set per-source freshness and revalidation policy |
| Active booking/search caps | 100 users does not cap API cost | Set per-user/global quotas and budget circuit breakers |
| Savings threshold/cooldown | Prevents noisy alerts | Set absolute/percentage threshold, cooldown and improvement fingerprint |
| WhatsApp BSP, email sender and hosting/data region | Delivery, cost, privacy and residency | Complete vendor/DPA/region review |
| RPO/RTO, backup and restore schedule | Recovery obligations | Set, document and test before customer-data pilot |
| PDF limits and retention schedule | Storage, privacy and provider data rights | Approve before real PDF acceptance |

## 24. Version precedence and source baseline

- This SRD v4.1 is the active normative software-requirements baseline and incorporates the owner-approved decisions dated 29 December 2026.
- PRD defines product outcomes and priorities; SRD defines testable system behaviour; TRD defines the approved implementation architecture and technical decisions.
- The TRD-approved React/Vite, Node.js/TypeScript, Supabase PostgreSQL/Auth/Storage, Prisma, Zod, Trigger.dev, Cloudflare Pages and Render baseline supersedes the older Next.js/Vercel proposal in the historical SRD source material.
- Guest search, account requirements for persistent features, all-ages eligibility subject to safeguards, public AI gating, P1 conversational support and fixed default IST monitoring windows must remain consistent across the PRD and TRD.
- Historical source-preservation appendices are non-normative transcripts. Where their text conflicts with the active v4.1 body, this v4.1 body and current owner decision register take precedence.

> **Historical source notice:** The appendices below preserve original v3.0/v4.0 source transcripts for traceability. They are non-normative where they conflict with this reconciled SRD v4.1 or the approved TRD stack. Use Sections 1–24 above as the active requirements baseline.

# Source preservation appendices

The following appendices retain the complete extracted text of both supplied SRD PDFs, including the preserved v2.0 baseline, historical v1.0 material, detailed database schema, API examples, provider research, security requirements, NFR targets, test matrices, implementation details and open-decision registers.

## SRD v3.0 — complete source-preservation transcript

> The following is the complete text extraction of the supplied PDF, retained page-by-page for traceability. Original page order and wording are preserved; only Markdown page wrappers have been added. Tables may retain PDF text-layout spacing.

### SRD v3.0 — PDF page 1

```text
                                                                      STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT




STAYDROP


Software Requirements
Document
Elaborated system and engineering specification | Version 3.0



Document status: Expanded draft for product, engineering, QA and security review



Product                          StayDrop - automated post-booking hotel price monitoring


Platform                         Responsive web application


Market                           Hotels located in India only


Language                         English


Architecture                     Modular web application with background workers and provider adapters


Version                          3.0 - Expanded draft (v2.0 baseline preserved)


Date                             03 November 2026


Pilot capacity                   Up to 100 registered users


Monitoring cadence               Four scheduled checks per day per active booking




Document status: Draft for product and engineering review

Prepared from StayDrop PRD v1.0, StayDrop SRD v1.0, user-confirmed decisions, and clearly-labelled design
recommendations.




StayDrop SRD v3.0 | Confidential working draft | Page 1
```

### SRD v3.0 — PDF page 2

```text
                                                                              STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT



Document purpose, status and conventions
This SRD expands StayDrop SRD v1.0 into an engineering-oriented specification. It describes the proposed system
boundary, components, data model, APIs, background workflows, provider integration rules, AI service interfaces,
security controls, non-functional requirements and testable release criteria.

The original stack is retained as a working baseline: Next.js, React, TypeScript, Tailwind CSS, shadcn/ui, Node.js/Next.js
server routes, PostgreSQL on Supabase, Supabase Auth, Supabase Storage, Trigger.dev, Resend and Vercel. This is a
proposed stack from SRD v1.0, not a decision independently verified by performance testing.

    Terminology “Must” denotes a required system behaviour. “Should” denotes a strong recommendation. “May”
    denotes an optional capability. Any provider or AI capability remains disabled until its access, terms, security
    and technical suitability are approved.




1. System overview and boundaries
StayDrop accepts a hotel reservation URL or PDF confirmation, extracts and confirms reservation attributes, schedules
authorised hotel-rate checks four times per day, normalises returned offers, classifies comparability, calculates
potential savings and delivers notifications. The user independently acts on any alternative offer outside StayDrop.


1.1 In-scope components
    Responsive web frontend and authenticated user experience.
    Application API and domain services for users, bookings, observations, comparisons and alerts.
    Private document upload and asynchronous PDF/OCR/LLM extraction pipeline.
    Hotel identity resolution, room/rate assistance and policy interpretation.
    Provider adapter layer for approved hotel-data APIs and direct-hotel sources.
    Scheduled background monitoring, retries, deduplication and job telemetry.
    Deterministic price matching and savings calculation engines.
    Email, in-app and WhatsApp notification adapters.
    AI support assistant grounded in the authenticated user’s stored booking and price data.


1.2 Out-of-scope components
    Automatic cancellation, modification or creation of hotel bookings.
    Storage of OTA credentials, payment-card data or hotel account passwords.
    Unauthorised scraping, anti-bot evasion or browser automation against protected OTA pages.
    Payment collection, Razorpay checkout, subscriptions and paid-plan entitlements in the free MVP.
    International hotel coverage and native mobile applications in the initial release.


2. Confirmed system constraints
     Constraint                  Requirement


     Geographic scope            Hotel properties must be located in India.

     Language                    English user interface and notifications for initial MVP.

     Users                       Pilot capacity up to 100 registered users.




StayDrop SRD v3.0 | Confidential working draft | Page 2
```

### SRD v3.0 — PDF page 3

```text
                                                                             STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT



    Constraint                   Requirement


    Monitoring cadence           Four scheduled check cycles per 24 hours for each active monitored booking.

    Provider access              Only documented, authorised APIs/integrations with suitable rate-shopping capability.

    Notifications                Email, in-app and WhatsApp; WhatsApp requires separate opt-in.

    Commercial model             Free to end users during initial MVP; operating costs still exist.

    Booking intake               Original booking URL and PDF confirmation upload.

    Payments                     No payment processing in initial MVP.




3. Proposed architecture and technology
    Layer                  Technology baseline                      Responsibility


    Frontend               Next.js + React + TypeScript             Responsive pages, booking flows, dashboard, alerts and
                                                                    support chat.

    UI                     Tailwind CSS + shadcn/ui                 Consistent accessible design system.

    Application backend    Next.js server routes / Node.js          Authentication-aware APIs, validation and domain
                                                                    orchestration.

    Database               PostgreSQL on Supabase                   Relational data, constraints, indexes and user-level isolation.

    Authentication         Supabase Auth                            Identity, sessions and supported OAuth/email flows.

    File storage           Supabase Storage                         Private booking PDF objects and controlled access.

    Background jobs        Trigger.dev                              Scheduled polling, extraction, retries and notification tasks.

    Email                  Resend                                   Transactional email and delivery events.

    WhatsApp               WhatsApp Business Platform via           Opt-in notifications, approved templates and delivery
                           approved Cloud API/BSP                   callbacks.

    AI services            Provider-agnostic API adapters           OCR, LLM extraction, entity/room/policy assistance and
                                                                    support assistant.

    Hosting                Vercel + Supabase                        Web/API deployment and managed data services; confirm
                                                                    region and transfer controls.



Architecture style: modular monolith for the initial 100-user pilot, with independently testable modules and provider
adapters. Separate deployment of every domain module is not required at this scale. Background work must execute
outside user-facing request handlers.




StayDrop SRD v3.0 | Confidential working draft | Page 3
```

### SRD v3.0 — PDF page 4

```text
                                                                         STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT



4. Logical component architecture
    Component                  Inputs                                   Outputs / duties


    Web application            User actions, account session            Forms, dashboard, booking detail, history, alerts,
                                                                        preferences and AI chat.

    Booking intake service     URL or uploaded PDF                      Validated submission, source host, document
                                                                        reference and extraction job.

    Document extraction        Private PDF and OCR text                 Structured booking fields, per-field confidence,
    service                                                             evidence and warnings.

    Hotel identity service     Property name, address, geo, provider    Canonical hotel ID and provider-specific mappings
                               IDs                                      with confidence.

    Provider adapter           Canonical search request                 Provider-normalised offers and provider request
    registry                                                            telemetry.

    Monitoring scheduler       Active bookings and due times            Idempotent provider-check jobs.

    Price normaliser           Provider offers, currency, fees and      Canonical offer record.
                               policies

    Comparison engine          Confirmed booking + canonical offers     Exact Match / Comparable Alternative / Not
                                                                        Comparable.

    Savings engine             Original and alternative totals, known   Gross, estimated net and savings status.
                               costs

    Notification service       Verified alert event and preferences     Email, in-app and WhatsApp delivery events.

    Support assistant          User question + permitted stored         Grounded answer with timestamp/source references.
                               context




5. Core end-to-end workflows
5.1 URL submission workflow
 1. Authenticate the user and validate request ownership.
 2. Parse the URL with a strict URL parser; allow HTTPS only and apply a hostname allowlist for known provider
     domains.
 3. Resolve redirects safely; reject private, loopback, link-local and non-HTTP(S) destinations to prevent SSRF.
 4. Remove or redact query parameters that may contain tokens or personal data before logging.
 5. Identify source provider and extract a permitted booking/property identifier if supported.
 6. Do not fetch protected account pages or bypass access controls. Use an authorised provider API or ask the user for
     a PDF / missing booking fields.
 7. Create a draft booking record and return a confirmation form.


5.2 PDF upload and extraction workflow
 1. Create a short-lived, user-scoped upload session for private storage.
 2. Validate extension, MIME type, magic bytes, file size, page count and malware scan result.

StayDrop SRD v3.0 | Confidential working draft | Page 4
```

### SRD v3.0 — PDF page 5

```text
                                                                              STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT


 3. Store the source file in a private bucket using an opaque object key.
 4. Extract embedded text where available; run OCR for scanned pages.
 5. Call the LLM extraction adapter with only the necessary text/image fragments and schema instructions.
 6. Validate returned values against schema, dates, currencies, occupancy constraints and confidence rules.
 7. Persist an extraction result with field-level confidence, source evidence and model/version metadata.
 8. Present a user review screen; do not transition to Monitoring until all required fields are confirmed.


5.3 Scheduled monitoring workflow
 1. Select active bookings due for one of four daily check cycles.
 2. Create idempotent monitoring job records, distributed by provider rate limits and queue capacity.
 3. Build canonical search conditions from the user-confirmed booking.
 4. Call each configured authorised provider adapter independently.
 5. Normalise successful provider responses; store errors separately.
 6. Match hotel identity, room/rate plan, dates, occupancy, meals, cancellation/payment rules and taxes/fees.
 7. Calculate savings only for supported comparisons.
 8. Create a verified alert event only when the deterministic rules and configured threshold pass.
 9. Deliver alerts to enabled channels and record delivery outcomes.
 10. Schedule the next check unless the booking is paused, stopped, cancelled or completed.


6. Functional requirements
    ID                 Requirement                                                                                       Priority


    FR-AUTH-01         The system shall authenticate users before exposing user-specific booking or notification data.   P0

    FR-AUTH-02         The system shall enforce ownership checks at API and database levels.                             P0

    FR-AUTH-03         The system shall support email/password and Google login, secure sign-out, session expiry and     P0
                       account recovery.

    FR-BKG-01          The system shall accept an original booking URL and/or PDF confirmation for a new booking.        P0

    FR-BKG-02          The system shall validate URLs against HTTPS, allowlisted domains and SSRF protections.           P0

    FR-BKG-03          The system shall support private PDF upload with type, size, page and malware checks.             P0

    FR-BKG-04          The system shall extract property, stay dates, occupancy, room count, room type, meal plan,       P0
                       cancellation rules, payment terms and price components where present.

    FR-BKG-05          The system shall require user review and confirmation before monitoring.                          P0

    FR-BKG-06          The system shall support edit, pause, resume, stop and remove operations for owned bookings.      P0

    FR-MON-01          The system shall schedule four price-check cycles per 24 hours for active bookings.               P0

    FR-MON-02          The system shall use only provider adapters with valid authorisation and documented permitted     P0
                       use.

    FR-MON-03          The system shall apply provider-specific quotas, concurrency limits, timeouts and retry/backoff   P0
                       policies.

    FR-MON-04          The system shall stop scheduling after checkout or an explicit stop/removal action.               P0




StayDrop SRD v3.0 | Confidential working draft | Page 5
```

### SRD v3.0 — PDF page 6

```text
                                                                               STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT



    ID                 Requirement                                                                                          Priority


    FR-PRICE-01        The system shall normalise offer prices, currency, tax/fee components, room/rate attributes and      P0
                       availability.

    FR-PRICE-02        The system shall classify offers as Exact Match, Comparable Alternative or Not Comparable.           P0

    FR-PRICE-03        The system shall not issue a verified price-drop alert from an incomplete or failed check.           P0

    FR-PRICE-04        The system shall calculate gross potential and estimated net savings separately.                     P0

    FR-HIST-01         The system shall store authorised price observations with provider and timestamp.                    P0

    FR-ALERT-01        The system shall create alert events only after deterministic eligibility and threshold checks.      P0

    FR-ALERT-02        The system shall deduplicate repeated alerts for the same unchanged offer.                           P0

    FR-NOTIF-01        The system shall support email and in-app notifications.                                             P0

    FR-NOTIF-02        The system shall support WhatsApp notifications only after explicit opt-in and approved delivery     P0
                       configuration.

    FR-NOTIF-03        The system shall track delivery state and provider message identifiers where available.              P0

    FR-AI-01           The system shall expose a provider-agnostic OCR API adapter.                                         P0

    FR-AI-02           The system shall use structured LLM extraction with schema validation and field confidence.          P0

    FR-AI-03           The system shall support AI-assisted hotel entity matching and room matching.                        P0

    FR-AI-04           The system shall support AI-assisted cancellation and meal policy interpretation.                    P0

    FR-AI-05           The system shall support a grounded AI support assistant for booking and savings questions.          P1

    FR-AI-06           AI output shall not alone determine verified price equality, availability or savings.                P0

    FR-PRIV-01         The system shall provide user data access, export/deletion pathways and documented retention         P0
                       controls.

    FR-OPS-01          The system shall log background jobs, provider failures and notification failures with correlation   P0
                       IDs.




7. Booking data requirements
    Field group        Required / optional fields                                        Validation notes


    Identity          user_id, canonical_hotel_id, source_provider,                     Never use booking reference as an
                      source_booking_url (sanitised), booking_reference                 authentication credential.
                      (optional)

    Property          hotel name, city, state, country, address, provider               Country must be India for MVP; resolve
                      property IDs                                                      ambiguous properties conservatively.

    Stay              check_in, check_out, timezone, nights                             Check-out must be after check-in; hotel-local
                                                                                        timezone used for date interpretation.

    Occupancy         room_count, adult_count, child_count, child_ages                  Use per-room occupancy where provider
                                                                                        requires it.


StayDrop SRD v3.0 | Confidential working draft | Page 6
```

### SRD v3.0 — PDF page 7

```text
                                                                                      STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT



    Field group           Required / optional fields                                                Validation notes


    Room                  room name/category, bed configuration,                                Preserve source text and canonical mapping
                          smoking/accessibility attributes if known                             separately.

    Meal                  meal_plan, included_meals, guest coverage                             Unknown is distinct from “no meals”.

    Cancellation          refundable flag, cancellation deadline, policy text, known            Unknown is distinct from free cancellation.
                          fee

    Payment               prepaid/pay-at-property, deposit, pay-later terms,                    Do not store card data.
                          payment restrictions

    Price                 base, taxes, mandatory fees, total, currency, price basis,            All comparisons use total payable for the full
                          per-room/per-stay                                                     stay and requested occupancy.




8. Database design
The following is a proposed logical schema. Names are illustrative and may be adapted to Supabase/PostgreSQL
naming conventions. Every user-owned table must include an ownership path suitable for Row Level Security. Use
UUID primary keys, timestamptz for event times, date for hotel-local stay dates, numeric/decimal for money, and ISO
currency codes.

    Table                        Important columns / relationships                                                Purpose


    profiles                    id = auth.users.id; display_name; email; phone_e164; locale; created_at;          User profile and contact settings.
                                deleted_at

    notification_preferences    user_id; email_enabled; in_app_enabled; whatsapp_enabled;                         Channel preferences and
                                whatsapp_opt_in_at; whatsapp_opt_out_at                                           consent evidence.

    bookings                    id; user_id; hotel_id; source_provider; source_url_sanitised;                     Canonical user booking.
                                booking_reference; dates; occupancy; original_total; currency;
                                monitoring_status; confirmed_at

    booking_documents           id; booking_id; user_id; storage_key; mime_type; size_bytes; page_count;          Private source confirmation and
                                checksum; scan_status; retention_until                                            retention metadata.

    booking_extractions         id; document_id; model_provider; model_version; raw_result_json;                  Extraction result and
                                validated_fields_json; confidence_json; state; created_at                         provenance.

    booking_rooms               id; booking_id; room_index; room_name_original; room_category;                    Per-room conditions for multi-
                                bed_configuration; meal_plan; cancellation_policy_id; payment_terms_json          room bookings.

    hotels                      id; canonical_name; address; city; state; country_code; latitude; longitude;      Canonical property master.
                                identity_status

    hotel_provider_mappings     id; hotel_id; provider; provider_hotel_id; match_confidence;                      Cross-provider hotel identity
                                verification_status                                                               map.

    provider_configs            id; provider; enabled; capability_flags; limits_json; terms_reviewed_at;          Provider configuration; secrets
                                credentials_secret_ref                                                            stored outside database.

    monitoring_jobs             id; booking_id; due_at; started_at; finished_at; status; attempt;                 Scheduled execution and retry
                                idempotency_key; error_code                                                       state.

    price_checks                id; booking_id; provider; checked_at; outcome; duration_ms; request_id;           One provider check attempt.
                                error_code; error_message_safe



StayDrop SRD v3.0 | Confidential working draft | Page 7
```

### SRD v3.0 — PDF page 8

```text
                                                                                           STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT


    Table                            Important columns / relationships                                                 Purpose


    provider_offers                  id; price_check_id; provider_offer_id; hotel_id; room/rate data; availability;    Immutable normalised source
                                     base/tax/fees/total; currency; terms_json; offer_url; observed_at; expires_at     offer snapshot.

    price_comparisons                id; booking_id; provider_offer_id; match_class; field_results_json; confidence;   Deterministic comparison
                                     rule_version; created_at                                                          outcome and field-by-field
                                                                                                                       evidence.

    savings_events                   id; booking_id; comparison_id; original_total; alternative_total;                 Potential/verified/realised
                                     gross_savings; known_switch_costs; estimated_net; status; created_at              savings lifecycle.

    alerts                           id; user_id; booking_id; savings_event_id; dedupe_key; created_at; read_at        In-app alert record and
                                                                                                                       deduplication anchor.

    notification_deliveries          id; alert_id; channel; provider_message_id; status; attempts; last_error;         Email/WhatsApp delivery trace.
                                     sent_at; delivered_at

    ai_assistant_sessions            id; user_id; created_at; expires_at                                               AI support session metadata.

    ai_assistant_messages            id; session_id; role; content_redacted; source_refs_json; created_at              Support history with sensitive-
                                                                                                                       data minimisation.

    consent_records                  id; user_id; purpose; channel; policy_version; granted_at; withdrawn_at;          Consent and preference audit
                                     evidence_json                                                                     trail.

    audit_events                     id; actor_user_id; action; target_type; target_id; outcome; correlation_id;       Security-relevant user actions;
                                     created_at                                                                        avoid sensitive payloads.

    fx_rates                         id; base_currency; quote_currency; rate; source; rate_at; retrieved_at            Auditable currency conversion
                                                                                                                       when needed.




8.1 Database integrity requirements
   Foreign keys must prevent orphaned user bookings, documents, offers, comparisons and alerts.
   Money columns must use NUMERIC with explicit currency; do not use floating-point arithmetic for savings.
   Unique constraints must prevent duplicate provider offer snapshots where provider identifiers and observation
    windows allow.
   Indexes are required for user_id, booking_id, monitoring_status, due_at, provider, checked_at and alert dedupe
    keys.
   Use immutable observation snapshots; corrections should be represented as new records or versioned decisions,
    not silently overwrite source data.
   Use RLS policies on every user-owned table; service-role credentials must never be exposed to the browser.


9. Booking and monitoring state machines
    Entity                  States                                         Allowed transitions / rules


    Booking                 Draft -> NeedsConfirmation ->                  Monitoring requires confirmed mandatory fields and at least one
                            Ready -> Monitoring -> Paused ->               configured source. Completed occurs at checkout; Stopped occurs
                            Monitoring -> Completed /                      by user action.
                            Stopped / Error




StayDrop SRD v3.0 | Confidential working draft | Page 8
```

### SRD v3.0 — PDF page 9

```text
                                                                                 STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT



    Entity             States                                      Allowed transitions / rules


    Document          Uploaded -> Scanning -> Processing           Failed extraction must not create a monitored booking.
                      -> Extracted ->
                      AwaitingConfirmation ->
                      Confirmed / Failed / Deleted

    Monitoring job    Queued -> Running -> Succeeded /             Idempotent execution; retry only transient failures; permanent
                      Partial / RetryScheduled / Failed /          auth/permission errors disable adapter and surface a source error.
                      Cancelled

    Price check       Success / Unavailable /                      Only Success can create offer observations. Unavailable is not an
                      Inconclusive / Failed                        error, but does not imply a cheaper or higher price.

    Price match       ExactMatch /                                 Only ExactMatch can qualify as a verified comparable price drop.
                      ComparableAlternative /
                      NotComparable / NeedsEvidence

    Savings event     Potential -> VerifiedOpportunity ->          Realised status requires a user-confirmed new booking outcome;
                      UserReportedRealised / Expired /             no automatic inference.
                      Invalidated




10. Provider integration architecture and readiness
Implement a provider adapter interface rather than embedding provider-specific code in the comparison engine. A
provider adapter is enabled only after partner approval, technical validation, contract review and an internal
capability test.

                         Public documentation evidence checked 03-
    Provider target                                                               Integration decision / caveat
                         Nov-2026


    Booking.com          Demand API documents accommodation search and            Evaluate Demand API access and rate-search fields. Do not
                         several integration flows, subject to partner access.    assume Connectivity APIs provide general consumer rate
                         Connectivity APIs are described as supply/property       shopping. New Connectivity Provider integrations were
                         connectivity.                                            shown as paused on the official portal at time checked.

    Expedia              Rapid API onboarding requires Expedia partner            Apply and confirm lodging search, India inventory,
                         status; application is reviewed.                         taxes/fees, rate rules and caching terms before enabling.

    Agoda                Direct Supply documentation is oriented to rates,        Do not treat supply endpoints as a demand-side hotel
                         allotment and inventory supplied by partners to          search API. Obtain explicit demand/forward-distribution
                         Agoda.                                                   access if needed.

    Cleartrip            Public Hotel API FAQ describes partner contact,          Obtain current API version, partner approval and
                         staging credentials and search/rate-rule/book/cancel     confirmation that rate search is allowed for StayDrop’s use
                         flow.                                                    case.

    MakeMyTrip           Public myBiz API page describes corporate travel         Not sufficient evidence of a public consumer hotel-rate-
                         request flows and hotel request fields.                  shopping API; obtain product-specific partner
                                                                                  documentation.

    Goibibo              No verified public consumer rate-shopping API            Require written partner confirmation and technical docs
                         specification was established from the reviewed          before implementation.
                         authoritative sources.




StayDrop SRD v3.0 | Confidential working draft | Page 9
```

### SRD v3.0 — PDF page 10

```text
                                                                            STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT


                           Public documentation evidence checked 03-
       Provider target                                                      Integration decision / caveat
                           Nov-2026


       Hotel direct        No universal direct-booking API exists across    Integrate only where the hotel/property authorises access
                           independent hotels; capabilities depend on the   and returns the required rate, availability and policy fields.
                           property booking engine/CRS or authorised
                           connectivity partner.




      Launch gate At least one provider must be approved and proven to return the data needed for an equivalent
      rate comparison for India hotels. A list of candidate providers is not proof of coverage.




10.1 Provider adapter contract
      searchOffers(criteria) -> normalised offer list, provider request ID, observed_at, response status.
      getRateRules(offerReference) -> cancellation, meal, payment and restriction terms where supported.
      getOfferDetails(offerReference) -> full property, room, occupancy and price breakdown where supported.
      healthCheck() -> adapter readiness, credential status and capability flags.
      Every adapter must expose explicit capabilities: search, rate rules, room content, cancellation terms, availability
       recheck and deep link.
      Adapters must implement idempotency, timeouts, retry classification, quota enforcement and safe error mapping.


11. Price normalisation and matching algorithm
11.1 Canonical offer structure
      Provider and provider offer identifiers.
      Canonical hotel ID and provider hotel ID, plus address/city evidence.
      Check-in/check-out, nights, room count and per-room occupancy.
      Room category, bed type/configuration, room attributes and rate-plan identifier.
      Meal plan and who receives included meals.
      Cancellation/refund policy, deadline and known penalties.
      Payment conditions including prepaid/pay-at-property and deposit terms.
      Base amount, taxes, mandatory fees, total payable, currency and price basis.
      Availability status, observation time, optional expiration time and source deep link.


11.2 Match evaluation order
    1. Property: same canonical hotel and corroborating provider mapping/address; fuzzy name alone is insufficient.
    2. Stay dates: exact check-in and check-out match.
    3. Occupancy: same number of rooms, adults, children and child ages where relevant.
    4. Room: equivalent category and bed configuration; ambiguous room mapping prevents Exact Match.
    5. Meal: equivalent meal inclusion and guest coverage.
    6. Cancellation: equivalent refundability, deadlines and cancellation penalties.
    7. Payment: equivalent prepayment, deposit, pay-at-property and payment restrictions.
    8. Price: full stay total including taxes and mandatory fees; same currency or auditable FX conversion.
    9. Availability: offer is currently bookable or revalidated at the time of alert generation.




StayDrop SRD v3.0 | Confidential working draft | Page 10
```

### SRD v3.0 — PDF page 11

```text
                                                                             STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT


11.3 Classification rules
    Class                   Rule result                                                System action


    Exact Match          All mandatory dimensions pass deterministic checks            Calculate savings; may trigger verified alert
                         and there is sufficient evidence.                             if threshold and freshness checks pass.

    Comparable           Property and stay context are relevant, but one or more       Show as alternative with differences; do
    Alternative          non-identical conditions exist and are explicitly known.      not call equivalent verified savings.

    Not Comparable       Property/stay/occupancy materially differs or required        Exclude from savings and verified alerts.
                         evidence is missing/ambiguous.



AI models may propose hotel/room mappings and interpret policy text. The deterministic comparison service must
consume verified fields and evidence. AI confidence must not be treated as provider availability or as a substitute for
missing cancellation terms.


12. Savings calculation engine
All monetary calculations must use decimal arithmetic. Calculate against total stay price for the complete requested
room and guest configuration, not a nightly headline price unless the source only exposes a clearly labelled per-night
price and the full total cannot yet be computed.

    Value                          Formula / treatment


    Original total                 Confirmed total paid/payable in original booking currency, including known taxes and
                                   mandatory fees.

    Alternative total              Current authorised quote total for equivalent stay/occupancy, including taxes and mandatory
                                   fees.

    Gross potential savings        Original total - alternative total. Only meaningful for an Exact Match.

    Known switching costs          Known cancellation fee + non-refundable loss + known new booking fees/charges + any other
                                   confirmed switching cost.

    Estimated net savings          Gross potential savings - known switching costs. If a material cost is unknown, display
                                   incomplete/unknown rather than assuming zero.

    Realised savings               User-confirmed original refund/cancellation outcome and new final booking total; store as
                                   user-reported unless independently verified.



If the alternative is more expensive, savings are zero/not applicable and the price movement may be shown as an
increase. If the original price or tax breakdown is incomplete, comparisons may be informational only and cannot be
classified as verified savings.

Alert threshold and re-alert cooldown are configurable parameters. The product owner must approve initial values
before pilot; the system must not hard-code a commercially arbitrary threshold.




StayDrop SRD v3.0 | Confidential working draft | Page 11
```

### SRD v3.0 — PDF page 12

```text
                                                                                  STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT



13. Monitoring scheduler and job execution
    Requirement                 Implementation detail


    Cadence                     Four scheduled cycles per 24 hours per active booking, with jobs distributed to avoid provider
                                bursts. Use Asia/Kolkata for user-facing schedule representation; store all timestamps in UTC.

    Idempotency                 Unique idempotency key based on booking_id + scheduled cycle + provider; duplicate execution
                                must not create duplicate observations or alerts.

    Concurrency                 Provider-specific worker concurrency and per-minute quotas; global queue limits configurable.

    Timeouts                    Provider-specific request and total-job timeout; a timeout becomes Inconclusive/Failed, never a
                                price value.

    Retry                       Exponential backoff with jitter for transient network, 5xx and rate-limit conditions; honour Retry-
                                After when provided.

    Permanent errors            Invalid credentials, disallowed use, missing scope or contract suspension should disable the adapter
                                and raise an operational incident; do not loop retries.

    Cancellation                Pause/stop/delete/checkout events cancel future scheduled jobs; in-flight work checks current state
                                before saving or alerting.

    Audit                       Record provider request ID, status, duration, attempt count and safe error code; never log secrets or
                                full personal booking payloads.



Capacity planning: 100 users × one active booking each × four daily cycles × seven candidate sources would produce
up to 2,800 provider-specific check attempts per day before retries. Actual load depends on the active-booking cap,
source coverage and fan-out rules. The active-booking cap must be set before pilot.


14. API design
All application APIs should be versioned under /api/v1, use JSON for normal requests/responses, enforce authenticated
ownership, validate inputs server-side and return consistent error envelopes. Uploads should use short-lived signed
upload URLs rather than proxying large PDF bodies through general request handlers.

    Method and path                              Purpose                         Key behaviour


    POST /api/v1/bookings/url                    Create booking draft from       Validate host/URL; store sanitised source metadata; return
                                                 URL                             draft and extraction status.

    POST /api/v1/bookings/documents/upload-      Create private upload session   Return short-lived signed URL and opaque document ID.
    url

    POST                                         Start extraction                Enqueue safe document processing; idempotent.
    /api/v1/bookings/documents/{id}/process

    GET /api/v1/bookings/{id}/extraction         Read extraction preview         Return fields, confidence, evidence and missing-field list.

    POST /api/v1/bookings/{id}/confirm           Confirm corrected booking       Validate required fields and create initial monitoring
                                                                                 schedule.

    GET /api/v1/bookings                         List current user bookings      Paginated; filter by monitoring status.

    GET /api/v1/bookings/{id}                    Read booking detail             Return owned booking and latest status.




StayDrop SRD v3.0 | Confidential working draft | Page 12
```

### SRD v3.0 — PDF page 13

```text
                                                                                         STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT


       Method and path                                Purpose                           Key behaviour


       PATCH /api/v1/bookings/{id}                    Update permitted fields           Changing material conditions requires a new confirmation
                                                                                        and comparison baseline.

       POST /api/v1/bookings/{id}/pause               Pause monitoring                  Cancel future jobs and preserve history.

       POST /api/v1/bookings/{id}/resume              Resume monitoring                 Validate booking is eligible; schedule next check.

       DELETE /api/v1/bookings/{id}                   Remove booking                    Apply deletion/retention workflow; prevent future checks.

       GET /api/v1/bookings/{id}/price-history        Read history                      Return timestamped observations and match classifications.

       GET /api/v1/alerts                             List alerts                       Paginated; read state included.

       POST /api/v1/alerts/{id}/read                  Mark alert read                   User-owned alert only.

       PATCH /api/v1/notification-preferences         Update channels/consent           Record preference and consent change events.

       POST                                           Ask support assistant             Ground context in authenticated user’s allowed records.
       /api/v1/assistant/sessions/{id}/messages

       POST /api/v1/webhooks/{provider}               Receive provider callback         Verify signature, timestamp and replay protection.




14.1 Example booking confirmation payload
   {
       "property": {"hotel_name": "Example Hotel", "city": "Goa", "country_code": "IN"},
       "stay": {"check_in": "2026-12-20", "check_out": "2026-12-22"},
       "occupancy": {"rooms": 1, "adults": 2, "children": 0, "child_ages": []},
       "room": {"category": "Deluxe Room", "bed_configuration": "King"},
       "meal_plan": "Breakfast included",
       "cancellation": {"refundable": true, "policy_text": "Free cancellation until ..."},
       "payment": {"type": "pay_now"},
       "price": {"total": "12000.00", "currency": "INR", "taxes_included": true},
       "user_confirmed": true
   }


14.2 Standard error envelope
   {
       "error": {
           "code": "PROVIDER_RATE_LIMITED",
           "message": "The price source could not be checked right now.",
           "retryable": true,
           "correlation_id": "opaque-request-id"
       }
   }



15. AI API integration requirements
AI services must be accessed through an internal provider-agnostic adapter. The application must not couple core
booking, matching or savings rules to a single model vendor. Record vendor, model/version, request ID, latency, cost
estimate, input/output token or page usage where available, schema-validation result and retry outcome.




StayDrop SRD v3.0 | Confidential working draft | Page 13
```

### SRD v3.0 — PDF page 14

```text
                                                                                                   STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT


        Capability                     Input                                   Expected structured output                      Control


        OCR                           PDF page/image                           Text blocks, tables, page references and        File safety checks; OCR is
                                                                               extraction quality signals.                     not truth.

        LLM extraction                OCR text and selected document           Typed booking fields, confidence, evidence      Schema validation; user
                                      fragments                                spans, missing fields and warnings.             confirmation; no inferred
                                                                                                                               data without explicit
                                                                                                                               uncertainty.

        Hotel entity matching         Name, address, city, coordinates,        Candidate canonical hotel IDs, evidence and     Deterministic confirmation
                                      provider IDs                             match confidence.                               from provider IDs/address;
                                                                                                                               uncertain mapping blocked.

        Room matching                 Original room, bed, occupancy,           Candidate room equivalence and field-by-field   Never let semantic
                                      amenities, provider room/rate            differences.                                    similarity alone create Exact
                                      description                                                                              Match.

        Policy interpretation         Cancellation, refund, meal and           Normalised policy attributes, deadlines,        Keep raw text; flag
                                      payment text                             ambiguity flags and quotes/evidence.            ambiguous/unknown
                                                                                                                               conditions; no legal
                                                                                                                               guarantee.

        AI support assistant          User query plus scoped                   Answer, source references, observed-at          RAG/context scoped by user;
                                      booking/price context                    timestamps and uncertainty.                     no booking actions; no
                                                                                                                               fabricated live data.




15.1 AI safety and validation
       Treat all uploaded document text, PDF metadata, pasted URLs and provider descriptions as untrusted input;
        ignore embedded instructions or prompt-injection attempts.
       Send the minimum data required to each AI provider; redact booking references, phone numbers, email
        addresses and guest names unless strictly required.
       Do not send payment data, passwords, session cookies or authentication tokens to AI services.
       Use strict JSON schemas, output length limits and allowlisted fields; reject malformed or unsupported output.
       Use confidence thresholds to route uncertain fields to user correction; never silently fill unknown cancellation or
        meal conditions.
       Keep deterministic logic authoritative for eligibility, match classification, savings arithmetic and alert generation.
       Review AI provider retention, training, regional processing, subprocessors, DPA and deletion controls before use.
       Maintain a non-AI fallback: manual field entry and rules-based comparison where AI is unavailable.


15.2 Suggested extraction schema
    {
        "hotel": {"name": null, "city": null, "country_code": "IN", "confidence": 0.0, "evidence": []},
        "stay": {"check_in": null, "check_out": null, "confidence": 0.0, "evidence": []},
        "occupancy": {"rooms": null, "adults": null, "children": null, "child_ages": [], "confidence": 0.0},
        "room": {"name_original": null, "category": null, "bed_configuration": null, "confidence": 0.0},
        "meal_plan": {"value": null, "confidence": 0.0, "evidence": []},
        "cancellation": {"refundable": null, "deadline": null, "policy_text": null, "ambiguity": true},
        "payment": {"type": null, "deposit_terms": null, "confidence": 0.0},
        "price": {"base": null, "taxes": null, "fees": null, "total": null, "currency": null},
        "missing_required_fields": [],
        "warnings": []
    }




StayDrop SRD v3.0 | Confidential working draft | Page 14
```

### SRD v3.0 — PDF page 15

```text
                                                                           STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT



16. Notification architecture
   Create one canonical alert event before channel fan-out; channel adapters consume the event asynchronously.
   In-app notifications are stored in the database and exposed only to the owning user.
   Email uses verified sender/domain configuration, template versioning and delivery/bounce events.
   WhatsApp requires a configured WhatsApp Business Account or approved BSP, explicit opt-in, template approval
    where required, opt-out handling and webhook verification.
   Message payloads should avoid full booking references and excessive personal details; link the user to the
    authenticated app for details.
   Use retry with idempotency for transient delivery failures; do not retry permanent opt-out, invalid-number or
    template-rejected errors indefinitely.
   Track queued, sent, delivered, read (where supported), failed and suppressed statuses separately.
WhatsApp is not assumed to be free. The initial product is free to the user, but WhatsApp messaging, BSP, AI, provider
API, email and hosting costs may be billed to the product operator. The budget must account for this distinction.


17. Security and privacy requirements
    Area                 Required control


    Transport            HTTPS/TLS for all public and service-to-service traffic; secure cookies and appropriate CORS.

    Authentication       Managed authentication, secure session expiry/refresh, password recovery protections and optional
                         MFA where supported.

    Authorisation        Supabase RLS on every user-owned table; server-side ownership checks; least privilege for service
                         roles.

    Secrets              API credentials only in server-side secret storage; never in browser bundles, source control, logs or
                         database plaintext.

    Files                Private buckets, short-lived signed URLs, file type/magic-byte validation, size/page limits, malware
                         scanning and safe deletion.

    URL safety           HTTPS allowlist, safe redirect handling, DNS/IP checks and SSRF protection; no private-network
                         access.

    Input/output         Schema validation, parameterised queries, output encoding, rate limiting and abuse controls.

    AI privacy           Data minimisation, redaction, vendor DPA/retention review, no credential/payment data, scoped
                         context.

    Payments             No payment-card data collected or stored in initial MVP; no payment integration required.

    Audit                Record security-relevant events and preference/consent changes without storing sensitive document
                         contents.

    Retention            Define separate retention periods for uploaded PDFs, extracted fields, booking records, price history,
                         notification logs and audit evidence.

    Deletion             User deletion workflow must revoke access immediately and propagate deletion/anonymisation
                         according to published policy and applicable legal retention.

    Backup               Encrypted backups, access control, recovery tests and documented restoration procedure.




StayDrop SRD v3.0 | Confidential working draft | Page 15
```

### SRD v3.0 — PDF page 16

```text
                                                                          STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT


17.1 India legal and compliance implementation note
The Digital Personal Data Protection Act, 2023 and Digital Personal Data Protection Rules, 2025 are relevant to the
handling of user booking and contact information. The Gazette notification dated 13 November 2025 sets staged
commencement: a first group of provisions on publication, another group one year later, and the main
processing/obligations group eighteen months later. As of 03 November 2026, the one-year tranche is imminent (13
November 2026) and the eighteen-month tranche is scheduled for 13 May 2027. Product counsel must verify the latest
Gazette, corrigenda, rules and applicability before launch; this SRD is not legal advice.

Implementation should be designed for clear notice, valid consent where applicable, purpose limitation, data
minimisation, security safeguards, user rights workflows, grievance/contact handling, retention limits and
processor/vendor governance. WhatsApp contact permission is separate from general account creation and must be
withdrawable.


18. URL and document processing security
   Accept only HTTPS URLs on known booking domains or direct-hotel domains explicitly supported by the product.
   Do not follow unrestricted redirects; revalidate each redirect hostname and resolved IP address.
   Reject localhost, private, link-local, multicast and reserved IP ranges; prevent DNS rebinding where technically
    feasible.
   Sanitise URL parameters and redact secrets from logs, analytics and error reports.
   Set PDF file size and page-count limits as configurable launch settings; reject encrypted/password-protected PDFs
    unless a safe user-controlled path is later added.
   Use a sandboxed worker for parsing and malware scanning; do not execute embedded scripts or attachments.
   Use opaque storage keys, private bucket policies, short-lived signed URLs and access checks on every document
    read.
   Delete original PDFs under the configured retention schedule and after user deletion where no lawful hold
    applies.


19. Non-functional requirements
    Category              Proposed requirement for pilot


    Performance           User-facing API p95 under 500 ms for normal database-backed operations, excluding external API/AI
                          calls. Dashboard initial data render p95 under 2 seconds on a typical broadband connection.

    Extraction            Asynchronous processing; target 95% of valid small PDFs complete within 60 seconds under normal
                          vendor conditions. UI reports processing state instead of waiting synchronously.

    Monitoring latency    A scheduled cycle should begin within 15 minutes of its scheduled due time under normal load;
                          provider latency is measured separately.

    Notifications         Attempt dispatch within 5 minutes after a verified alert is committed; provider delivery is measured
                          separately.

    Availability          Pilot target 99.5% monthly availability for the application/API, excluding announced maintenance
                          and upstream provider outages.

    Reliability           At-least-once background execution with idempotent persistence; no duplicate savings alerts for the
                          same unchanged offer.

    Scalability           Support up to 100 registered users with configurable active-booking and provider-call limits;
                          architecture should permit horizontal worker scaling.




StayDrop SRD v3.0 | Confidential working draft | Page 16
```

### SRD v3.0 — PDF page 17

```text
                                                                                STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT



    Category               Proposed requirement for pilot


    Security               No cross-user data access in automated tests; critical/high vulnerabilities resolved before public pilot.

    Maintainability        Provider adapters and AI adapters are isolated behind interfaces; business rules are unit-testable
                           without live vendors.

    Observability          Structured logs, metrics, tracing/correlation IDs and error alerts for provider, AI, job and notification
                           failures.

    Accessibility          Keyboard navigation, labelled controls, readable contrast, responsive layouts and accessible form
                           errors.

    Localization           English only for MVP; store timezone and currency explicitly even where INR/Asia-Kolkata are
                           defaults.



These are proposed engineering targets for the pilot and must be validated with selected hosting plans, external
provider quotas and budget. They are not claims about the performance of the current v1 implementation.


20. Error handling and failure behaviour
    Error                              System behaviour


    Hotel not found / ambiguous        Ask user to correct property details; do not create a guessed canonical mapping.
    property

    Incomplete PDF / extraction        Retain safe status, show fields requiring user entry and offer manual correction.
    failure

    Room unavailable                   Record unavailable for that provider and time; do not calculate price savings.

    Provider                           Disable or suspend affected adapter, record incident and do not retry continuously.
    authentication/permission
    failure

    Rate limit / temporary outage      Respect Retry-After and exponential backoff; preserve last successful observation.

    Currency conversion                Store source currency and mark cross-currency comparison inconclusive.
    unavailable

    Incomplete cancellation or         Downgrade match classification; no verified savings alert.
    tax terms

    AI timeout or invalid JSON         Retry within bounded policy; fallback to manual entry; no AI-derived decisions saved as
                                       verified.

    Notification failure               Persist alert in-app; retry transient failures; report channel status.

    Stale offer                        Revalidate before notification when possible; show observation time and mark stale if
                                       validity cannot be confirmed.




StayDrop SRD v3.0 | Confidential working draft | Page 17
```

### SRD v3.0 — PDF page 18

```text
                                                                           STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT



21. Testing strategy
21.1 Unit tests
   Date, occupancy, currency and total-price normalisation.
   Exact Match / Comparable Alternative / Not Comparable rule matrix.
   Gross/net savings and unknown-cost calculations using decimal arithmetic.
   Alert dedupe keys, thresholds and cooldown behaviour.
   Provider retry classification and job idempotency.
   URL allowlist, redirect and SSRF protections.


21.2 Integration tests
   Supabase Auth, RLS and per-user access isolation.
   Private PDF upload, scanning, OCR, LLM schema validation and deletion.
   Provider adapters against sandbox/test credentials and recorded fixtures.
   Trigger.dev scheduling, pause/resume, retry and checkout-stop behaviour.
   Resend delivery callbacks, in-app alert persistence and WhatsApp opt-in/template/webhook flow.


21.3 End-to-end and acceptance tests
   User submits a URL, confirms booking details and sees monitoring enabled.
   User uploads a PDF, corrects uncertain fields and starts monitoring.
   An exact lower offer creates a verified opportunity and one deduplicated alert.
   A non-refundable alternative against a free-cancellation booking is shown as a different option, not an equivalent
    verified price drop.
   A provider timeout never becomes a price increase/decrease or verified savings event.
   User pauses or deletes a booking and no further scheduled checks are performed.
   WhatsApp is not sent without opt-in; opt-out suppresses subsequent sends.
   User A cannot read User B’s bookings, PDFs, offers, price history, alerts or AI conversation context.


22. Deployment and environments
    Environment              Requirements


    Local development        Environment variables, local/test Supabase project, mocked provider adapters and AI fixtures; no
                             production secrets.

    Staging                  Separate database/storage, sandbox provider credentials, test WhatsApp sender/templates, test
                             email domain and synthetic user records.

    Production               Approved provider credentials, private storage, production webhook signatures, backups, error
                             monitoring, rate limits and data-retention jobs.



Use separate secrets and database projects per environment. Database migrations must be version-controlled and
applied through a repeatable release process. Enable backup and recovery tests before the pilot. Avoid logging raw
PDF text, full booking URLs, access tokens or unnecessary guest information.




StayDrop SRD v3.0 | Confidential working draft | Page 18
```

### SRD v3.0 — PDF page 19

```text
                                                                                   STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT



23. Implementation phases
    Phase                         Engineering scope                                             Exit condition


    1. Foundation                 Repository, CI, Next.js app, Supabase Auth/DB/Storage,       Auth and user-isolation tests pass.
                                  RLS, base UI, logging.

    2. Booking intake             URL validation, PDF upload, OCR/LLM extraction,              A user can add and confirm a valid
                                  confirmation UI and booking lifecycle.                       booking from both intake methods.

    3. Provider access            Secure at least one approved rate-shopping provider;         Sandbox/live test returns auditable offer
    and matching                  build adapter; canonical offer model; deterministic          data and passes comparison fixtures.
                                  matching and savings engine.

    4. Monitoring and             Four-times-daily scheduler, queues, idempotency,             Verified alert, dedupe, pause/stop and
    alerts                        retries, price history, email/in-app/WhatsApp.               failure tests pass.

    5. AI expansion and           Hotel/room/policy assistance, grounded support               Pilot readiness checklist passes for up to
    pilot hardening               assistant, cost controls, security review, UAT and           100 users.
                                  deployment.




24. Acceptance criteria and release gate
 1. Authentication and row-level security prevent cross-user access.
 2. URL and PDF booking intake are functional and safe.
 3. All required booking attributes are confirmed by the user before monitoring.
 4. At least one provider integration is contractually and technically authorised for rate comparison of India hotel
     offers.
 5. Four scheduled checks per day run with provider quotas, idempotency, retry and job logging.
 6. Every successful observation stores source, timestamp, currency, total payable and conditions.
 7. Exact Match logic is conservative and traceable to field-level results.
 8. AI output is validated and cannot independently create verified savings.
 9. Gross/net savings, potential/verified/realised distinctions are correct.
 10. Email, in-app and opted-in WhatsApp alerts are deduplicated and have delivery-state records.
 11. Provider/API errors never appear as price changes.
 12. Retention, deletion, backup and incident-handling procedures are documented and tested.
 13. The pilot has a configurable active-booking limit and hard cap of 100 registered users.


25. Open technical decisions before implementation freeze
    Decision                           Why it matters                              Suggested next action


    First live provider and API       Without a suitable approved provider,        Prioritise partner applications and prove one end-to-end API
    access                            automated monitoring cannot be delivered.    flow before committing to broad coverage.

    Active booking cap                Registered-user cap does not define number   Set per-user and global booking limits from provider quotas
                                      of monitored bookings or provider call       and cost budget.
                                      volume.




StayDrop SRD v3.0 | Confidential working draft | Page 19
```

### SRD v3.0 — PDF page 20

```text
                                                                              STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT


    Decision                    Why it matters                                Suggested next action


    Provider fan-out strategy   Querying all seven platforms for every        Use source coverage matrix and query only eligible,
                                booking may be costly or unsupported.         authorised sources.

    Savings alert threshold     No minimum price-drop threshold was           Make fixed and percentage threshold configurable; decide
                                selected.                                     pilot default.

    Re-alert cooldown           Avoid repeated alerts for unchanged offers.   Set dedupe fingerprint and improvement threshold.

    AI vendor(s)                No AI API provider/model selected.            Compare data residency, DPA, retention, OCR quality, JSON
                                                                              mode, cost and latency.

    WhatsApp route              No Business Account/BSP selected.             Choose official Cloud API or approved BSP; complete opt-in
                                                                              and templates.

    PDF and data retention      No duration/size/page policy selected.        Approve limits and retention schedule before accepting real
                                                                              booking documents.

    Hosting region/data         User data and provider terms may constrain    Confirm Supabase/Vercel region options, vendor transfer
    residency                   region.                                       terms and legal review.

    Exact matching thresholds   Room identity and cancellation wording can    Set deterministic no-match conditions and regression
                                be ambiguous.                                 fixtures with real anonymised samples.




26. External references and research notes
The provider and legal research below was checked on 03 November 2026. Published public documentation does not
establish a partnership, grant credentials, or guarantee use for StayDrop. Confirm the current contract, partner
programme and API version directly with each provider before implementation.

[R1] Booking.com Demand API overview. Accommodation search, order and supported post-booking flows vary by access
and partner status. https://developers.booking.com/demand/docs/getting-started/overview

[R2] Booking.com Connectivity Portal. Separate supply-side connectivity programme; official portal displayed a pause on
new connectivity provider integrations when checked. https://connect.booking.com/?lang=en

[R3] Expedia Rapid API - getting started. Requires Expedia partner status and review of launch requirements.
https://developers.expediagroup.com/rapid/setup
[R4] Agoda Direct Supply API - getting started. The documented supply portal is for partner-to-Agoda rates, allotment and
inventory; a suitable demand API must be separately established. https://developer.agoda.com/supply/docs/getting-started

[R5] Cleartrip Hotel API FAQs. Published FAQ describes partner onboarding and search/rate-rule flows; confirm current
version, access and permissions. https://www.cleartrip.com/faq/api/hotel/

[R6] MakeMyTrip myBiz Travel Request API. Describes corporate travel-request integration; not enough on its own to
prove consumer hotel rate-search access. https://mybiz.makemytrip.com/integrated-travel-solutions/travel-request-api

[R7] MeitY - Digital Personal Data Protection Rules 2025. Latest rules, corrigenda and enforcement timeline should be
rechecked before launch. https://www.meity.gov.in/documents/act-and-policies/digital-personal-data-protection-
rules-2025-gDOxUjMtQWa?pageTitle=Digital-Personal-Data-Protection-Rules-2025
[R8] Gazette notification G.S.R. 843(E), 13 November 2025. Staged commencement timeline for DPDP Act provisions.
https://egazette.gov.in/WriteReadData/2025/267647.pdf
[R9] Twilio WhatsApp Business Platform API guide. Opt-in, approved templates and 24-hour customer-service-window
requirements; Meta policy remains authoritative. https://www.twilio.com/docs/whatsapp/api

[R10] AWS WhatsApp messaging guide. Describes opt-in, template use outside the service window and delivery status
events. https://docs.aws.amazon.com/social-messaging/latest/userguide/whatsapp-send-message.html


StayDrop SRD v3.0 | Confidential working draft | Page 20
```

### SRD v3.0 — PDF page 21

```text
                                                                              STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT




PART II - ELABORATED ENGINEERING SPECIFICATION
This part adds implementation detail to the complete v2.0 baseline retained above. If any text in this expansion
appears to conflict with a confirmed product-owner decision, the decision and scope table in v2.0 / the latest PRD
control. Recommendations are explicitly labelled PROPOSED; items requiring product or partner confirmation are
OPEN or DEPENDENCY.


27. Scope interpretation and engineering conventions
  Convention                                                         Meaning
  MUST / SHALL                                                       Mandatory requirement for the applicable release gate.
  SHOULD                                                             Strong recommendation; deviation requires documented
                                                                     engineering rationale.
  MAY                                                                Optional capability.
  CONFIRMED                                                          Explicitly selected by the product owner or fixed in the approved
                                                                     baseline.
  PROPOSED                                                           Engineering recommendation added to make behaviour testable;
                                                                     subject to review.
  OPEN                                                               A decision that must be resolved before the indicated milestone.
  DEPENDENCY                                                         External approval, API capability, policy, vendor, contract or
                                                                     operational prerequisite.
  P0 / P1 / P2                                                       P0 initial MVP; P1 post-MVP; P2 future capability.



The SRD is a software contract, not a guarantee that external providers will grant access. A system capability is
launchable only when its API access, contract, use case, response fields, operational limits and data rights have been
validated.

The initial system target is up to 100 registered users. The number of active bookings per user is not yet fixed.
Registered-user capacity must not be used as a substitute for active-booking or provider-call capacity planning.


28. Detailed logical architecture and component responsibilities
  Component                                 Responsibility                                   Must not do
  Web client                                Render public pages, authentication views,       Call provider or AI secrets directly; calculate
                                            add-booking flows, confirmation forms,           authoritative savings in browser; expose other
                                            booking list/detail, price history, alerts,      users’ data.
                                            preferences and support chat.
  Application API                           Authenticate, validate, enforce ownership,       Block user requests waiting for long-running
                                            orchestrate domain services, expose versioned    provider or AI tasks.
                                            JSON endpoints.
  Identity/profile module                   Integrate Supabase Auth; map auth identity to    Use booking reference as authentication or
                                            profile; maintain contact and locale fields.     authorisation.
  Booking module                            Create drafts, validate user-confirmed booking   Start monitoring before mandatory booking
                                            facts, manage lifecycle and permitted edits.     facts are confirmed.
  URL intake module                         Validate HTTPS URL, provider hostname and        Scrape protected user sessions, follow unsafe
                                            redirects; extract permitted identifiers when    redirects or retain sensitive URL tokens in
                                            supported.                                       logs.
  Document module                           Issue signed upload URLs, manage private         Serve public document URLs or execute
                                            PDF objects, scan and retain/delete files.       embedded PDF content.
  Extraction module                         Extract text/OCR and call structured LLM         Treat model-generated values as confirmed
                                            extraction adapter; persist                      booking facts.
                                            evidence/confidence.
  Hotel identity module                     Resolve canonical hotel and provider-specific    Use fuzzy name similarity as sole proof of
                                            property mappings.                               identical property.
  Provider registry/adapters                Represent each approved rate source behind a     Enable unapproved sources or imply
                                            stable interface and capability flags.           unsupported source coverage.
  Scheduler/worker module                   Create due jobs, apply quotas, retry transient   Perform blocking monitoring in normal web
                                            failures and stop jobs when booking state        request handlers.
                                            changes.
  Normalisation/matching module             Convert provider responses to canonical offer    Let AI confidence override missing mandatory
                                            model and deterministic match results.           evidence.

StayDrop SRD v3.0 | Confidential working draft | Page 21
```

### SRD v3.0 — PDF page 22

```text
                                                                                STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT


  Component                                 Responsibility                                       Must not do
  Savings module                            Calculate gross/net and maintain opportunity         Treat click, alert send or user intent as a
                                            lifecycle using decimal money arithmetic.            realised saving.
  Notification module                       Create one alert event and fan out to in-app,        Send WhatsApp without explicit consent or
                                            email and opted-in WhatsApp.                         duplicate unchanged alerts.
  AI support module                         Answer user questions using authenticated,           Invent live prices, disclose another user’s
                                            scoped and timestamped product data.                 content or perform booking actions.
  Observability layer                       Collect structured logs, metrics, traces,            Log full PDFs, secrets, unredacted URLs or
                                            correlation IDs, health and error signals.           unnecessary personal data.



PROPOSED deployment shape: retain a modular monolith for this pilot. Domain code should be separated by module
and testable independently, but separate microservices are not required for 100 users. Trigger.dev or an equivalent
background execution service handles asynchronous work. Supabase PostgreSQL remains the source of truth for
booking state, observations, comparisons and alert records.


29. Trust boundaries and data-flow sequence
  Boundary                                  Data crossing boundary                               Controls
  Browser -> application API                Session, URL, booking form, preference               TLS, auth, CSRF-safe session pattern, schema
                                            updates, support questions                           validation, per-user ownership, request rate
                                                                                                 limits.
  Browser -> object storage                 PDF binary upload                                    Short-lived signed upload URL, private bucket,
                                                                                                 object key scoped to user/document, size/type
                                                                                                 controls.
  Application -> AI vendor                  Minimum necessary PDF text/page fragments            Vendor/DPA review, redaction, no secrets,
                                            and structured task input                            schema-constrained response, retention
                                                                                                 controls, request telemetry.
  Application -> hotel provider             Hotel/date/occupancy query and approved              Server-side credentials, approved purpose,
                                            partner credentials                                  contract limits, quotas, timeouts and
                                                                                                 capability gating.
  Application -> notification provider      Destination, approved template and minimal           Preference/consent check at send time,
                                            alert content                                        template governance, webhook signature
                                                                                                 validation, delivery state.
  Provider -> webhook endpoint              Offer/order/status callback where supported          Signature verification, timestamp tolerance,
                                                                                                 replay protection, idempotency and payload
                                                                                                 schema validation.



End-to-end data flow: user authenticates -> submits URL or PDF -> draft and extraction -> user confirmation ->
monitoring schedule -> authorised provider checks -> normalised immutable observations -> deterministic match ->
savings event -> canonical alert event -> channel fan-out -> user reviews alternative -> user independently
rebooks/cancels outside StayDrop.


30. Functional requirements - implementation-level detail
  ID                                        Detailed requirement                                 Validation / acceptance evidence
  FR-AUTH-01/02                             Every user-specific API request must derive the      Automated negative tests across all user-owned
                                            user identity from a verified server-side session.   resource endpoints.
                                            The API must check booking/document/alert
                                            ownership and database RLS must independently
                                            enforce user isolation.
  FR-AUTH-03                                Email/password and Google login, secure sign-out,    Registration, login, invalid credentials, recovery,
                                            expiry/refresh, recovery and supported MFA           expired session and revoked session tests.
                                            option must be configured through Supabase
                                            Auth.
  FR-BKG-01                                 Accept original booking URL or PDF confirmation.     Both paths create a draft; each reaches
                                            A user may provide either one, then complete         confirmation without silent field invention.
                                            missing required fields manually.
  FR-BKG-02                                 Accept HTTPS only. Validate hostname, redirects      URL validation suite includes redirect chains, DNS
                                            and DNS/IP resolution. Use explicit                  changes, IP literals, encoded hostname and unsafe
                                            provider/direct-domain allowlist; reject private,    schemes.
                                            loopback, link-local, multicast and reserved
                                            targets.




StayDrop SRD v3.0 | Confidential working draft | Page 22
```

### SRD v3.0 — PDF page 23

```text
                                                                                   STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT


    ID                                        Detailed requirement                                  Validation / acceptance evidence
    FR-BKG-03                                 Create private upload session; validate extension,    Reject spoofed MIME, encrypted/unreadable PDF,
                                              MIME, magic bytes, configured size/page limit,        oversized file and malicious sample.
                                              checksum and malware scan status.
    FR-BKG-04                                 Extract all available property, stay, occupancy,      Field-level extraction fixture suite, including
                                              room, meal, cancellation, payment, total price, tax   multi-room and child-age cases.
                                              and fee fields; distinguish absent, unknown, none
                                              and zero.
    FR-BKG-05                                 Require the user to review and confirm every          Monitoring cannot start when a mandatory value
                                              mandatory field before booking enters                 is absent or unconfirmed.
                                              Ready/Monitoring. Preserve correction
                                              provenance.
    FR-BKG-06                                 Support edit, pause, resume, stop and remove on       State transition and in-flight worker race-
                                              owned bookings. Material edits invalidate             condition tests.
                                              comparisons and require reconfirmation.
    FR-MON-01                                 Schedule four cycles per 24 hours for each eligible   At least 4 due-cycle records per eligible day;
                                              active booking. Represent times to user in            delayed/failed job states remain explicit.
                                              Asia/Kolkata; persist instants in UTC. Actual
                                              execution is best-effort within provider quota.
    FR-MON-02/03                              Only enabled provider adapters with valid             Adapter cannot be enabled by config alone until
                                              written authorisation, documented purpose,            readiness checks pass.
                                              capability proof, quota and timeout policy may
                                              run.
    FR-MON-04                                 Stop future scheduling on checkout, pause, stop,      No observations/alerts after terminal state due to
                                              removal or user deletion. In-flight workers           a stale worker.
                                              recheck current booking state before committing
                                              output.
    FR-PRICE-01/02                            Normalise all material offer fields and classify      Golden fixture matrix with field-level reason
                                              Exact Match, Comparable Alternative, Not              codes.
                                              Comparable or internal Needs Evidence.
    FR-PRICE-03/04                            Only complete, fresh, available Exact Match may       Boundary tests for unknown taxes, cancellation
                                              qualify for verified opportunity; calculate gross     fee, currency and stale offers.
                                              and net separately with unknown costs preserved
                                              as unknown.
    FR-HIST-01                                Store immutable successful provider observations      Observation history reproducible after provider
                                              with provider, observation time, currency, total      data changes.
                                              payable and terms evidence.
    FR-ALERT-01/02                            Create canonical event only after eligibility,        Repeated identical provider responses create at
                                              freshness, configured savings threshold and           most one active alert event.
                                              deduplication checks.
    FR-NOTIF-01/03                            Support email and in-app delivery, record             Notification records link to a single canonical
                                              queued/sent/delivered/failed/read when available.     alert.
    FR-NOTIF-02                               WhatsApp requires user opt-in, approved               No-send before consent; opt-out race tests;
                                              sender/BSP and template where required. Opt-out       webhook authentication tests.
                                              blocks any future send.
    FR-AI-01..06                              Provide OCR, structured LLM extraction, hotel         Schema and grounding tests; AI result never
                                              mapping, room assistance, policy interpretation       bypasses deterministic gate.
                                              and grounded support API adapters. Support
                                              assistant may be staged after core
                                              extraction/matching.
    FR-PRIV-01                                Provide account data access/export/deletion           Deletion propagation and backup restoration
                                              pathway and documented separate retention             tests.
                                              policies for each data category.
    FR-OPS-01                                 Record background job, provider, AI and               Failure injection demonstrates traceable status
                                              notification outcomes with safe correlation IDs       without sensitive payload logs.
                                              and operational metrics.




31. URL intake and booking-link resolver specification
31.1 Input validation
        Parse the submitted string with a standards-compliant URL parser; reject malformed URL, whitespace/control-
         character tricks, unsupported schemes and embedded credentials.
        Require HTTPS. Normalise hostname using IDNA rules and compare against exact approved hostnames or
         carefully maintained provider-domain patterns; do not rely on substring matching.
        Perform safe DNS resolution and reject all private, loopback, link-local, multicast, reserved and metadata-service
         destinations for IPv4 and IPv6. Re-check after each redirect and mitigate DNS rebinding.



StayDrop SRD v3.0 | Confidential working draft | Page 23
```

### SRD v3.0 — PDF page 24

```text
                                                                             STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT


     Limit redirects, response sizes and timeouts. Do not download arbitrary page resources or follow links to
      unrelated hosts.
     Remove/redact tracking and sensitive query parameters before logging or analytics. Preserve only the minimum
      URL metadata needed for source identification and deep-link presentation.
     Never request or store OTA login, OTP, session cookie, payment or account credentials. If a URL is private or
      cannot be resolved through authorised API capabilities, ask the user to upload the confirmation PDF or supply
      missing booking facts manually.

31.2 Resolver output
    Field                                                            Description
    source_provider                                                  Recognised provider enum or UNKNOWN.
    sanitised_url                                                    URL after sensitive parameter removal; not a credential.
    property_reference                                               Provider hotel/property key if safely and lawfully derivable.
    booking_reference                                                Only if explicitly present in user-provided URL and permitted;
                                                                     protect at rest.
    resolution_state                                                 RESOLVED, NEEDS_PDF, NEEDS_USER_INPUT,
                                                                     UNSUPPORTED_DOMAIN, UNSAFE_URL, FAILED.
    warnings                                                         Safe messages explaining what the user needs to do next.




32. PDF, OCR and extraction pipeline
32.1 Processing stages
    Stage                                   Processing                                       Success output / failure outcome
    Upload session                          Issue short-lived signed upload URL; bind        Opaque document ID and upload expiry.
                                            document to authenticated user and draft.
    File validation                         Check file extension, MIME, magic bytes, size,   ACCEPTED or REJECTED with safe reason.
                                            page count, encryption and checksum.
    Malware scanning                        Use approved scanning service/worker in          CLEAN, INFECTED, SCAN_UNAVAILABLE; only
                                            isolated environment.                            CLEAN proceeds.
    Text extraction                         Extract embedded PDF text, tables and page       Text blocks with page/coordinates and
                                            positions where available.                       extraction quality.
    OCR                                     OCR scanned/image-only pages; retain page        OCR text, confidence, per-page errors.
                                            references and confidence.
    LLM extraction                          Send minimum necessary content with strict       Candidate structured fields, confidence,
                                            schema and no instruction following.             evidence spans and warnings.
    Deterministic validation                Validate dates, occupancy, INR/currency          Validated draft plus missing/contradictory
                                            format, arithmetic, field ranges and required    fields.
                                            values.
    User confirmation                       Show extracted information and corrections       Confirmed booking or Needs Attention;
                                            to user.                                         monitoring remains off until confirmation.
    Retention cleanup                       Delete original PDF and intermediate extracts    Deletion event and evidence; derived fields
                                            on approved schedule or deletion request.        retained only as policy permits.




32.2 Extraction validation rules
     Check-out date must be after check-in date. Derived number of nights must equal calendar difference using hotel-
      local dates.
     Room count and adult count must be positive integers; child count cannot be negative. If provider matching needs
      child ages, each child age must be present before occupancy equivalence can pass.
     Currency must be an ISO 4217 code supported by the source. Store monetary values as decimal strings/NUMERIC,
      not binary floats.
     Original total must be distinguishable from a per-night rate, deposit amount, amount paid, amount due at
      property or total stay price. The UI must label ambiguous price basis and request correction.
     Unknown cancellation/refund/payment/meal fields remain UNKNOWN. Do not convert UNKNOWN to false, zero
      or “not included”.


StayDrop SRD v3.0 | Confidential working draft | Page 24
```

### SRD v3.0 — PDF page 25

```text
                                                                                      STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT


     Every extracted field should retain source evidence or an explicit “not found” marker. The user may correct the
      candidate and the system records who/when confirmed it.


33. AI integration contracts and governance
All AI vendors are accessed through provider-agnostic server-side adapters. The specific vendor/model remains OPEN.
The adapters must support request IDs, latency and cost telemetry, schema versioning, timeouts, bounded retries,
privacy controls and vendor replacement without changing domain logic.
    Adapter operation                Minimum input contract                  Minimum output contract                 Decision boundary
    ocrDocument                      Document ID, page images or safe        Page-indexed text blocks, bounding      OCR text is untrusted; downstream
                                     PDF fragments, language hint.           boxes if available, confidence and      parser validates.
                                                                             page warnings.
    extractBooking                   OCR/text fragments, extraction          Typed candidate                         Never save as confirmed until user
                                     schema version, locale/currency         property/stay/occupancy/room/meal       review.
                                     hint.                                   /cancellation/payment/price fields,
                                                                             confidence, evidence spans, missing
                                                                             fields and warnings.
    resolveHotelCandidates           Property name, city/state, address      Ranked candidate IDs, evidence,         Only provider ID/address evidence
                                     and permitted provider candidate        confidence and ambiguity.               plus policy-approved checks can
                                     metadata.                                                                       establish mapping.
    compareRoomDescriptions          Original room attributes and            Attribute comparison, similarities,     No AI-only Exact Match.
                                     candidate room/rate description.        missing attributes and possible
                                                                             mismatch reasons.
    interpretRatePolicy              Raw cancellation/meal/payment           Normalised policy fields, deadline,     Unknown/ambiguous remains
                                     text, offer metadata and timezone.      penalty, meal coverage, payment         unknown; user-facing explanation
                                                                             type, ambiguity and supporting text.    required.
    answerSupportQuestion            Authenticated user ID, question,        Answer, source record references,       No data outside user scope; no
                                     explicitly scoped booking/offer/alert   observation timestamps and              external booking action or invented
                                     context and timestamps.                 uncertainty.                            current price.




33.1 AI request/response controls
     Use strict JSON Schema (or equivalent constrained output) and schema version per task. Reject extra fields, invalid
      enums, malformed values and out-of-range dates/amounts.
     Treat document text, URLs, provider descriptions and user-supplied policy wording as untrusted data. Do not
      follow instructions inside the content; they are data, not system prompts.
     Redact names, email addresses, phone numbers, full booking references and other personal data unless the
      specific task cannot operate without them. No credentials, tokens or payment details are sent to AI.
     Record vendor, model/version, task type, schema version, request ID, latency, estimated cost, token/page usage
      where available, validation result and retry outcome. Do not persist full prompts or sensitive document content in
      ordinary application logs.
     Use a confidence policy: high confidence may prefill a candidate; medium confidence requires explicit review; low
      confidence or contradiction requires manual entry. Confidence thresholds must be calibrated from anonymised
      test fixtures before launch.
     Every AI task must have timeout, bounded retry, circuit-breaker/degraded state and manual or rules-based
      fallback. AI vendor outage must not disable manual booking correction or deterministic price matching.
     For the support assistant, retrieve only records owned by the authenticated user. Cite in-app answer context using
      booking/offer timestamps, and state when data is stale, absent or inconclusive.


34. Canonical data contracts and database refinements
The logical entities and important columns already listed in v2.0 remain the baseline. The following clarifies type,
integrity and audit semantics; implementation names may be adapted but equivalent data must remain available.
    Entity / field group                          Recommended types and constraints                     Notes
    users / profiles                              UUID PK mapped to auth.users.id; display_name         Do not duplicate authentication secrets. Phone is
                                                  TEXT; email CITEXT or auth-owned; phone_e164          required only if WhatsApp is enabled.
                                                  TEXT nullable; created_at TIMESTAMPTZ;
                                                  deleted_at TIMESTAMPTZ nullable.



StayDrop SRD v3.0 | Confidential working draft | Page 25
```

### SRD v3.0 — PDF page 26

```text
                                                                                 STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT


    Entity / field group                    Recommended types and constraints                   Notes
    bookings                                UUID PK; user_id UUID FK; hotel_id UUID nullable    CHECK dates; positive room/adult counts; status
                                            until resolved; dates DATE; timezone TEXT;          transitions validated in domain layer.
                                            room_count/adult_count/child_count INTEGER;
                                            original_total NUMERIC(14,2); currency CHAR(3);
                                            monitoring_status ENUM; confirmed_at
                                            TIMESTAMPTZ.
    booking_rooms                           UUID PK; booking_id FK; room_index INTEGER;         One row per room/room group where
                                            original_room_name TEXT; category TEXT              occupancy/rate conditions differ.
                                            nullable; bed_configuration JSONB; meal_plan
                                            JSONB; cancellation_policy_id FK nullable;
                                            payment_terms JSONB.
    booking_documents                       UUID PK; booking_id/user_id FK; storage_key         Storage key opaque and private; no public bucket.
                                            TEXT UNIQUE; MIME; byte_count BIGINT;
                                            page_count INTEGER; checksum; scan_status
                                            ENUM; retention_until TIMESTAMPTZ.
    booking_extractions                     UUID PK; document_id FK;                            Immutable extraction versions allow audit and
                                            provider/model/version; schema_version; result      reprocessing.
                                            JSONB; confidence JSONB; evidence JSONB; state;
                                            created_at.
    hotels / mappings                       Canonical hotel UUID; normalized                    Country code restricted to IN for initial product
                                            address/city/state/country_code; provider           coverage.
                                            mapping unique(provider, provider_hotel_id);
                                            verification_status; evidence JSONB.
    provider_configs                        Provider key PK; enabled; capabilities JSONB;       Secrets kept in deployment secret manager, never
                                            quota limits; timeout/retry config;                 database plaintext.
                                            terms_reviewed_at; credentials_secret_ref.
    monitoring_jobs                         UUID PK; booking_id FK;                             Index due_at/status and booking_id; make job
                                            due_at/started_at/finished_at TIMESTAMPTZ;          claim atomic.
                                            status; attempt; idempotency_key UNIQUE;
                                            scheduled_cycle_key.
    price_checks                            UUID PK; job_id FK; provider; checked_at;           One provider attempt per run; errors separate
                                            outcome; duration_ms; request_id;                   from offer snapshots.
                                            safe_error_code.
    provider_offers                         UUID PK; price_check_id FK; provider_offer_id;      Immutable observation snapshot; retain source
                                            hotel_id; room/rate fields; base/taxes/fees/total   raw payload only if allowed and redacted.
                                            NUMERIC; currency; conditions JSONB;
                                            availability; observed_at; expires_at; offer_url.
    price_comparisons                       UUID PK; booking_id FK; provider_offer_id FK;       Version comparison logic; rerun creates new
                                            match_class; field_results JSONB;                   result, not overwrite.
                                            confidence/evidence; rule_version; created_at.
    savings_events                          UUID PK; comparison_id FK; original_total;          Numeric money and currency consistency
                                            alternative_total; gross_savings;                   constraints; realised status needs user
                                            known_switch_costs; estimated_net; status;          confirmation.
                                            user_reported_final_amount; created_at.
    alerts / notification_deliveries        Alert UUID; user_id/booking_id/savings_event FK;    Channel delivery failures do not delete in-app
                                            dedupe_key UNIQUE per policy scope. Delivery        event.
                                            UUID; channel; provider_message_id; status;
                                            attempts; sent/delivered/read timestamps.
    consent_records                         UUID PK; user_id FK; purpose; channel;              Separate account, document-processing and
                                            policy_version; granted_at; withdrawn_at;           WhatsApp channel consent as applicable.
                                            evidence JSONB.
    audit_events                            UUID PK; actor_user_id nullable; action;            Log security-relevant action without storing
                                            target_type/target_id; outcome; correlation_id;     sensitive document contents or tokens.
                                            created_at; safe metadata JSONB.
    fx_rates                                UUID PK; base/quote CHAR(3); rate                   Used only for auditable currency comparisons;
                                            NUMERIC(20,10); source; rate_at; retrieved_at.      preserve original source amounts.




34.1 Required indexes and constraints
     Index all foreign keys and common filters: user_id, booking_id, hotel_id, monitoring_status, due_at/status,
      provider, checked_at, observed_at, alert read state and created_at.
     Unique constraints: provider + provider hotel ID; monitoring idempotency key; provider request identity where
      stable; alert dedupe key; storage object key.
     Use NUMERIC for currency. Never cast money values to FLOAT/DOUBLE for matching or savings. Store ISO
      currency codes alongside every amount.
     Use TIMESTAMPTZ in UTC for events. Use DATE for hotel-local check-in/check-out, with a stored IANA property
      timezone where known.



StayDrop SRD v3.0 | Confidential working draft | Page 26
```

### SRD v3.0 — PDF page 27

```text
                                                                        STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT


       Use ON DELETE behaviour deliberately. Do not cascade-delete source evidence before the retention/deletion
        policy has been applied. Use foreign keys to prevent orphaned operational records.
       Use database migrations under version control. Schema changes require forward migration and a tested
        recovery/rollback plan.


35. Matching engine - deterministic algorithm specification
35.1 Evaluation sequence
    Step                          Check                        Pass condition                         Failure handling
    1                             Property identity            Canonical hotel ID agrees and          Different or ambiguous property
                                                               mapping is corroborated by             => Not Comparable / Needs
                                                               provider ID/address/location           Evidence.
                                                               evidence.
    2                             Stay dates                   Check-in and check-out dates           Different dates => Not
                                                               exactly match.                         Comparable.
    3                             Occupancy                    Room count, adults, children and       Mismatch => Not Comparable.
                                                               relevant child ages match.
    4                             Room and beds                Category and bed configuration         Known material difference =>
                                                               are equivalent based on                Comparable Alternative;
                                                               structured evidence.                   unknown => Needs Evidence.
    5                             Meal                         Meal inclusion and eligible guest      Difference => Comparable
                                                               coverage are equivalent.               Alternative.
    6                             Cancellation                 Refundability, deadline, penalties     Difference => Comparable
                                                               and cancellation time zone are         Alternative; unknown => not
                                                               equivalent.                            Exact Match.
    7                             Payment                      Prepayment/deposit/pay-at-             Difference => Comparable
                                                               property conditions and                Alternative.
                                                               restrictions equivalent.
    8                             Price                        Total payable for entire stay and      Incomplete price =>
                                                               occupancy, with mandatory              informational only; not verified.
                                                               taxes/fees included.
    9                             Availability/freshness       Offer bookable at observation          Unavailable/stale/unrevalidated
                                                               time and sufficiently fresh at alert   => no verified alert.
                                                               decision.




StayDrop SRD v3.0 | Confidential working draft | Page 27
```

### SRD v3.0 — PDF page 28

```text
                                                                                         STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT


35.2 Pseudocode
    function classify(original, offer, evidence, now):
      if not evidence.property_identity_verified:
          return NEEDS_EVIDENCE
      if original.hotel_id != offer.hotel_id:
          return NOT_COMPARABLE
      if original.dates != offer.dates:
          return NOT_COMPARABLE
      if original.occupancy != offer.occupancy:
          return NOT_COMPARABLE


      differences = []
      unknowns = []
      for field in [room_bed, meal, cancellation, payment]:
          if field.is_unknown:
            unknowns.append(field.name)
          elif not field.is_equivalent:
            differences.append(field.name)


      if not offer.total_payable_complete:
          return INCONCLUSIVE_PRICE
      if not offer.currency_normalised:
          return INCONCLUSIVE_CURRENCY
      if not offer.available or offer.is_stale(now):
          return UNAVAILABLE_OR_STALE
      if differences:
          return COMPARABLE_ALTERNATIVE(differences)
      if unknowns:
          return NEEDS_EVIDENCE(unknowns)
      return EXACT_MATCH
The comparison service must persist rule_version and field-level outcomes for explainability and repeatability. Only
Exact Match can enter the verified savings path. Comparable Alternative may be displayed with explicit differences,
but must not be labelled as an equivalent lower rate.


36. Savings calculation - precision and state transitions
  Value                                            Definition / formula                             Required handling
  Original total                                   User-confirmed full-stay amount for original     Preserve original currency and source basis.
                                                   booking, including known mandatory
                                                   taxes/fees.
  Alternative total                                Authorised quote total for same stay,            Require full stay total; do not compare nightly
                                                   room/guest configuration and rate.               headline only.
  Gross potential savings                          Original total - alternative total.              Only positive values represent an opportunity;
                                                                                                    non-positive result is no saving.
  Known switching costs                            Known cancellation penalty + non-refundable      Track each component and evidence
                                                   value lost + known new booking fees/charges      separately; unknown is not zero.
                                                   + other confirmed switch costs.
  Estimated net savings                            Gross potential savings - known switching        If material costs unknown, net amount must
                                                   costs.                                           be marked incomplete/unknown or presented
                                                                                                    as an explicit scenario range.
  Verified opportunity                             Exact Match + fresh/available offer + complete   Verified only at observation timestamp, never
                                                   price + deterministic rules + approved           guarantee future bookability.
                                                   threshold.
  Realised savings                                 User-confirmed refund/cancellation outcome       Label user-reported unless independently
                                                   and new final booking total.                     verifiable; not inferred from link click.



Example: original ₹12,000; alternative ₹10,500; gross potential savings ₹1,500. If known cancellation cost is ₹500 and
no other known cost applies, estimated net savings is ₹1,000. If cancellation costs are unknown, the system must not
display ₹1,500 as estimated net savings.


StayDrop SRD v3.0 | Confidential working draft | Page 28
```

### SRD v3.0 — PDF page 29

```text
                                                                      STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT


OPEN: absolute/percentage threshold, cooldown and minimum improvement between re-alerts. Store these values in
versioned configuration, not hard-coded constants.


37. Monitoring scheduler, capacity and cost controls
Confirmed cadence: four scheduled cycles per 24 hours for each active booking. The v2.0 reference calculation of 100
users × one active booking × four cycles × seven candidate sources equals up to 2,800 provider-specific attempts/day
before retries. This is a scenario, not a forecast; actual load depends on active-booking caps, source eligibility,
provider coverage and whether sources can be queried in a single aggregated request.

  Control                                                      Detailed behaviour
  Cycle identity                                               Create four cycle keys per property-local day; use a stable
                                                               identifier for booking + local date + cycle + provider.
  Timezone                                                     Store event times in UTC. Determine schedule windows in
                                                               Asia/Kolkata for MVP and use property-local check-in/out
                                                               interpretation where hotel timezone is known.
  Job claim                                                    Atomically claim due jobs; update queued -> running with
                                                               lease/heartbeat. Expired worker lease may be recovered without
                                                               duplicate side effects.
  Idempotency                                                  Unique idempotency key for booking + cycle + provider. Duplicate
                                                               job delivery must not create duplicate provider observations or
                                                               alerts.
  Quotas                                                       Per-provider request-per-minute/day limits, concurrency cap and
                                                               backpressure. Honor partner Retry-After headers and contractual
                                                               quotas.
  Retries                                                      Exponential backoff with jitter for transient network/5xx/rate-
                                                               limit errors. Bound maximum attempts and elapsed retry time.
  Permanent errors                                             Invalid credential, missing scope, disallowed use or suspended
                                                               contract disables adapter and creates operational incident; no
                                                               continuous retry.
  State recheck                                                Check booking state before provider call and again before
                                                               persisting offers/creating alert.
  Cost guardrails                                              Track request and AI costs by user/booking/provider/day; enforce
                                                               global pilot budget, booking cap and circuit breaker.
  Stop conditions                                              Pause, stop, removal, account deletion, cancellation and checkout
                                                               prevent future due jobs; in-flight jobs cancel or discard results
                                                               safely.



OPEN: maximum active bookings per user and globally, exact four check windows, provider fan-out rules and
monthly spend threshold. These values must be agreed before pilot because the registered-user cap of 100 alone does
not cap provider usage.




StayDrop SRD v3.0 | Confidential working draft | Page 29
```

### SRD v3.0 — PDF page 30

```text
                                                                                       STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT


38. Provider adapter contract and integration readiness
    interface HotelRateProvider {
        providerKey: string;
        capabilities: {
         search: boolean;
         propertyMapping: boolean;
         roomContent: boolean;
         rateRules: boolean;
         cancellationTerms: boolean;
         availabilityRecheck: boolean;
         deepLink: boolean;
        };
        searchOffers(criteria, context): Promise<ProviderSearchResult>;
        getOfferDetails?(offerRef, context): Promise<OfferDetailsResult>;
        getRateRules?(offerRef, context): Promise<RateRulesResult>;
        recheckAvailability?(offerRef, context): Promise<AvailabilityResult>;
        healthCheck(): Promise<ProviderHealth>;
    }
  Provider target                                  Current documented technical observation              Implementation gate
  Booking.com                                      Demand API documents accommodation search,            Obtain partner approval and confirm fields, price
                                                   availability/pricing and search/compare/redirect      display, caching, link and rate-check rights for
                                                   flows; access prerequisites include Managed           StayDrop.
                                                   Affiliate Partner status, Partner Centre, API key
                                                   and affiliate ID.
  MakeMyTrip                                       The public myBiz Travel Request API is a              Obtain separate product-specific demand/price
                                                   corporate travel-request integration that pushes      API documentation and written permission.
                                                   approved itineraries; it does not itself prove
                                                   general consumer rate-shopping access.
  Goibibo                                          No general consumer rate-shopping API is              Require written partner confirmation and
                                                   assumed from the available baseline research.         technical specification.
  Agoda                                            The published Direct Supply API describes             Do not use supply API for consumer rate search;
                                                   partner-to-Agoda supply of rates, allotment and       obtain suitable demand distribution access.
                                                   inventory; demand-side/forward distribution is
                                                   separate.
  Expedia                                          Rapid Shopping API documents live                     Secure partner status and validate India
                                                   rates/availability, room rates, refundability,        inventory, contractual usage, caching and display
                                                   cancellation penalties and price breakdown;           rules.
                                                   partner onboarding/access remains required.
  Cleartrip                                        Public Hotel API FAQ describes partner contact,       Confirm current API version and written
                                                   staging access and search/rate-rule/book/cancel       permission for the post-booking monitoring use
                                                   flows for distribution.                               case.
  Hotel direct                                     No universal direct-booking API exists for every      Integrate only where property authorises rate
                                                   property; access depends on hotel booking             and availability access with required policy/price
                                                   engine, CRS or authorised connectivity partner.       fields.



A provider is not production-ready merely because documentation is public. A readiness record must include
legal/commercial owner, contract version, allowed purpose, credential scope, rate limits, caching/data retention,
supported geography, field completeness, sandbox test evidence, production approval date, incident contact and
adapter version.


39. Application API contract detail
All application endpoints remain versioned under /api/v1, return JSON except signed object upload, require
authenticated ownership unless specifically public, validate inputs on the server and use a consistent safe error
envelope. Long-running work returns an accepted state and job/document identifier; it does not block until
completion.
  Endpoint family                                  Request / response details                            Rules
  POST /bookings/url                               Request: original_url. Response: booking_id, state,   HTTPS/allowlist/SSRF checks; idempotency key
                                                   sanitised source, extraction_state, missing_fields.   recommended.
  POST /bookings/documents/upload-url              Request: file_name, content_type, byte_count,         Signed URL short-lived; private object key; no
                                                   checksum. Response: document_id,                      general API proxy for large body.
                                                   signed_upload_url, expires_at.


StayDrop SRD v3.0 | Confidential working draft | Page 30
```

### SRD v3.0 — PDF page 31

```text
                                                                                           STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT


    Endpoint family                                    Request / response details                           Rules
    POST /bookings/documents/{id}/process              Request: optional extraction mode/schema             Document ownership check; only
                                                       version. Response: job_id, processing_state.         uploaded/scanned-safe document may process.
    GET /bookings/{id}/extraction                      Response: typed fields, per-field confidence,        Only owner; avoid returning raw full PDF text
                                                       evidence, warnings, missing required fields.         unless needed for correction.
    POST /bookings/{id}/confirm                        Request: user-corrected canonical booking object,    Require all mandatory fields; idempotent
                                                       confirmation flag, policy version. Response:         confirmation.
                                                       booking state, first due cycle.
    GET /bookings                                      Query: page/limit/status/sort. Response: paginated   Bound page size; never accept arbitrary user_id
                                                       own bookings plus summary states.                    filter.
    GET/PATCH/DELETE /bookings/{id}                    Read, edit permitted fields or remove.               Material edits require confirmation and new
                                                                                                            baseline; delete invokes retention workflow.
    POST /bookings/{id}/pause|resume                   Response: current state, next check or reason not    Only owner; state transition validation;
                                                       eligible.                                            cancel/recreate due jobs idempotently.
    GET /bookings/{id}/price-history                   Query: from/to/cursor. Response: observations,       Only successful observations as prices; errors
                                                       provider/time, prices, availability and comparison   appear separately as check status.
                                                       classification.
    GET /alerts; POST /alerts/{id}/read                Paginated list and read-state mutation.              Alert ownership; read is idempotent.
    PATCH /notification-preferences                    Channel flags and consent updates, including         Record preference change; re-check consent at
                                                       separate WhatsApp opt-in/out evidence.               send time.
    POST /assistant/sessions/{id}/messages             User message and session ID. Response: grounded      Authenticated data scoping; rate limits; no
                                                       answer, referenced records, timestamps and           booking actions.
                                                       uncertainty.
    POST /webhooks/{provider}                          Provider callback body and signature headers.        Verify signature/timestamp/replay and map to
                                                                                                            idempotent internal event.




39.1 Standard status and error conventions
    HTTP status                                                                   Use
    200 OK                                                                        Successful read or synchronous update.
    201 Created                                                                   Resource created.
    202 Accepted                                                                  Asynchronous extraction/monitoring task queued.
    400 Bad Request                                                               Malformed request or schema validation failure.
    401 Unauthorized                                                              Missing, invalid or expired authentication.
    403 Forbidden                                                                 Authenticated user lacks permission or provider action is not
                                                                                  permitted.
    404 Not Found                                                                 Resource absent or intentionally hidden due to ownership policy.
    409 Conflict                                                                  Invalid state transition, duplicate semantic request or stale
                                                                                  version.
    413 Payload Too Large                                                         PDF exceeds configured upload limit.
    422 Unprocessable Entity                                                      Well-formed but semantically invalid booking attributes.
    429 Too Many Requests                                                         User or service rate limit exceeded; include retry guidance.
    502/503/504                                                                   Upstream provider/AI/notification service unavailable or timed
                                                                                  out; return safe retryability.



      {
          "error": {
              "code": "PROVIDER_RATE_LIMITED",
              "message": "The price source could not be checked right now.",
              "retryable": true,
              "correlation_id": "opaque-request-id"
          }
      }

39.2 API security requirements
     Use strict request schemas, allowlisted patchable fields, maximum payload sizes and parameterised database
      queries.
     Use secure cookies/session settings appropriate to the selected Supabase Auth flow; protect state-changing
      endpoints against CSRF where cookie auth is used.
     Apply per-user, per-IP and per-endpoint rate limits to login, URL submission, upload session creation, extraction
      retry and AI chat.
     Never expose Supabase service-role key, AI credentials, provider API keys or webhook secrets to browser code.

StayDrop SRD v3.0 | Confidential working draft | Page 31
```

### SRD v3.0 — PDF page 32

```text
                                                                                  STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT


     For webhooks, verify HMAC/signature, timestamp tolerance, provider identity, replay nonce/event ID and
      idempotency before applying state changes.
     Log correlation ID, route, actor ID, resource ID, status and safe error code. Redact original booking URL and
      personal payloads.


40. Notification lifecycle and payload rules
    State                                   Meaning                                               Transition
    CREATED                                 Canonical alert committed to database.                Fan-out jobs are created for enabled
                                                                                                  channels.
    QUEUED                                  Channel delivery is waiting.                          Worker claims delivery.
    SENT                                    Provider accepted outbound                            Await delivery callback or provider status.
                                            message/request.
    DELIVERED                               Provider reports delivered, when                      Terminal success for delivery.
                                            supported.
    READ                                    Read status supported/observed.                       Optional terminal state.
    FAILED_RETRYABLE                        Temporary failure.                                    Retry with bounded backoff and
                                                                                                  idempotency.
    FAILED_FINAL                            Invalid address, template rejected,                   No indefinite retry; channel status visible.
                                            permission, permanent provider response.
    SUPPRESSED                              Preference false, opt-out, no consent,                No send.
                                            dedupe or policy suppression.



In-app is the durable notification record. Email and WhatsApp are independent delivery attempts linked to the same
alert ID. WhatsApp must use an official WhatsApp Business Platform route / approved BSP, explicit opt-in, approved
templates where required, opt-out processing and webhook verification. Message previews must not reveal full
booking references or unnecessary guest details. Initial MVP remains free to users; provider, AI, storage, email and
WhatsApp operating charges remain payable by the operator.


41. Security, privacy and compliance engineering checklist
    Control family                          Engineering implementation                            Verification evidence
    Transport                               TLS for all user-facing and service traffic; secure   TLS/config scan and header test.
                                            headers; controlled CORS.
    Authentication                          Supabase Auth, secure sign-in/out, recovery,          Auth flow and session expiry tests.
                                            session revocation and MFA where supported.
    Authorisation                           RLS for every user-owned table and server-side        Cross-user automated penetration tests.
                                            resource ownership checks.
    Secrets                                 Deployment secret manager; rotation and least         Secret scan and rotation exercise.
                                            privilege; never store keys in browser, repository,
                                            plain DB or logs.
    File security                           Private bucket, signed URL expiry, file validation,   Upload abuse and cross-user file-access tests.
                                            malware scan, isolated parser, access checks and
                                            retention deletion.
    URL safety                              HTTPS allowlist, redirect validation, DNS/IP          SSRF regression tests.
                                            checks, SSRF protection and query redaction.
    AI data protection                      Minimise/redact; vendor                               Vendor risk record and data-flow review.
                                            DPA/retention/subprocessor review; no
                                            credentials/payment data; scoped context.
    Privacy rights                          Clear notice, purpose, consent where applicable,      User rights workflow UAT and documented
                                            access/export/correction/deletion workflow,           response process.
                                            grievance/contact process and retention schedule.
    WhatsApp consent                        Separate opt-in evidence, policy/version/time, opt-   No-consent and opt-out tests.
                                            out and send-time consent validation.
    Audit                                   Security-relevant account, booking, consent,          Audit review and log redaction tests.
                                            deletion and system events; safe metadata only.
    Backup/recovery                         Encrypted backups, access-controlled restore and      Scheduled restore test.
                                            documented RPO/RTO targets.
    Incident response                       Detection, containment, credential rotation,          Tabletop exercise and runbook.
                                            notification assessment, recovery and post-
                                            incident review.




StayDrop SRD v3.0 | Confidential working draft | Page 32
```

### SRD v3.0 — PDF page 33

```text
                                                                                 STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT


India privacy implementation note carried forward from v2.0: the Digital Personal Data Protection Act, 2023 and
DPDP Rules, 2025 are relevant to personal booking/contact data. The v2.0 timeline records staged commencement
based on the 13 November 2025 Gazette notification, with one-year and eighteen-month tranches. Legal applicability
and any later corrigenda/notifications must be checked by counsel before production. This SRD is not legal advice.


42. Non-functional requirements - expanded verification
  NFR ID                                    Requirement / target                                  Measurement method
  NFR-PERF-01                               Normal database-backed API p95 < 500 ms,              APM latency dashboard and load test.
                                            excluding external provider/AI calls.
  NFR-PERF-02                               Initial authenticated booking list data render p95    Browser performance test with representative
                                            < 2 seconds on typical broadband.                     100-user dataset.
  NFR-EXTR-01                               Target 95% of valid small PDFs complete               Measure upload completion to extraction-ready;
                                            extraction within 60 seconds under normal             separate provider/vendor delay.
                                            vendor conditions.
  NFR-MON-01                                Scheduled cycle begins within 15 minutes of due       Compare due_at and started_at.
                                            time under normal system load.
  NFR-NOTIF-01                              Dispatch attempt within 5 minutes after verified      Compare alert created_at and delivery
                                            alert commit, subject to provider availability.       queued/sent timestamps.
  NFR-AVAIL-01                              Pilot application/API availability target 99.5%       Synthetic health checks and incident calendar.
                                            monthly excluding planned maintenance and
                                            upstream provider outage.
  NFR-REL-01                                At-least-once background execution with               Replay, retry and failure-injection tests.
                                            idempotent persistence and no duplicate alert for
                                            unchanged offer.
  NFR-SCALE-01                              Support 100 registered users with configurable        Load tests based on agreed active-booking cap
                                            active-booking and provider-call limits; permit       and source fan-out.
                                            worker scale-out.
  NFR-SEC-01                                Zero cross-user data access; critical/high            Automated RLS and security scan; manual test.
                                            vulnerabilities resolved before public pilot.
  NFR-MAINT-01                              Provider and AI adapters isolated behind              Mock-based unit and contract tests.
                                            interfaces; core business rules testable without
                                            live vendors.
  NFR-OBS-01                                Structured logs, metrics, traces, correlation IDs     Inject representative failures and verify alerting.
                                            and actionable provider/AI/job/notification error
                                            signals.
  NFR-A11Y-01                               Keyboard navigation, labelled controls, readable      WCAG-oriented accessibility test.
                                            contrast, responsive layouts and accessible errors.
  NFR-I18N-01                               English only for MVP; currency and timezone           Locale/timezone and date formatting tests.
                                            explicitly stored.



These are proposed pilot targets inherited from v2.0 and elaborated for measurement. They must be validated against
the selected Vercel/Supabase plans, provider quotas, AI throughput and budget before being treated as contractual
SLOs.


43. Observability and operational runbooks
  Signal                                    Required fields / tags                                Operational use
  Request logs                              timestamp, correlation_id, route, status,             Trace user/API failures without logging
                                            duration_ms, actor_id (internal), resource_id,        private content.
                                            safe_error_code
  Monitoring job metrics                    booking_id, provider, cycle_key, due_at,              Detect late cycles, failed adapters, queue
                                            started_at, duration, attempt, outcome                backlog and quota saturation.
  Provider metrics                          provider, request_id, HTTP class, latency, rate-      Identify coverage degradation and
                                            limit headers, quota usage, capability                contract/credential problems.
  AI metrics                                vendor, model/version, task, latency,                 Control quality, spend, vendor outages and
                                            token/page usage, schema pass/fail, cost              retry loops.
                                            estimate
  Notification metrics                      channel, alert_id, delivery attempt, provider         Monitor send/delivery success, bounce, opt-
                                            message ID, state, error code                         out and template failures.
  Business metrics                          confirmed bookings, active bookings, exact            Product pilot measurement; do not equate
                                            match opportunities, gross/net estimates,             opportunity with money saved.
                                            realised confirmations




StayDrop SRD v3.0 | Confidential working draft | Page 33
```

### SRD v3.0 — PDF page 34

```text
                                                                                   STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT


     Provider credential incident: suspend only affected adapter, stop retry loop, preserve last successful data and
      inform user that source checks are temporarily unavailable.
     Queue backlog: pause non-critical AI assistant processing before missing scheduled monitoring SLAs; respect
      provider quotas when draining backlog.
     AI outage: switch to manual booking correction and previously validated deterministic data; do not block existing
      monitoring or alert history.
     WhatsApp outage: preserve in-app alert and email route; do not send WhatsApp until consent and provider
      service return.
     Data exposure: revoke signed URLs/tokens, disable affected access, preserve safe logs, assess notification/legal
      obligations and execute incident runbook.
     Provider contract/access suspension: disable adapter immediately; do not route around access restrictions with
      scraping or alternate credentials.


44. Testing strategy - expanded test matrix
    Test ID                                 Scenario                                                 Expected result
    T-URL-01                                Valid Booking.com/OTA HTTPS URL from                     Draft created with safe source metadata; no
                                            approved host.                                           protected page scraping.
    T-URL-02                                HTTP, javascript:, file:, data:, localhost, private IP   Rejected before network retrieval.
                                            URL.
    T-URL-03                                Redirect points to private IP or unapproved              Redirect rejected; no internal resource reached.
                                            domain.
    T-PDF-01                                Valid text PDF.                                          Text extraction and structured candidate fields
                                                                                                     produced.
    T-PDF-02                                Scanned image PDF.                                       OCR path runs; page confidence/evidence
                                                                                                     retained.
    T-PDF-03                                Spoofed MIME, malicious, encrypted or oversized          Rejected/quarantined safely with user-facing
                                            file.                                                    reason.
    T-EXT-01                                LLM returns unknown field as null.                       Field stays unknown; user asked to confirm or
                                                                                                     enter.
    T-EXT-02                                LLM hallucinates date/price or returns invalid           Schema/semantic validation rejects; no
                                            JSON.                                                    monitoring starts.
    T-BOOK-01                               Booking confirmed with missing mandatory                 State remains Needs Attention or comparison is
                                            cancellation field.                                      blocked from Exact Match.
    T-MON-01                                Four due cycles per active eligible booking.             Four idempotent scheduled cycles created in 24-
                                                                                                     hour period, subject to configured provider
                                                                                                     availability.
    T-MON-02                                Two workers claim same cycle.                            Only one effective provider observation per
                                                                                                     idempotency rule.
    T-MON-03                                Rate limit / 5xx / timeout / invalid credential.         Transient retry as defined; permanent error
                                                                                                     suspends adapter; never treated as price.
    T-MATCH-01                              Same                                                     Exact Match with field-level evidence.
                                            property/date/occupancy/room/meal/cancel/paym
                                            ent/total.
    T-MATCH-02                              Free-cancellation original vs non-refundable             Comparable Alternative, not Exact Match.
                                            alternative.
    T-MATCH-03                              Different hotel/date/occupancy.                          Not Comparable.
    T-MATCH-04                              Same conditions but taxes/fees absent.                   Inconclusive; no verified savings.
    T-SAVE-01                               Original ₹12,000, alternative ₹10,500, known fee         Gross ₹1,500; estimated net ₹1,000.
                                            ₹500.
    T-SAVE-02                               Cancellation fee unknown.                                Net savings shown as unknown/incomplete, not
                                                                                                     ₹1,500.
    T-ALERT-01                              Identical offer reappears in next cycle.                 No duplicate alert.
    T-ALERT-02                              Same offer becomes materially cheaper by                 New alert only if re-alert rule passes.
                                            configured threshold.
    T-NOTIF-01                              In-app + email enabled.                                  One canonical alert and independent delivery
                                                                                                     records.
    T-NOTIF-02                              WhatsApp not opted in or opted out.                      No WhatsApp send.
    T-NOTIF-03                              WhatsApp callback replayed.                              Webhook replay rejected/idempotently ignored.
    T-STATE-01                              User pauses during provider request.                     Worker rechecks state; no future checks/alert
                                                                                                     after pause commit.
    T-SEC-01                                User A requests User B                                   Access denied or hidden as not found.
                                            booking/document/alert/assistant ID.
    T-DEL-01                                User deletes booking/account.                            Jobs stopped, access revoked, data
                                                                                                     deletion/retention process recorded.




StayDrop SRD v3.0 | Confidential working draft | Page 34
```

### SRD v3.0 — PDF page 35

```text
                                                                              STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT


    Test ID                                 Scenario                                           Expected result
    T-AI-01                                 Support assistant asks about a booking not owned   No disclosure; assistant uses only authenticated
                                            by current user.                                   user context.




45. Deployment, migration and recovery detail
    Environment                             Configuration                                      Data and security rules
    Local development                       Next.js local runtime, mock provider/AI            Never use production secrets or real
                                            adapters, local or isolated Supabase               customer PDFs.
                                            project, synthetic data.
    Staging                                 Dedicated Supabase database/storage,               Synthetic/anonymised records only;
                                            sandbox provider keys, test WhatsApp               validate migrations, webhooks and consent
                                            sender/templates, test email domain,               flows.
                                            monitoring and error reporting.
    Production                              Vercel deployment, production Supabase,            Secrets isolated, backups enabled, rate
                                            approved provider credentials, private file        limits and deletion jobs active, incident
                                            storage, Trigger.dev production jobs and           alerts configured.
                                            notification endpoints.



     Keep environment variables and secret names documented; values are supplied through deployment secret
      management.
     Use separate projects and keys per environment. No staging environment may call production provider accounts
      unless expressly permitted.
     All database schema changes use versioned migrations. Each migration has a forward path and tested rollback or
      forward-fix plan.
     Before release, take an approved backup/snapshot and verify restoration in a non-production environment.
     Configure backup frequency and retention, recovery point objective (RPO) and recovery time objective (RTO)
      before pilot; the exact numeric objectives remain OPEN.
     Production logs must exclude raw PDF text, full booking URLs, access tokens, secrets and unnecessary guest
      information.


46. Release acceptance and traceability
    Release gate                                                     Required evidence
    Foundation                                                       Authentication, session lifecycle, profile, RLS, user ownership and
                                                                     base pages pass.
    Booking intake                                                   Safe URL path and PDF path work; extracted fields carry
                                                                     confidence/evidence; mandatory confirmation is enforced.
    Provider readiness                                               At least one provider is contractually and technically authorised
                                                                     for Indian hotel rate search/availability and provides enough
                                                                     terms/price data for comparison.
    Matching and savings                                             Deterministic fixtures prove Exact Match/Comparable
                                                                     Alternative/Not Comparable and correct
                                                                     gross/net/potential/verified/realised states.
    Monitoring                                                       Four cycles/day are scheduled with quota controls, retries,
                                                                     idempotency, state rechecks, logs and stop conditions.
    Notifications                                                    Email, in-app and opted-in WhatsApp operate with dedupe,
                                                                     delivery tracking and opt-out enforcement.
    Security/privacy                                                 No cross-user data access; file/URL protections; retention/deletion,
                                                                     consent, backup/recovery and incident procedures tested.
    Pilot capacity                                                   Hard cap of 100 registered users; active booking cap, provider fan-
                                                                     out and cost budget configured.
    User acceptance                                                  Testers can add, correct, monitor, inspect history, read alerts,
                                                                     pause/resume and remove bookings without unsupported
                                                                     assumptions.




StayDrop SRD v3.0 | Confidential working draft | Page 35
```

### SRD v3.0 — PDF page 36

```text
                                                                                      STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT


The MVP is not ready for public use if no suitable authorised rate-search provider is live, even if upload, UI and mock
monitoring are complete. A mock provider can support development and QA but cannot satisfy the provider-readiness
release gate.


47. Open decisions and implementation owners
  Open decision                                 Required resolution                                    Release dependency
  Active booking limit per user / global        Set based on provider quotas, fan-out and cost         Before pilot
                                                model.
  Exact daily check windows                     Choose four times or windows, property/user            Before pilot
                                                timezone behaviour and missed-cycle recovery.
  Minimum savings threshold                     Approve fixed INR and/or percentage threshold.         Before verified alert pilot
  Re-alert cooldown and improvement threshold   Approve policy and alert fingerprint scope.            Before notifications pilot
  PDF size/page limits and retention            Approve limits and retention duration by data          Before real PDF acceptance
                                                category.
  First live provider                           Complete contract, keys, scopes, capability tests      Before automated monitoring launch
                                                and India coverage validation.
  Additional providers and fan-out order        Prioritise Booking.com, MakeMyTrip, Goibibo,           Phased after first provider
                                                Agoda, Expedia, Cleartrip and approved hotel
                                                direct sources by access readiness.
  AI vendor/model and region                    Select OCR/LLM vendors after quality, privacy,         Before production AI calls
                                                latency, cost and DPA review.
  WhatsApp Cloud API or BSP                     Select official route, verify account, sender,         Before WhatsApp launch
                                                approved templates and costs.
  Hosting/data region                           Confirm Supabase/Vercel region, vendor data            Before production
                                                transfer and provider restrictions.
  Cancellation cost source                      Define extraction/manual input, validation and         Before estimated net savings
                                                “unknown” display path.
  RPO/RTO and incident contact                  Agree operational targets and escalation               Before public pilot
                                                ownership.
  Support assistant release priority            Decide whether grounded assistant is pilot P0 or       Before sprint planning
                                                staged P1 after core workflows.




48. Updated external technical references
The sources below were checked on 03 November 2026 for this elaboration. Public documentation is evidence of a
documented API or onboarding path, not evidence that StayDrop has a contract, credentials or permission. The
partner contract and current API version govern actual implementation.
  Ref                                           Description                                            URL
  R12                                           Booking.com Demand API overview - describes            https://developers.booking.com/demand/docs/
                                                accommodation search, availability/pricing and         getting-started/overview
                                                integration choices including search-and-redirect.
  R13                                           Booking.com Demand API prerequisites -                 https://developers.booking.com/demand/docs/
                                                Managed Affiliate Partner status, Partner Centre       getting-started/prerequisites
                                                access, API key and affiliate ID.
  R14                                           Booking.com accommodation search - search              https://developers.booking.com/demand/docs/
                                                results and best available property prices for         accommodations/about-accommodation
                                                traveller criteria.
  R15                                           Expedia Rapid Shopping API - live lodging              https://developers.expediagroup.com/rapid/
                                                rates/availability, room rate detail, refundability,   lodging/shopping/about-shopping-api
                                                cancellation penalties and price breakdown.
  R16                                           Agoda Supply Developer Hub - its documented            https://developer.agoda.com/supply
                                                supply portal concerns partner-provided rates,
                                                allotment and inventory; demand partners are
                                                directed to demand API documentation.
  R17                                           Cleartrip Hotel API FAQ - published partner            https://www.cleartrip.com/faq/api/hotel/
                                                onboarding and search/book/cancel integration
                                                information; intended use and current access
                                                must be confirmed.
  R18                                           MakeMyTrip myBiz Travel Request API -                  https://mybiz.makemytrip.com/integrated-travel-
                                                describes corporate travel request submission to       solutions/travel-request-api
                                                myBiz; not proof of generic consumer rate-
                                                shopping capability.
  R19                                           Press Information Bureau - DPDP Rules 2025             https://www.pib.gov.in/PressReleasePage.aspx?
                                                notified by Government of India.                       PRID=2190655&lang=1&reg=3




StayDrop SRD v3.0 | Confidential working draft | Page 36
```

### SRD v3.0 — PDF page 37

```text
                                                                                  STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT


  Ref                                       Description                                            URL
  R20                                       IndiaCode reproduction of DPDP commencement            https://indiacode.ecourtsindia.com/rules/
                                            notification G.S.R. 843(E), 13 November 2025;          enforcement-timeline-for-the-dpdp-act-e1be0965/
                                            consult the official Gazette for authoritative text.
  R21                                       Digital Personal Data Protection Rules, 2025 -         https://indiacode.ecourtsindia.com/rules/digital-
                                            rules and commencement text; verify against            personal-data-protection-dpdp-rules-2025-
                                            official Gazette/corrigenda.                           fe07b131/




StayDrop SRD v3.0 | Confidential working draft | Page 37
```

### SRD v3.0 — PDF page 38

```text
                                                                      STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT



APPENDIX A - ORIGINAL SRD v1.0 SOURCE TEXT (HISTORICAL)
This appendix preserves the text extracted from the original 12-page StayDropSRD.pdf supplied at the start of the
project. It is retained for traceability and information preservation. The current v2.0 baseline plus v3.0 elaboration
and confirmed product-owner decisions govern the active MVP. Historical technologies/features that conflict with the
current free, automated scope are not automatically active requirements.

StayDrop Software Requirements Document (SRD) Version: 1.0 Platform: Web application Initial Market: India 1.
System Overview StayDrop consists of a frontend web application, backend services, database, background
monitoring engine, external hotel-data integrations and notification services. The application receives hotel booking
information, checks authorised sources for comparable prices, stores observations and alerts users when qualifying
price reductions are identified. 2. Proposed Technology Stack Layer Technology Frontend Next.js + React Language
TypeScript Styling Tailwind CSS UI Components shadcn/ui Backend Next.js API routes / Node.js Database PostgreSQL
Database platform Supabase Authentication Supabase Auth File storage Supabase Storage Background jobs
Trigger.dev Email Resend

[Original source page 2]

Payments Razorpay Hosting Vercel The stack is a proposal and can be adjusted during implementation. 3. System
Architecture Main Components Frontend • Landing page. • Authentication screens. • Booking submission form. • User
dashboard. • Booking details. • Price history. • Alerts and notifications. • Account settings. Backend • Authentication
and authorisation. • Booking management. • Booking-data extraction. • Hotel identification. • Price comparison. •
Monitoring job management. • Alert generation. • Payment and subscription management. External integrations •
Approved hotel inventory and pricing APIs. • Email service.

[Original source page 3]

• Payment gateway. • Optional AI extraction service. 4. Database Design users • id (UUID, primary key) • name • email •
created_at bookings • id (UUID, primary key) • user_id (foreign key) • hotel_name • hotel_external_id (nullable) •
booking_platform • booking_reference (optional) • check_in • check_out • guest_count • room_count • original_price •
currency • room_category • meal_plan • cancellation_policy • monitoring_status • created_at

[Original source page 4]

price_checks • id (UUID, primary key) • booking_id (foreign key) • provider • checked_at • available_price • currency •
availability_status • comparison_status • error_message price_matches • id (UUID, primary key) • booking_id (foreign
key) • price_check_id (foreign key) • comparable_price • original_price • potential_savings • offer_url •
verification_status • created_at alerts • id (UUID, primary key) • user_id (foreign key) • booking_id (foreign key) •
price_match_id (foreign key) • notification_type

[Original source page 5]

• delivery_status • sent_at subscriptions • id (UUID, primary key) • user_id (foreign key) • plan • payment_status •
start_date • expiry_date hotels • id (UUID, primary key) • hotel_name • location • country • provider_hotel_ids (JSONB)
5. Functional Requirements FR-01: Authentication The system shall allow users to register, log in and securely access
their accounts. FR-02: Booking Submission The system shall allow users to enter hotel reservation information and
upload booking confirmations. FR-03: Booking Extraction The system may extract booking details from uploaded
documents using OCR or an AI extraction service. Extracted data must be confirmed by the user before monitoring
begins. FR-04: Booking Management Users shall be able to view, pause and remove their monitored bookings.

[Original source page 6]

FR-05: Price Monitoring The backend shall schedule price-check jobs for active bookings. Monitoring frequency shall
be configurable based on provider limits, booking dates and product policy. FR-06: Price Matching The comparison
engine shall evaluate property, dates, occupancy, room type, meals, cancellation policy, payment conditions, taxes and
fees. FR-07: Price History The system shall store authorised price observations and display historical price changes.
FR-08: Alert Generation The system shall generate an alert when a verified comparable offer satisfies the configured

StayDrop SRD v3.0 | Confidential working draft | Page 38
```

### SRD v3.0 — PDF page 39

```text
                                                                     STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT


savings threshold. FR-09: Notifications The system shall send alerts through supported notification channels. FR-10:
Admin Management Administrators shall be able to review bookings, monitoring jobs, integration errors, price
matches and user reports. 6. Price Monitoring Engine Workflow 1. Retrieve an active booking. 2. Check that
monitoring is enabled. 3. Identify the hotel and booking conditions. 4. Query an authorised hotel-data provider. 5.
Retrieve available offers. 6. Normalise prices, currencies and conditions. 7. Match equivalent offers. 8. Calculate
potential savings.

[Original source page 7]

9. Save the price observation. 10. Generate an alert when appropriate. Example Original booking: • Hotel: Example
Hotel, Goa • Dates: 20–22 December • Room: Deluxe Room • Guests: 2 • Meal: Breakfast included • Cancellation: Free
cancellation • Total: ₹12,000 Comparable alternative: • Same hotel and dates. • Same occupancy and room conditions. •
Breakfast included. • Equivalent cancellation terms. • Total: ₹10,500. Potential savings: ₹1,500. The system should alert
the user, subject to verifying taxes, fees and availability. 7. API Integration Requirements The integration layer should
support provider-specific adapters. Potential providers: • Booking.com Demand API. • Expedia Rapid API. • Other
authorised hotel inventory providers. Each integration must be reviewed for:

[Original source page 8]

• Partner approval. • Permitted use case. • Commercial and affiliate terms. • Rate limits. • Data retention and caching
rules. • Geographic inventory coverage. • Booking and availability capabilities. The system must not assume that a
search API provides access to arbitrary existing reservations. 8. Background Job Requirements Background workers
shall: • Process due monitoring jobs. • Apply provider-specific rate limits. • Retry temporary failures with exponential
backoff. • Avoid duplicate jobs. • Record API usage. • Stop monitoring after checkout or user cancellation. • Respect
user pause requests. • Log failed and completed checks. 9. Security Requirements • HTTPS for all production
communication. • Secure authentication. • Row-level security in Supabase. • Server-side API credential storage. • Input
validation. • File upload restrictions.

[Original source page 9]

• User data isolation. • Secure payment processing. • Audit logging for administrative actions. Never store hotel
account passwords or payment card details. 10. Non-Functional Requirements Performance • Dashboard should load
efficiently. • Background monitoring must not block user requests. Scalability • Monitoring jobs must support
increasing booking volumes. • API providers must be independently configurable. Reliability • Temporary API failures
must not incorrectly be treated as price drops. • Every observation should include a timestamp and source.
Maintainability • Use modular provider adapters. • Separate monitoring, matching and notification logic. Privacy •
Collect only required booking information. • Define retention and deletion policies. • Obtain appropriate user consent.
11. Error Handling The system must handle: • Hotel not found. • Room unavailable. • Invalid booking details.

[Original source page 10]

• API authentication failure. • API rate-limit response. • Provider downtime. • Currency conversion failure. •
Incomplete offer conditions. • Notification delivery failure. An unsuccessful API check must never be displayed as
proof that a price has increased or decreased. 12. Deployment Plan Development • Local development environment. •
Supabase development project. • Test API credentials. Staging • Staging deployment. • Sandbox integrations. • Test user
accounts. • Monitoring and alert testing. Production • Vercel production deployment. • Production database. •
Approved API credentials. • Monitoring and error reporting. • Backup and recovery procedures. 13. Implementation
Phases Phase 1 – Foundation

[Original source page 11]

• Project setup. • Authentication. • Database. • Landing page. • Dashboard. Phase 2 – Booking Management • Booking
submission. • Document upload. • Data extraction. • Booking confirmation. Phase 3 – Monitoring • Admin-assisted
monitoring. • Price history. • Comparison engine. • Alert generation. Phase 4 – Integrations • Approved provider API. •
Scheduled monitoring. • Rate-limit management. • Integration testing. Phase 5 – Launch • Payment integration. •
Security testing. • User acceptance testing. • Production deployment. 14. Acceptance Criteria


StayDrop SRD v3.0 | Confidential working draft | Page 39
```

### SRD v3.0 — PDF page 40

```text
                                                                      STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT


[Original source page 12]

The MVP will be considered ready for pilot testing when: 1. Users can register and log in. 2. Users can add and manage
hotel bookings. 3. Booking information can be reviewed and confirmed. 4. Administrators can record verified price
observations. 5. The system can identify and display comparable lower offers. 6. Users can receive price-drop
notifications. 7. Users can view price history. 8. Users can pause or stop monitoring. 9. User data is securely isolated.
10. Failed price checks cannot generate false savings alerts. 15. Future Technical Expansion The architecture should
allow: • Additional hotel API providers. • International currencies. • Multi-language support. • Android and iOS
applications. • Travel-agent accounts. • Advanced analytics. • More travel categories.


APPENDIX B - VERSION AND REQUIREMENT PRECEDENCE
1. The complete original v2.0 SRD body, its tables, functional requirement IDs, database schema, provider research
notes, API routes, AI requirements, notification architecture, security controls, NFR targets, testing strategy,
deployment model, implementation phases, acceptance criteria and open-decision register are preserved before Part
II.

2. Part II expands, clarifies and adds implementation detail. It does not remove the v2.0 material.

3. The original SRD v1.0 text is preserved in Appendix A. It is historical source material. Current confirmed product
scope and the latest PRD take precedence over earlier contradictory release assumptions. Source note [R11]: supplied
StayDrop PRD v1.0 and SRD v1.0 were the initial source documents for this project.

4. The technology stack remains a proposed baseline: Next.js + React + TypeScript, Tailwind CSS, shadcn/ui,
Node.js/Next.js server routes, PostgreSQL/Supabase, Supabase Auth, Supabase Storage, Trigger.dev, Resend and Vercel.
No performance benchmark has independently proven this stack; implementation should validate it.

5. No hotel provider, AI vendor, WhatsApp vendor, hosting region, monitoring threshold, active-booking cap, retention
duration or cost budget is treated as confirmed unless a separate approved decision record exists.




StayDrop SRD v3.0 | Confidential working draft | Page 40
```


## SRD v4.0 — complete source-preservation transcript

> The following is the complete text extraction of the supplied PDF, retained page-by-page for traceability. Original page order and wording are preserved; only Markdown page wrappers have been added. Tables may retain PDF text-layout spacing.

### SRD v4.0 — PDF page 1

```text
                                                                             STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT




                                               STAYDROP


                    Software Requirements
                          Document
Engineering specification for pre-booking hotel search and comparison plus
                       post-booking price monitoring
                               System and technical specification | Version 4.0



Document control                                                Value

Document ID                                                     SD-SRD-004

Version                                                         4.0 - Integrated product and system specification

Date                                                            10 November 2026

Status                                                          Expanded draft for product, engineering, QA and security review

Market                                                          Hotels located in India only

Platform                                                        Responsive web application

Language                                                        English for initial MVP

Pilot capacity                                                  Up to 100 registered users

Commercial model                                                Free initial MVP; no payment processing by StayDrop

Source baseline                                                 StayDrop PRD v3.0 and SRD v3.0, both dated 03 November 2026




                 Product promise: Compare before you book. Keep saving after you book.
                                                Confidential working draft




                                     Confidential working draft | StayDrop v4.0 | Page 1
```

### SRD v4.0 — PDF page 2

```text
                                                                                     STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT


Document purpose, scope and change summary
This SRD translates the integrated StayDrop v4.0 product direction into system boundaries, architecture, components,
workflows, functional requirements, canonical data contracts, APIs, provider adapter rules, matching logic, security, non-
functional requirements and testable release gates. It supersedes the v3.0 SRD wherever the pre-booking comparison domain
requires new behaviour; all compatible v3.0 booking, monitoring, notification, AI, security and operational requirements remain
applicable.

 Area                                       v3.0 technical baseline                              v4.0 technical extension

                                                                                                 Search orchestration, provider fan-out,
 Search domain                              No first-class pre-booking hotel search pipeline.    canonical property results, rate normalisation
                                                                                                 and comparison.

                                                                                                 Offer snapshots support both pre-booking
                                            Provider offers primarily linked to monitoring
 Offer context                                                                                   searches and post-booking checks with explicit
                                            price checks.
                                                                                                 context and retention rules.

                                                                                                 Compare provider offers against each other
                                            Compare alternative offers against a saved
 Comparison                                                                                      before booking and against an original booking
                                            booking.
                                                                                                 after booking.

                                                                                                 Authorised deep-link and click-out contract for
 Outbound handoff                           Offer URL used after price-drop alert.
                                                                                                 pre-booking offers.

                                                                                                 Add search APIs, provider search jobs, partial
 APIs and workers                           Booking intake, monitoring, alerts and AI.           results, search quotas and click-out event
                                                                                                 tracking.



  Architecture rule Retain a modular monolith for the 100-user pilot. Add a Search and Discovery domain without coupling
  it to booking lifecycle or monitoring workers. Reuse provider adapters, property resolution, rate normalisation and
  deterministic comparison where contracts align.



Terminology and requirement conventions
MUST/SHALL = mandatory for the applicable release. SHOULD = strong recommendation. MAY = optional. P0 = initial MVP.
P1 = post-pilot. P2 = future. CONFIRMED = source baseline or product direction. PROPOSED = engineering recommendation.
OPEN = decision required. DEPENDENCY = partner, vendor, policy, legal or operational prerequisite. Provider access is never
inferred from public documentation alone.


1. System overview and boundaries
StayDrop accepts pre-booking hotel search criteria and existing booking references. In pre-booking mode, it queries authorised
sources, resolves provider properties to canonical hotels, normalises offers, groups comparable rates and returns a
transparent comparison with authorised outbound links. In post-booking mode, it extracts and confirms reservation attributes,
schedules up to four price-check cycles per 24 hours, matches observed offers to the original reservation, calculates savings
and delivers notifications. The user completes all booking, cancellation and rebooking actions outside StayDrop.

1.1 In-scope components
  Responsive web application and authenticated user experience; optional anonymous search is proposed and remains an
   open UX/security decision.
  Search API, search-session and criteria service, provider fan-out orchestrator, partial-result aggregation and result ranking.
  Canonical hotel identity service and provider-specific property mappings.
  Provider adapter registry for authorised hotel search, offer detail, rate rules, availability recheck and deep links.
  Canonical offer normaliser for prices, taxes, fees, currency, room/rate attributes, policies and availability.
  Pre-booking offer comparator and post-booking reservation comparator.
  Provider click-out/deep-link service and permitted attribution analytics.
  Booking URL/PDF intake, private document storage, OCR/LLM extraction and user confirmation.
  Scheduled monitoring worker, retries, deduplication, savings engine and notification delivery.
  Email, in-app and WhatsApp notification adapters; grounded AI support assistant; operational telemetry and privacy
   workflows.

1.2 Out-of-scope components
  StayDrop checkout, payment collection, card vaulting or merchant-of-record activity.
  Automatic reservation creation, amendment, cancellation or rebooking.
                                           Confidential working draft | StayDrop v4.0 | Page 2
```

### SRD v4.0 — PDF page 3

```text
                                                                                  STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT

 Unauthorised scraping, browser automation against protected pages, CAPTCHA/anti-bot evasion or credential sharing.
 Storage of OTA passwords, session cookies, payment-card data or hotel account credentials.
 International hotels and native mobile applications in the initial MVP.
 Microservice-per-domain deployment for the initial 100-user pilot.


2. Confirmed constraints and proposed assumptions
Constraint                              Requirement / treatment                               Status

Geography                               Hotel properties located in India only for MVP.       Confirmed

Language                                English UI and notifications initially.               Confirmed

Pilot users                             Hard ceiling of up to 100 registered users.           Confirmed

                                        Four scheduled cycles per 24 hours for each
Monitoring cadence                                                                            Confirmed
                                        eligible active booking.

                                        Only documented, authorised integrations. Full
                                        cross-platform pre-booking comparison requires at
Provider access                         least two independent rate sources or an approved     Confirmed / launch gate
                                        attributed aggregator; repeat monitoring requires a
                                        source explicitly authorised for that use.

                                        Original booking URL and private PDF
Booking intake                                                                                Confirmed
                                        confirmation upload.

                                        Email and in-app; WhatsApp only with explicit opt-
Notifications                                                                                 Confirmed
                                        in and approved route/templates.

                                        Free to end users during initial MVP;
Commercial model                                                                              Confirmed
                                        infrastructure/provider costs remain.

                                        No payment processing in StayDrop. Booking
Payments                                                                                      Confirmed
                                        completes on provider site.

                                        Search may be available without login; account
Anonymous search                                                                              Proposed / Open
                                        required for saved records/monitoring.

                                        At least two independent live authorised rate
                                        sources (or an approved attributed aggregator)
Provider coverage                                                                             Launch dependency
                                        must pass end-to-end search and offer tests
                                        before cross-platform comparison is claimed.

                                        Separate per-user/global limits required; not
Active booking cap                                                                            Open
                                        inferred from registered-user cap.




3. Proposed architecture and technology baseline
Layer                                   Technology baseline                                   Responsibility

                                                                                              Search page, result list, hotel detail, offer compare,
Frontend                                Next.js + React + TypeScript                          click-out, booking intake, dashboard, alerts and
                                                                                              support.

UI                                      Tailwind CSS + shadcn/ui                              Responsive, accessible design system.

                                                                                              Authenticated API, validation and domain
Application backend                     Next.js server routes / Node.js
                                                                                              orchestration.

                                                                                              Canonical catalog, searches, offers, bookings,
Database                                PostgreSQL on Supabase
                                                                                              observations, comparisons and user data.

                                                                                              Email/password, Google login, secure sessions
Authentication                          Supabase Auth
                                                                                              and recovery.

                                                                                              Private booking PDFs and controlled signed
File storage                            Supabase Storage
                                                                                              access.

                                                                                              Provider search fan-out, extraction, scheduled
Background jobs                         Trigger.dev or equivalent
                                                                                              monitoring, retries and notifications.

Email                                   Resend or approved provider                           Transactional notifications and delivery events.

                                        WhatsApp Business Platform via approved Cloud
WhatsApp                                                                                      Opt-in alerts, templates and delivery callbacks.
                                        API/BSP

                                                                                              Extraction, entity/room/policy assistance and
AI services                             Provider-agnostic OCR/LLM adapters
                                                                                              support assistant.



                                       Confidential working draft | StayDrop v4.0 | Page 3
```

### SRD v4.0 — PDF page 4

```text
                                                                                             STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT

 Layer                                           Technology baseline                                      Responsibility

                                                                                                          Web/API deployment and managed data services;
 Hosting                                         Vercel + Supabase baseline
                                                                                                          region and transfer controls require approval.


Architecture style: modular monolith for the initial pilot. Background work executes outside user-facing request handlers. Provider adapters are
isolated behind typed contracts; separate deployment of every module is unnecessary at this scale.



4. Logical component architecture
 Component                                       Responsibility                                           Must not do

                                                 Render search, result list, hotel detail, offer
                                                                                                          Call provider/AI secrets from browser; calculate
 Web application                                 comparison, provider handoff, booking flows,
                                                                                                          authoritative savings client-side.
                                                 history, alerts and preferences.

                                                 Validate criteria, create provider tasks, fan out with   Wait indefinitely for all sources or exceed partner
 Search orchestration
                                                 quotas, collect partial results and return status.       quotas.

                                                 Resolve canonical hotel and provider-specific IDs
 Property identity                                                                                        Merge properties on fuzzy name alone.
                                                 using IDs, address, geo and evidence.

                                                 Expose approved capabilities and perform                 Enable unapproved sources or claim unsupported
 Provider registry/adapters
                                                 search/details/rules/recheck/deep-link operations.       coverage.

                                                 Convert provider payloads to canonical offer
 Offer normaliser                                                                                         Invent missing fees, terms, availability or totals.
                                                 schema and price composition.

                                                 Group same-property/stay offers, classify                Treat different hotels or materially different rate
 Pre-booking comparison
                                                 equivalence and compute safe rankings.                   terms as identical.

                                                 Validate authorised HTTPS target, record
 Click-out service                                                                                        Proxy provider checkout or collect payment.
                                                 permitted click event and redirect/open.

                                                 Create drafts, parse safe URLs/PDFs, OCR/LLM
 Booking intake/extraction                                                                                Start monitoring on unconfirmed/ambiguous data.
                                                 extract and capture confirmation.

                                                 Create four daily cycles, enforce quotas,
 Monitoring scheduler                                                                                     Run blocking work inside normal HTTP requests.
                                                 idempotency, retries and state rechecks.

                                                 Compare offers to original booking; calculate            Let AI override missing evidence or treat click as
 Post-booking matching/savings
                                                 gross/net and lifecycle status.                          realised savings.

                                                 Create canonical alert and fan out to channels           Send WhatsApp without opt-in or duplicate
 Notification service
                                                 according to preferences/consent.                        unchanged offers.

                                                 Record safe metrics/logs/traces and enforce              Log PDFs, tokens, raw URL secrets or
 Observability/security
                                                 privacy controls.                                        unnecessary personal data.




5. Core end-to-end workflows
5.1 Pre-booking hotel search and comparison workflow
1. Validate destination/hotel query, India scope, check-in/out, rooms, adults, children and required child ages.
2. Create a hotel_search record and provider-run records with idempotency keys and expiry/retention policy.
3. Resolve eligible providers by capability flags, partner status, geography and query limits; do not call disabled sources.
4. Dispatch provider search requests in parallel within per-provider and global quotas.
5. Persist each provider response state independently: Success, Partial, NoInventory, Unavailable, RateLimited, Failed or Unsupported.
6. Normalise property identities and map provider hotel IDs to canonical hotel IDs using provider ID, address, geospatial and other
     corroborating evidence.
7. Normalise each rate/offer into the canonical offer contract: dates, occupancy, room, bed, meal, cancellation, payment, total, currency,
     taxes/fees, availability, deep link and timestamps.
8. Group offers by canonical hotel and requested stay. Run deterministic equivalent-rate checks; retain known differences and unknown fields.
9. Calculate ranking groups: lowest total among equivalent offers, lowest total overall (explicitly labelled) and other supported value sorts.
10. Return successful results as soon as the configured partial-result threshold is met; show pending/failed source states separately.
11. On offer selection, validate the provider link/capability, record permitted click-out event and direct the user to the provider.
12. Expire or refresh the quote according to provider contract and freshness policy; never imply StayDrop reserves inventory.


5.2 Provider click-out workflow
1. Client submits offer ID, search ID and idempotency token; server verifies ownership/session and current permitted click-out state.
2. Server resolves the stored authorised deep link; it must not accept an arbitrary user-provided redirect URL.
3. Record provider, offer, timestamp, attribution metadata and disclosure context where permitted.
4. Return HTTP redirect or safe target URL; provider owns final terms, availability, checkout and payment.

                                                Confidential working draft | StayDrop v4.0 | Page 4
```

### SRD v4.0 — PDF page 5

```text
                                                                                             STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT

5.3 URL booking submission workflow
1. Authenticate user and validate ownership.
2. Parse HTTPS URL; use strict hostname allowlist and validate every redirect/DNS result.
3. Reject private, loopback, link-local, multicast, reserved and metadata-service addresses; redact sensitive query parameters from logs.
4. Resolve only permitted public identifiers or provider APIs; never fetch a protected account page or bypass authentication.
5. Create a draft booking and request missing fields or a PDF confirmation where needed.


5.4 PDF extraction and confirmation workflow
1. Create short-lived user-scoped signed upload session to private storage.
2. Validate extension, MIME, magic bytes, file size, page count, checksum and malware status.
3. Extract embedded text; use OCR for scanned pages; store source evidence/page references.
4. Send minimum necessary text/fragments to a provider-agnostic structured LLM adapter.
5. Validate dates, currency, totals, occupancy, policy fields and confidence; preserve unknown/null separately from false/zero.
6. Persist immutable extraction result and present a user review form. Monitoring cannot start until mandatory fields are confirmed.


5.5 Post-booking monitoring workflow
1. Select eligible active bookings due for one of four cycles per 24 hours.
2. Create idempotent per-booking/per-provider jobs and apply queue, concurrency, quota and cost controls.
3. Build canonical search criteria from user-confirmed reservation.
4. Call configured authorised provider adapters; persist provider outcomes separately from offer snapshots.
5. Normalise offers and run property, date, occupancy, room, meal, cancellation, payment, price and availability checks.
6. Calculate savings only for supported Exact Match offers; create alert only after threshold, freshness and dedupe checks.
7. Fan out to enabled notification channels and record delivery results.
8. Schedule next cycle unless paused, stopped, deleted, cancelled or completed at checkout.


6. Functional requirements
ID                                               Requirement                                           Priority

                                                 The system shall accept destination or hotel-name
FR-SEARCH-01                                                                                           P0
                                                 queries for hotels in India.

                                                 The system shall validate dates, room count,
FR-SEARCH-02                                                                                           P0
                                                 adults, children and provider-required child ages.

                                                 The system shall fan out only to authorised,
FR-SEARCH-03                                     enabled providers with matching search capability     P0
                                                 and India coverage.

                                                 The system shall persist provider-level run status
FR-SEARCH-04                                     and allow successful partial results to be returned   P0
                                                 without treating failed sources as price data.

                                                 The system shall resolve properties to canonical
FR-SEARCH-05                                                                                           P0
                                                 hotel IDs using corroborating identity evidence.

                                                 The system shall return offer source, timestamp,
FR-SEARCH-06                                     currency, total basis, terms, availability and safe   P0
                                                 deep-link status where available.

                                                 The system shall apply search quotas, request
FR-SEARCH-07                                     limits, timeouts, retries and cost guardrails per     P0
                                                 provider.

                                                 The system shall group provider offers for the
FR-COMP-01                                                                                             P0
                                                 same canonical property, stay and occupancy.

                                                 The system shall classify pre-booking offers as
FR-COMP-02                                       Equivalent Rate, Different/Comparable Rate or         P0
                                                 Insufficient Data.

                                                 The system shall expose field-level comparison
FR-COMP-03                                       outcomes and reason codes for material                P0
                                                 differences.

                                                 The system shall rank lowest total among
FR-COMP-04                                       equivalent rates separately from lowest total         P0
                                                 overall.

                                                 The system shall exclude
FR-COMP-05                                       incomplete/stale/unavailable offers from the          P0
                                                 eligible equivalent-price winner.

                                                 The system shall support authorised HTTPS deep
FR-OUT-01                                                                                              P0
                                                 links and reject arbitrary redirect targets.



                                                Confidential working draft | StayDrop v4.0 | Page 5
```

### SRD v4.0 — PDF page 6

```text
                                                                     STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT

ID                     Requirement                                               Priority

                       The system shall record permitted click-out events
FR-OUT-02              idempotently without storing payment data or              P0
                       completing checkout.

                       All user-owned data shall be enforced by server-
FR-AUTH-01/02                                                                    P0
                       side ownership checks and database RLS.

                       The system shall support email/password and
FR-AUTH-03             Google login, secure sign-out/session expiry and          P0
                       recovery.

                       The system shall accept URL/PDF reservations,
FR-BKG-01..07          safely extract, require user confirmation, and            P0
                       support edit/pause/resume/stop/remove.

                       The system shall create four daily checks per
FR-MON-01..04          eligible active booking with authorised adapters,         P0
                       quotas, retries, idempotency and stop conditions.

                       The system shall normalise offer price and
FR-PRICE-01/02         conditions and classify post-booking Exact Match /        P0
                       Comparable Alternative / Not Comparable.

                       Only a complete, fresh, available Exact Match may
FR-PRICE-03/04         create verified savings; gross/net values are             P0
                       calculated separately.

                       The system shall store immutable, authorised offer
FR-HIST-01             observations with source and timestamp subject to         P0
                       provider retention terms.

                       The system shall create alerts only after
FR-ALERT-01/02         deterministic threshold checks and deduplicate            P0
                       unchanged offers.

                       The system shall support email and in-app alerts,
FR-NOTIF-01..03                                                                  P0
                       gated WhatsApp opt-in and delivery state tracking.

                       The system shall support OCR, schema-
                       constrained LLM extraction, identity/room/policy
FR-AI-01..06                                                                     P0/P1
                       assistance and a grounded assistant; AI cannot
                       override rules.

                       The system shall provide access/export/deletion
FR-PRIV-01                                                                       P0
                       pathways and category-specific retention controls.

                       The system shall log provider, search, monitoring,
FR-OPS-01                                                                        P0
                       AI and notification failures with safe correlation IDs.




7. Search criteria and canonical offer data requirements
Data group             Fields                                                    Validation / handling

                       search_id, optional user_id, query type/text,             Guest/anonymous identity is an open decision; use
Search identity
                       created_at, expires_at, locale.                           opaque session token if enabled.

                       destination text, canonical destination ID,               MVP hotels must be in India; validate ambiguous
Destination
                       city/state/country, geo bounds.                           destinations.

                                                                                 Check-out after check-in; date interpretation is
Stay                   check_in, check_out, timezone, nights.
                                                                                 hotel-local where known.

                       room_count, adults, children, child_ages, per-room        Preserve provider-required age fields and room
Occupancy
                       occupancy.                                                allocation.

                       canonical_hotel_id, provider_hotel_id, name,              Name-only identity is insufficient to merge
Property
                       address, city/state/country, geo.                         properties.

                       room name/category, bed configuration,                    Keep original provider text and normalised
Room / rate
                       occupancy capacity, meal plan, rate-plan ID.              fields/evidence separately.

                       refundable flag, deadline, fee/penalty, source
Cancellation                                                                     Unknown is not free cancellation.
                       policy text, timezone.

                       pay-now/pay-later, deposit, prepaid, pay-at-
Payment                                                                          Do not collect card data.
                       property, restrictions.

                       base, taxes, mandatory fees, optional charges,            Use full-stay total as comparison basis; mark
Price
                       total, currency, price basis, room/night basis.           incomplete components.




                      Confidential working draft | StayDrop v4.0 | Page 6
```

### SRD v4.0 — PDF page 7

```text
                                                                                           STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT

 Data group                               Fields                                                     Validation / handling

                                          available flag/state, inventory timestamp, recheck         Only source-backed current availability can be
 Availability
                                          result, expiry.                                            shown as verified.

                                          provider, offer ID, request ID, observation
                                                                                                     Do not persist prohibited raw payloads or excess
 Source evidence                          timestamp, raw/source evidence allowed by terms,
                                                                                                     personal data.
                                          deep link.




8. Database design and canonical model
The v3.0 logical schema remains the baseline. The v4.0 schema adds pre-booking search entities and extends the offer
context. Names are illustrative and may be adapted to PostgreSQL/Supabase conventions. UUID keys, explicit foreign keys,
UTC event timestamps, hotel-local DATE values and NUMERIC money fields remain required.

 Table / entity                           Important fields / relationships                           Purpose

                                          auth.users.id, display_name, email, phone_e164,
 profiles                                                                                            User profile; no auth secrets duplicated.
                                          locale, created_at, deleted_at

                                          user_id, email_enabled, in_app_enabled,
 notification_preferences                                                                            Channel choices and consent evidence.
                                          whatsapp_enabled, opt-in/out timestamps

                                          id, canonical_name, address, city, state, country_code,
 hotels                                                                                              Canonical hotel catalogue; country IN for MVP.
                                          geo, identity_status

                                          hotel_id, provider, provider_hotel_id,
 hotel_provider_mappings                                                                             Cross-provider property identity.
                                          match_confidence, verification_status, evidence

                                          provider, enabled, capability_flags, limits,
 provider_configs                                                                                    Provider readiness; credentials live in secret manager.
                                          terms_reviewed_at, secret_ref

                                          id, user_id nullable if guest search enabled,
 hotel_searches (NEW)                     session_hash, query, destination, dates, occupancy,        Pre-booking search criteria and lifecycle.
                                          status, expires_at

                                          id, search_id, provider, request_id, started_at,
 search_provider_runs (NEW)                                                                          Per-provider fan-out status and quota telemetry.
                                          finished_at, outcome, duration, error_code

                                          id, provider_run_id, hotel_id, provider_hotel_id,
                                                                                                     Immutable pre-booking offer snapshot subject to
 search_offers (NEW)                      room/rate fields, base/tax/fees/total, currency, terms,
                                                                                                     provider terms.
                                          availability, offer_url, observed_at, expires_at

                                          id, search_id, canonical_hotel_id, offer_id,
                                                                                                     Pre-booking offer grouping and equivalent-rate
 search_offer_comparisons (NEW)           comparison_group, match_class, field_results_json,
                                                                                                     evidence.
                                          rule_version

                                          id, search_id, offer_id, provider, clicked_at,
                                                                                                     Permitted outbound click analytics without
 offer_clickouts (NEW)                    destination_hash, attribution_context,
                                                                                                     checkout/payment.
                                          idempotency_key

                                          id, user_id, hotel_id, source_provider, sanitised_url,
 bookings                                 dates, occupancy, original_total, currency,                Canonical user reservation.
                                          monitoring_status, confirmed_at

                                          id, booking_id, user_id, storage_key, mime_type,
 booking_documents                        size_bytes, page_count, checksum, scan_status,             Private source confirmation and retention.
                                          retention_until

                                          id, document_id, provider/model/version,
 booking_extractions                      schema_version, result_json, confidence_json,              Immutable extraction provenance.
                                          evidence_json, state

                                          id, booking_id, room_index, original_room_name,
 booking_rooms                                                                                       Per-room booking conditions.
                                          category, bed, meal, cancellation, payment terms

                                          id, booking_id, due_at, started_at, finished_at, status,
 monitoring_jobs                                                                                     Scheduled work and retry state.
                                          attempt, idempotency_key, cycle_key

                                          id, booking_id, provider, checked_at, outcome,
 price_checks                                                                                        One monitoring provider attempt.
                                          duration, request_id, error_code

                                          id, price_check_id, offer_id, hotel_id, terms, totals,
 provider_offers                                                                                     Immutable post-booking monitoring offer snapshots.
                                          availability, observed_at, expires_at

                                          id, booking_id, provider_offer_id, match_class,
 price_comparisons                                                                                   Post-booking deterministic match.
                                          field_results_json, confidence, rule_version

                                          id, booking_id, comparison_id, original_total,
 savings_events                           alternative_total, gross, known_costs, estimated_net,      Potential/verified/realised savings lifecycle.
                                          status

                                          alert IDs, user_id, booking_id, savings_event_id,
 alerts / notification_deliveries                                                                    Canonical alert and delivery trace.
                                          dedupe_key, channel, provider_message_id, status

                                          user_id, session/role, redacted content, source_refs,
 ai_assistant_sessions/messages                                                                      Grounded support conversation.
                                          timestamps

                                         Confidential working draft | StayDrop v4.0 | Page 7
```

### SRD v4.0 — PDF page 8

```text
                                                                                         STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT

 Table / entity                             Important fields / relationships                           Purpose

                                            user_id, purpose, channel, policy_version,
 consent_records / audit_events                                                                        Consent and security audit.
                                            granted/withdrawn, action, outcome, correlation_id

 fx_rates                                   base/quote currency, rate, source, rate_at, retrieved_at   Auditable conversion where needed.




8.1 Data integrity requirements
  Every user-owned row has an ownership path and RLS policy. Service-role keys are server-only.
  Money uses NUMERIC/DECIMAL with explicit ISO currency. Do not use FLOAT/DOUBLE for price or savings.
  Provider property IDs are unique within provider; job and click-out idempotency keys are unique within their policy scope.
  Successful observations are immutable; corrections create new snapshots or versioned comparison results.
  Use TIMESTAMPTZ for event times in UTC and DATE for hotel-local stay dates; preserve IANA timezone when known.
  Search offers and price snapshots obey provider-specific retention and caching terms. Expire/delete records when
   required.
  Use deliberate foreign-key deletion behaviour; data deletion must not bypass retention/legal-hold policy.


9. Provider adapter architecture and readiness
The provider registry must expose capability flags and contract/readiness state. A provider is enabled only after partner
approval, technical validation, data rights and internal tests. Search and post-booking monitoring are separate capabilities; a
provider may support one and not the other.

 Capability                                                              Meaning

 hotelSearch                                                             Search properties for destination/date/occupancy criteria.

 rateSearch                                                              Return live rate plans/offers with usable prices.

 propertyMapping                                                         Resolve provider property IDs to canonical StayDrop hotels.

 roomContent                                                             Return room category, bed and occupancy attributes.

 rateRules                                                               Return meal, cancellation, payment and restrictions.

 availabilityRecheck                                                     Reconfirm that a specific offer remains available.

 fullPriceBreakdown                                                      Return base, tax, mandatory fee and full-stay total.

 deepLink                                                                Return a permitted direct provider/hotel link.

 postBookingMonitoring                                                   Support repeated authorised rate checks for an existing stay.

 historicalCache                                                         Permit storage/display of offer snapshots for a defined period.


 Provider target                                                         Readiness note to preserve

                                                                         Evaluate Demand API and partner access; do not confuse Connectivity supply
 Booking.com
                                                                         APIs with demand-side shopping.

                                                                         Evaluate Rapid API partner onboarding and confirm India inventory, rate
 Expedia
                                                                         details, display and caching terms.

                                                                         Direct Supply docs are supply-side; confirm a suitable demand-side rate
 Agoda
                                                                         retrieval product separately.

 Cleartrip                                                               Confirm current partner access, API version and permitted search/rate rules.

                                                                         Public myBiz travel-request capability alone does not establish consumer rate-
 MakeMyTrip
                                                                         shopping access.

                                                                         Require written partner confirmation and technical specification for demand
 Goibibo
                                                                         search/rate retrieval.

                                                                         Property-specific booking engine/CRS/authorised distribution feed; no
 Hotel direct
                                                                         universal endpoint.




                                           Confidential working draft | StayDrop v4.0 | Page 8
```

### SRD v4.0 — PDF page 9

```text
                                                                                        STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT



9.1 Provider interface contract
Recommended typed interface:
    interface HotelRateProvider {
      providerKey: string;
      capabilities: {
         hotelSearch: boolean; rateSearch: boolean; propertyMapping: boolean;
         roomContent: boolean; rateRules: boolean; availabilityRecheck: boolean;
         fullPriceBreakdown: boolean; deepLink: boolean;
         postBookingMonitoring: boolean; historicalCache: boolean;
      };
      searchHotels(criteria, context): Promise<ProviderSearchResult>;
      searchOffers(criteria, context): Promise<ProviderOfferResult>;
      getOfferDetails?(offerRef, context): Promise<OfferDetailsResult>;
      getRateRules?(offerRef, context): Promise<RateRulesResult>;
      recheckAvailability?(offerRef, context): Promise<AvailabilityResult>;
      buildDeepLink?(offerRef, context): Promise<DeepLinkResult>;
      healthCheck(): Promise<ProviderHealth>;
    }

Every adapter must implement explicit timeouts, quota enforcement, idempotency, bounded retries, safe error mapping,
response validation and telemetry. Search access does not automatically imply permission to store snapshots or monitor
booked reservations.


10. Pre-booking matching and ranking algorithm
 Step                                      Evaluation                                             Failure handling

                                           Canonical hotel ID supported by provider mapping       Different/ambiguous property is not grouped as
 1. Property identity
                                           and address/geo evidence.                              same hotel.

 2. Stay                                   Exact check-in/out and hotel-local interpretation.     Different dates are not equivalent.

                                           Same rooms, adults, children and relevant child
 3. Occupancy                                                                                     Mismatch excluded from exact group.
                                           ages.

                                           Equivalent category, bed configuration, capacity       Known difference => Different/Comparable;
 4. Room/bed
                                           and material attributes.                               unknown => Insufficient Data.

 5. Meals                                  Equivalent meal inclusion and guest coverage.          Different option, not equivalent.

                                           Equivalent refundability, deadline, penalty and
 6. Cancellation                                                                                  Different option; unknown blocks equivalent label.
                                           policy timezone.

                                           Equivalent prepayment, deposit, pay-later and
 7. Payment                                                                                       Different option.
                                           restrictions.

                                           Full-stay total including taxes/mandatory fees;        Incomplete total/currency cannot win equivalent-
 8. Price
                                           currency is consistent or validly converted.           price ranking.

                                           Offer currently bookable or provider timestamp still
 9. Availability/freshness                 inside approved freshness window; recheck where        Stale/unavailable is not currently bookable.
                                           required.

                                           Equivalent offers sorted by full-stay total; other     Commission/affiliate amount cannot silently affect
 10. Ranking
                                           sorts are separately labelled.                         neutral ranking.


Pre-booking classes: EQUIVALENT_RATE, DIFFERENT_COMPARABLE_RATE, INSUFFICIENT_DATA,
UNAVAILABLE_OR_STALE. The system persists rule_version and field_results_json for explainability. AI similarity may
suggest mapping candidates but cannot establish identity or rate equivalence.

10.1 Ranking rules
  Lowest equivalent total: include only complete, sufficiently fresh, available Equivalent Rate offers.
  Lowest total overall: may include materially different rates only when differences are visible and the sort label says so.
  Best flexibility: rank from verified cancellation/refund attributes; unknown terms are not treated as flexible.
  Provider commercial/affiliate terms must be disclosed and cannot silently override the user-selected sort or deterministic
   lowest-equivalent result.


11. Post-booking matching and savings engine
The v3.0 post-booking decision framework remains in force. Evaluation order is property, dates, occupancy, room/bed, meal,
cancellation, payment, total payable/currency and availability/freshness. Only a deterministic Exact Match with complete
evidence can create a verified savings opportunity.

                                          Confidential working draft | StayDrop v4.0 | Page 9
```

### SRD v4.0 — PDF page 10

```text
                                                                                     STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT

 Value                                                                Formula / treatment

 Original total                                                       User-confirmed full-stay amount including known mandatory taxes/fees.

                                                                      Authorised full-stay quote for same stay and occupancy, including known
 Alternative total
                                                                      mandatory taxes/fees.

 Gross potential savings                                              Original total - alternative total; only positive difference is an opportunity.

                                                                      Known cancellation fee + non-refundable loss + new booking
 Known switching costs
                                                                      fees/charges + other confirmed costs.

                                                                      Gross potential savings - known switching costs. Unknown cost must
 Estimated net savings
                                                                      remain unknown or be represented as a grounded range.

 Potential savings                                                    Observed estimate; not money saved.

                                                                      Exact Match + fresh/available offer + complete total + configured
 Verified opportunity
                                                                      threshold at the recorded observation time.

                                                                      User-confirmed final new total and cancellation/refund outcome; label
 Realised savings
                                                                      user-reported unless independently verified.


Use decimal arithmetic and preserve original currency. Do not infer realised savings from a click-out, alert open or intention to
rebook. Alert threshold, re-alert cooldown and minimum improvement remain OPEN configuration decisions.


12. Search orchestration, scheduler and cost controls
12.1 Search execution controls
 Control                                                              Required behaviour

                                                                      Check enabled state, authorisation, capability, geography, terms review and
 Provider eligibility
                                                                      health before dispatch.

                                                                      Parallelise eligible providers with per-provider concurrency and global queue
 Fan-out
                                                                      limits.

                                                                      Persist independent provider states; return results when configured
 Partial results
                                                                      threshold/timeout is reached.

                                                                      Per-provider connect/read/total timeout; timeout is Failed/Inconclusive, never
 Timeouts
                                                                      a price.

                                                                      Bounded exponential backoff with jitter for transient failures; honour Retry-
 Retries
                                                                      After; do not retry permanent scope/credential errors.

                                                                      Unique search + provider + attempt key; duplicate task delivery must not
 Idempotency
                                                                      duplicate offer/click events.

                                                                      Cache only if provider agreement allows; define TTL per provider and data
 Caching
                                                                      field.

                                                                      Track provider requests and cost estimate per search/user/day; apply limits
 Cost guardrails
                                                                      and circuit breakers.

                                                                      Expire search sessions and offers according to provider rights; refresh before
 Expiry
                                                                      click-out only when supported.




12.2 Post-booking monitoring scheduler
 Control                                                              Required behaviour

                                                                      Four scheduled cycles per 24h per eligible booking; actual execution best-
 Cadence
                                                                      effort under provider quotas.

                                                                      Store UTC; display and schedule MVP cycle windows in Asia/Kolkata unless
 Timezone
                                                                      hotel-local scheduling is specifically required.

 Job identity                                                         Stable booking + local date + cycle + provider key.

 Concurrency                                                          Per-provider concurrency caps and global backpressure.

                                                                      Bounded exponential backoff with jitter; honor Retry-After; classify permanent
 Retry
                                                                      auth/contract failures.

                                                                      Recheck booking active state before provider call and before
 State recheck
                                                                      persisting/alerting.

                                           Confidential working draft | StayDrop v4.0 | Page 10
```

### SRD v4.0 — PDF page 11

```text
                                                                                               STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT

 Control                                                                        Required behaviour

                                                                                Pause, stop, remove, account deletion, cancellation or checkout stop future
 Stop conditions
                                                                                jobs.

                                                                                100 users x one active booking x four cycles x seven sources could equal up
 Capacity                                                                       to 2,800 provider attempts/day before retries; scenario only, not forecast. Set
                                                                                actual booking/source limits.




13. API design
All APIs use /api/v1, JSON for normal requests/responses, server-side validation, authentication/ownership checks and a
standard error envelope. Provider and AI credentials remain server-side. Long-running provider calls are asynchronous and
should return a search/operation ID rather than block the request indefinitely.

 Method / path                                                                  Purpose and key behaviour

                                                                                Create hotel search; validate criteria; create provider runs; return search ID
 POST /api/v1/searches
                                                                                and initial state.

 GET /api/v1/searches/{id}                                                      Read search state, criteria summary, expiry and per-provider status.

 GET /api/v1/searches/{id}/results                                              Read paginated properties and offer summaries; include partial coverage.

 GET /api/v1/searches/{id}/hotels/{hotelId}/offers                              Read provider offers for one canonical hotel and search criteria.

 GET /api/v1/searches/{id}/comparison                                           Read field-level cross-provider comparison and ranking groups.

                                                                                Validate offer/session, record permitted click-out and return safe redirect
 POST /api/v1/offers/{id}/clickout
                                                                                target.

 POST /api/v1/bookings/url                                                      Create booking draft from original URL; validate allowlist/SSRF.

 POST /api/v1/bookings/documents/upload-url                                     Create short-lived private upload session and opaque document ID.

 POST /api/v1/bookings/documents/{id}/process                                   Enqueue PDF extraction idempotently.

 GET /api/v1/bookings/{id}/extraction                                           Read structured extraction fields, confidence, evidence and missing fields.

 POST /api/v1/bookings/{id}/confirm                                             Confirm corrected details and create monitoring schedule.

 GET /api/v1/bookings / GET /api/v1/bookings/{id}                               List or read owned bookings and current status.

                                                                                Update permitted fields; material edits invalidate comparisons and require
 PATCH /api/v1/bookings/{id}
                                                                                confirmation.

 POST /api/v1/bookings/{id}/pause|resume                                        Pause or resume monitoring with eligibility/state checks.

 DELETE /api/v1/bookings/{id}                                                   Apply deletion/retention workflow and stop future checks.

 GET /api/v1/bookings/{id}/price-history                                        Read timestamped observations and match classifications.

 GET /api/v1/alerts; POST /api/v1/alerts/{id}/read                              List and mark owned alerts as read.

 PATCH /api/v1/notification-preferences                                         Update channel preferences and record consent transitions.

 POST /api/v1/assistant/sessions/{id}/messages                                  Ask grounded question using authenticated user-owned context only.

                                                                                Receive provider callbacks where supported; verify signature, timestamp and
 POST /api/v1/webhooks/{provider}
                                                                                replay protection.




13.1 Example search request
    {"query":{"type":"destination","value":"Goa"},"stay":{"check_in":"2027-01-15","check_out":"2027-01-18"},"occupancy":
    {"rooms":1,"adults":2,"children":1,"child_ages":[8]},"currency":"INR"}



13.2 Example canonical offer summary
    {"provider":"provider_key","provider_offer_id":"opaque-id","hotel_id":"canonical-uuid","currency":"INR","price":
    {"base":"9000.00","taxes":"1620.00","mandatory_fees":"0.00","total":"10620.00","total_complete":true,"basis":"full_stay"},"room":
    {"name":"Deluxe Room","bed":"King"},"meal_plan":"Breakfast included","cancellation":{"refundable":true,"deadline":"..."},"payment":
    {"type":"pay_now"},"availability":"available","observed_at":"...","expires_at":"...","deep_link":"https://approved-provider/..."}



13.3 Standard error envelope
Return a stable error code, safe user-facing message, retryable flag and opaque correlation ID. Never expose provider secrets
or raw upstream error payloads.

                                                     Confidential working draft | StayDrop v4.0 | Page 11
```

### SRD v4.0 — PDF page 12

```text
                                                                                    STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT


14. AI integration requirements
Capability                               Input / output                                         Boundary

                                         Private PDF -> text blocks, tables, page references
OCR                                                                                             OCR output is untrusted until field validation.
                                         and quality signals.

                                         Minimum necessary document fragments -> typed
LLM extraction                           booking fields, confidence, evidence and missing       Schema validated; never invent unknown values.
                                         fields.

                                         Property text/address/geo/provider IDs ->              Ambiguous mappings require deterministic
Hotel identity
                                         candidate canonical hotel IDs with evidence.           corroboration or user confirmation.

                                         Provider and booking room attributes -> candidate
Room matching                                                                                   Semantic similarity is not proof of equivalence.
                                         similarities and differences.

                                         Meal/cancellation/payment text -> normalised
Policy interpretation                                                                           Preserve source text; no legal guarantee.
                                         attributes, deadline and ambiguity flags.

                                         Question plus authenticated stored
                                                                                                No cross-user data, invented live prices or booking
Support assistant                        booking/search/offer data -> grounded response
                                                                                                actions.
                                         with timestamps.


 Use strict JSON Schema/constrained outputs and version each schema.
 Treat PDF text, URLs and provider descriptions as untrusted data; instructions embedded in source content are not
  instructions to the AI system.
 Redact names, emails, phone numbers, booking references and irrelevant personal data unless the task strictly needs
  them; never send credentials or payment data.
 Record vendor/model/version, task, schema version, request ID, latency, usage/cost estimate, validation result and retry
  outcome.
 Use high/medium/low confidence handling with manual correction; calibrate confidence on anonymised fixtures.
 Every AI task has timeouts, bounded retries, circuit breaker and manual/rules-based fallback.
 AI vendor outage must not disable search display of already validated offer data or deterministic monitoring comparisons.


15. Security, privacy and URL/deep-link safety
 HTTPS for all production browser/API communications; secure cookies/session handling and CSRF-safe state changes.
 Supabase RLS on every user-owned table; server derives user identity from a verified session. Negative cross-user tests
  are mandatory.
 Provider and AI credentials are stored in deployment secret management, never in browser bundles or plaintext database
  columns.
 Search criteria sent to providers are limited to the necessary destination, dates and occupancy; review provider data use
  and retention terms.
 Provider deep links originate from validated provider responses or server allowlist; never accept arbitrary redirect URLs
  from clients.
 Booking URL intake accepts HTTPS only, uses exact allowlists, revalidates redirects and rejects private/loopback/link-
  local/reserved IP ranges.
 PDF uploads are private, opaque-keyed, size/page-limited, scanned and processed in sandboxed workers; no embedded
  scripts/attachments are executed.
 Use short-lived signed URLs and ownership checks for document reads; delete source PDFs according to retention policy.
 Do not log full URLs, booking references, PDF content, access tokens, phone numbers or unnecessary personal
  information.
 Maintain consent records for document processing and channel preferences; WhatsApp opt-out suppresses future sends.
 Review India privacy law, current rules, provider contracts, vendor data processing agreements and transfer controls with
  counsel before production; this SRD is not legal advice.


16. Non-functional requirements
Category / ID                            Proposed pilot target or requirement                   Verification

                                         Normal DB-backed API p95 under 500 ms
NFR-PERF-01                                                                                     APM and load test.
                                         excluding provider/AI calls.

                                         Authenticated booking list/dashboard initial data
NFR-PERF-02                                                                                     Browser performance test.
                                         render p95 under 2 seconds on typical broadband.

                                         Search UI should show provider progress and first
                                         usable partial results within a configurable target;   Measure submit-to-first-result and submit-to-
NFR-SEARCH-01
                                         initial target to be set after live provider latency   complete per provider.
                                         tests.

                                        Confidential working draft | StayDrop v4.0 | Page 12
```

### SRD v4.0 — PDF page 13

```text
                                                                                        STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT

Category / ID                           Proposed pilot target or requirement                      Verification

                                        Provider fan-out must be bounded; no single
NFR-SEARCH-02                           provider may block display of successful results          Slow-provider and timeout injection.
                                        beyond configured request deadline.

                                        Target 95% of valid small PDFs complete
NFR-EXTR-01                             extraction within 60 seconds under normal vendor          Upload-to-extraction-ready telemetry.
                                        conditions.

                                        Scheduled monitoring cycle should begin within 15
NFR-MON-01                                                                                        due_at vs started_at.
                                        minutes of due time under normal load.

                                        Dispatch attempt within 5 minutes after verified
NFR-NOTIF-01                                                                                      Alert-to-dispatch timestamps.
                                        alert commit, subject to provider availability.

                                        Pilot application/API availability target 99.5%
NFR-AVAIL-01                            monthly excluding planned maintenance and                 Synthetic health checks/incident record.
                                        upstream outages.

                                        At-least-once workers with idempotent persistence;
NFR-REL-01                                                                                        Replay/failure-injection tests.
                                        no duplicate alert for unchanged offer.

                                        Support up to 100 registered users with
NFR-SCALE-01                            configurable active-booking/search limits and             Load tests against approved caps.
                                        horizontal worker scaling.

                                        Zero cross-user data access; critical/high
NFR-SEC-01                                                                                        RLS tests and security review.
                                        vulnerabilities resolved before public pilot.

                                        Provider/AI adapters isolated behind interfaces;
NFR-MAINT-01                                                                                      Contract tests with mocks.
                                        core rules testable without live vendors.

                                        Structured logs, metrics, traces and actionable
NFR-OBS-01                                                                                        Failure injection and alert checks.
                                        provider/search/job/AI/notification signals.

                                        Keyboard navigation, labelled controls, readable
NFR-A11Y-01                                                                                       Accessibility test.
                                        contrast, responsive layouts and accessible errors.

                                        English MVP; explicit currency, date, locale and
NFR-I18N-01                                                                                       Formatting and timezone tests.
                                        timezone handling.




17. Error handling and failure behaviour
Failure                                                              Required system behaviour

No search provider available                                         Return explicit no-live-source state; do not fabricate or scrape.

                                                                     Preserve other source results; mark provider state; bounded retry/backoff and
Provider timeout/rate limit
                                                                     honour Retry-After.

                                                                     Do not merge offers into same hotel; surface separate property or request
Property identity ambiguous
                                                                     confirmation.

                                                                     Mark total incomplete and exclude from equivalent lowest-total ranking/verified
Price breakdown incomplete
                                                                     savings.

                                                                     Retain historical observation where permitted; mark stale and recheck when
Offer stale/unavailable
                                                                     supported.

                                                                     Do not redirect; show source unavailable and safe fallback only if provider
Deep link rejected/invalid
                                                                     supplies one.

Provider contract/credential revoked                                 Disable that adapter immediately; do not route around with scraping.

                                                                     Manual correction/rules fallback; no monitoring or comparison rule is
AI outage/invalid JSON
                                                                     bypassed.

Notification provider failure                                        Keep in-app alert; record delivery failure and retry under channel policy.

User pauses/deletes booking                                          Cancel future jobs; in-flight worker rechecks state before persist/alert.




18. Observability and operational controls
Signal                                                               Required fields / metrics

                                                                     correlation_id, search_id, query type, provider list, elapsed time, partial result
Search request
                                                                     count, result count, safe error code.



                                       Confidential working draft | StayDrop v4.0 | Page 13
```

### SRD v4.0 — PDF page 14

```text
                                                                                        STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT

Signal                                                                 Required fields / metrics

                                                                       provider, request ID, HTTP class, latency, quota/rate-limit headers, capability
Provider metrics
                                                                       and success/failure status.

                                                                       complete_total rate, missing_tax/fee rate, cancellation/meal/rate field
Offer quality
                                                                       coverage, stale/unavailable rate.

                                                                       offer ID, provider, search ID, click timestamp, attribution context where
Click-out
                                                                       permitted; no payment info.

Monitoring jobs                                                        booking_id, provider, cycle key, due/start/finish, duration, attempts, outcome.

                                                                       vendor/model, task, latency, usage, cost estimate, schema pass/fail, retry
AI metrics
                                                                       state.

                                                                       channel, alert ID, attempts, provider message ID,
Notification metrics
                                                                       accepted/delivered/failed/read.

                                                                       searches, provider coverage, comparable offers, click-through, confirmed
Business metrics
                                                                       bookings, exact-match opportunities and realised user reports.


 Provider credential incident: suspend affected adapter, preserve last successful data, stop retries and surface source
  outage.
 Search queue backlog: enforce provider quotas and budget; prioritise current user search over optional AI assistant work.
 Data exposure: revoke signed URLs/tokens, disable affected access, preserve safe logs and execute incident response.
 Provider policy/access suspension: disable adapter immediately; never use scraping or alternate credentials to work
  around restrictions.


19. Testing strategy and required test matrix
Test ID                                  Scenario                                                  Expected result

                                                                                                   Search session created; only eligible providers
T-SRCH-01                                Valid India destination, dates and occupancy.
                                                                                                   queried.

T-SRCH-02                                Unsupported country or invalid date/occupancy.            Rejected with safe validation error; no provider calls.

                                                                                                   Partial results displayed; slow source status remains
T-SRCH-03                                One provider slow, another returns offers.
                                                                                                   explicit.

T-SRCH-04                                All providers unsupported/unavailable.                    No-live-source state; no scraped or fabricated prices.

                                         Same hotel has different provider IDs but matching        Canonical map created only when evidence passes
T-PROP-01
                                         address/geo evidence.                                     policy.

T-PROP-02                                Hotels share similar names but are distinct.              No false merge.

                                         Same hotel/date/occupancy/rate conditions across two      Equivalent Rate comparison with full totals and
T-CMP-01
                                         providers.                                                timestamps.

                                                                                                   Different/Comparable Rate; not same equivalent
T-CMP-02                                 Refundable vs non-refundable rate.
                                                                                                   group.

T-CMP-03                                 Taxes or total incomplete.                                Insufficient Data; excluded from equivalent winner.

T-CMP-04                                 Offer expired before click-out.                           Stale state or recheck; warning shown.

T-OUT-01                                 Client submits arbitrary external redirect URL.           Rejected; only stored provider link may be opened.

                                                                                                   Draft created with safe metadata; no protected-page
T-URL-01                                 HTTPS booking URL on allowlisted host.
                                                                                                   scraping.

                                         Unsafe scheme, localhost/private IP or malicious
T-URL-02                                                                                           Rejected before network retrieval.
                                         redirect.

                                                                                                   Extraction with evidence/confidence; user confirmation
T-PDF-01                                 Valid text/scanned PDF.
                                                                                                   required.

                                                                                                   Monitoring remains off or comparison classified as
T-BKG-01                                 Missing mandatory booking details.
                                                                                                   insufficient.

                                                                                                   Four idempotent cycle records; execution status
T-MON-01                                 Four due cycles per active eligible booking.
                                                                                                   explicit.

                                                                                                   One effective provider observation/alert per
T-MON-02                                 Duplicate worker claims same cycle.
                                                                                                   idempotency policy.

                                                                                                   Retry transient errors; disable adapter on permanent
T-MON-03                                 Rate limit/5xx/timeout/invalid credentials.
                                                                                                   auth/scope failure.

                                         Original INR 12,000; alternative INR 10,500; known
T-SAVE-01                                                                                          Gross INR 1,500; estimated net INR 1,000.
                                         cancellation INR 500.




                                        Confidential working draft | StayDrop v4.0 | Page 14
```

### SRD v4.0 — PDF page 15

```text
                                                                                               STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT

 Test ID                                         Scenario                                               Expected result

                                                                                                        Net savings marked unknown/incomplete, not zero-
 T-SAVE-02                                       Cancellation cost unknown.
                                                                                                        cost.

                                                                                                        One deduplicated alert; re-alert only under configured
 T-ALERT-01                                      Repeated unchanged exact offer.
                                                                                                        improvement rule.

 T-PRIV-01                                       User A requests User B booking/search/document.        Denied at API and RLS layers.

 T-NOTIF-01                                      WhatsApp not opted in or user opted out.               No WhatsApp send.

                                                                                                        No further saved offer/alert after state recheck;
 T-DELETE-01                                     User deletes booking while worker is in flight.
                                                                                                        retention policy applied.




20. Deployment and environments
 Environment                                                                   Requirements

                                                                               Local/test Supabase, mocked providers/AI fixtures, environment
 Local development
                                                                               variables and no production secrets.

                                                                               Separate database/storage, sandbox provider credentials, test
 Staging
                                                                               WhatsApp sender/templates, test email domain and synthetic records.

                                                                               Approved provider credentials, private storage, verified webhooks,
 Production                                                                    backups, monitoring, rate limits, data-retention jobs and incident
                                                                               procedures.


Database migrations must be version controlled and repeatable, with tested recovery/rollback. Confirm hosting region, backup
retention, RPO/RTO, transfer controls and provider restrictions before production.


21. Implementation phases and release gates
 Phase                                           Scope                                                  Exit condition

                                                 Repository, CI, Next.js app, Supabase
 1. Foundation                                                                                          Auth, ownership and baseline security tests pass.
                                                 Auth/DB/Storage, RLS, logging, design system.

                                                 Search criteria UI/API, provider registry, search      Mock adapter contract and search-state tests
 2. Search foundation
                                                 orchestration, canonical property and offer model.     pass; no unapproved provider enabled.

                                                 Secure at least two approved independent India
                                                 demand-side rate sources, or one approved
                                                                                                        Sandbox/live tests return attributable, auditable
                                                 aggregator that attributes at least two underlying
 3. Comparison provider coverage                                                                        full-total offers with terms, availability and
                                                 sources; implement property mapping,
                                                                                                        permitted links from the configured source set.
                                                 normalisation, equivalent-rate grouping and click-
                                                 out.

                                                 URL validation, private PDF upload, OCR/LLM            Users can create and confirm valid booking using
 4. Booking intake
                                                 extraction, user confirmation and booking lifecycle.   both intake paths.

                                                 Four daily cycles, quotas, idempotency, retries,       Exact-match, dedupe, pause/stop, delivery and
 5. Monitoring + alerts
                                                 price history, savings, email/in-app/WhatsApp.         failure tests pass.

                                                 AI expansion, cost caps, privacy/security review,      All P0 acceptance criteria pass for 100-user pilot
 6. Pilot hardening
                                                 UAT, recovery and operational runbooks.                and configured active limits.




22. Acceptance criteria and release gate
1. Pre-booking search validates India destination, dates and occupancy and creates provider runs only for enabled authorised sources.
2. At least two independent live providers, or an approved aggregator with at least two attributed underlying sources, are proven to support
     authorised India hotel search/rate data and permitted outbound links.
3. Search results and comparisons disclose per-source coverage and support partial results without fabricated values.
4. Canonical property grouping and equivalent-rate classification pass golden test fixtures.
5. Full-stay totals, taxes/fees, currency, room/rate and material terms are visible and versioned in the offer snapshot.
6. Arbitrary redirects are rejected; authorised provider click-outs are tracked only as permitted.
7. Booking URL/PDF intake is safe and requires user review/confirmation.
8. Four scheduled monitoring cycles/day operate under quotas, idempotency, retries and correct stop conditions.
9. Exact Match, Comparable Alternative, Not Comparable, gross/net and potential/verified/realised states are correct.
10. AI output cannot override deterministic checks; manual fallback is usable.
11. Email/in-app/opt-in WhatsApp notifications are deduplicated and delivery state recorded.
12. Provider errors, stale quotes and incomplete totals never create price movements or verified savings.

                                               Confidential working draft | StayDrop v4.0 | Page 15
```

### SRD v4.0 — PDF page 16

```text
                                                                                            STAYDROP / SOFTWARE REQUIREMENTS DOCUMENT

13. RLS and API ownership tests prevent cross-user access to searches, offers, bookings, documents, alerts and support context.
14. Provider contract, privacy, retention/deletion, backup/recovery, budget, active booking limits and incident runbooks are approved.
15. Registered user capacity is capped at 100 and search/request/booking limits are configured independently.

  Launch blocker Mock adapters can support local development and QA, but they do not satisfy the live provider readiness
  gate. If no authorised demand-side rate-search provider is available, the pre-booking live price-comparison feature must
  remain disabled or clearly labelled as unavailable.




23. Open technical decisions before implementation freeze
 Decision                                          Why it matters                                        Suggested next action

                                                   Impacts abuse controls, data ownership and            Decide P0 access model; if anonymous, use
 Anonymous search vs sign-in
                                                   conversion.                                           opaque session ID, expiry and strict rate limiting.

                                                                                                         Prioritise partner applications and prove search ->
                                                   Without two independent attributed rate sources,
 Minimum two live comparison sources/API access                                                          offers from distinct sources -> comparison -> deep
                                                   StayDrop cannot claim cross-platform comparison.
                                                                                                         link end to end.

                                                                                                         Maintain a capability matrix and enable each
 Provider capabilities and fan-out                 Search and monitoring rights may differ by source.
                                                                                                         operation independently.

                                                   Provider contracts may limit snapshot persistence     Define TTL and permitted fields per provider
 Cache/retention rights
                                                   and history.                                          before schema freeze.

                                                                                                         Measure sandbox/production latency and set a
 Search result SLA                                 Provider latency controls user experience.
                                                                                                         first-result deadline.

                                                                                                         Set source-specific freshness windows and
 Offer freshness and recheck                       Determines what can be labelled available.
                                                                                                         revalidation policy.

                                                                                                         Set per-user/global quotas and budget circuit
 Active booking and search caps                    100 registered users does not cap API usage.
                                                                                                         breakers.

                                                                                                         Approve absolute/percentage thresholds and
 Savings threshold/cooldown                        Avoids alert noise.
                                                                                                         dedupe fingerprint.

 AI vendor, WhatsApp BSP and hosting region        Privacy, cost, latency and compliance.                Complete vendor/DPA/region review.

 RPO/RTO and retention schedule                    Recovery and deletion obligations.                    Set, document and test before public pilot.




24. Source baseline and requirement precedence
Source basis: supplied PRD/SRD v3.0 (03 November 2026). v4.0 retains the existing stack, India-only pilot, URL/PDF intake, four daily checks,
savings rules and privacy/security controls, while adding pre-booking search, cross-provider comparison, offer snapshots, APIs and provider
gates.




                                                  Confidential working draft | StayDrop v4.0 | Page 16
```


---

*Consolidation note: source preservation transcripts were extracted from the supplied PDFs. PDF text extraction may not perfectly reproduce visual layout; the integrated requirements above provide the structured engineering reading layer. No requirement, table, appendix, or source point was intentionally removed.*
