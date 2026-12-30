# StayDrop — Technical Requirements Document (TRD)

**Document ID:** SD-TRD-001  
**Version:** 1.1 — Reconciled technical baseline incorporating owner-approved product and technical decisions  
**Date:** 29 December 2026  
**Status:** Technical and product decision baseline reconciled; provider access, minor safeguards, public-AI approval, operational thresholds and production-readiness decisions remain open  
**Product baseline:** StayDrop PRD/SRD v4.1, retaining compatible v3.0/v4.0 requirements  
**Target:** Hotels located in India; responsive web application; English MVP; up to 100 registered pilot users  
**Commercial model:** Free to end users during the initial MVP; infrastructure, AI, messaging and hotel-data provider costs may still apply

> **Document authority:** This TRD is the technical implementation authority for the owner-approved stack and records the product-owner decisions reconciled on 29 December 2026. It preserves the existing StayDrop repository and folder structure, adopts the five additional product decisions (guest search, all-ages eligibility subject to safeguards, public-AI gate, P1 conversational assistant and fixed IST monitoring windows), and keeps unconfirmed provider access and operational limits as open dependencies. It does not imply that any hotel provider has granted API access or that free hosting plans are suitable for production reliability.

## 1. Purpose

Define the implementable technical design for StayDrop's connected product domains, including guest/authenticated access and age-appropriate safeguards:

- **Search & Discovery:** anonymous guest or authenticated destination/hotel search, provider fan-out, canonical property mapping, offer normalisation, pre-booking comparison, ranking and authorised click-out.
- **Booking & Monitoring:** authenticated URL/PDF intake, mandatory manual entry/correction, gated extraction, user confirmation, scheduled provider checks, post-booking matching, savings calculation, history and alerts.
- **Trust & Safety:** under-18 account safeguards/consent where applicable, privacy controls and age-appropriate support.
- **Conversational Support:** grounded assistant over authenticated user data as a P1 capability.

The TRD complements rather than replaces the PRD (user outcomes and product commitments) or SRD (testable software requirements and system contracts). It translates those requirements into architecture, component boundaries, data responsibilities, API contracts, security controls, deployment and build sequence.

## 2. Design principles and mandatory constraints

1. Build a **modular monolith** for the initial 100-user pilot; do not introduce microservice-per-domain deployment without measured need.
2. Run provider calls, any approved OCR/LLM extraction, monitoring and notification work in background workers, not long-running web requests. Public AI/OCR/LLM requests remain disabled until a non-Gemini alternative provider is approved; manual booking entry/correction is mandatory.
3. Keep Search & Discovery logically separate from Booking & Monitoring while reusing provider adapters, canonical property identity, offer normalisation and deterministic comparison where contracts align.
4. Use only approved, documented provider capabilities. Enable search, offer details, rate rules, availability recheck, repeated monitoring and deep links independently.
5. Keep the UI/API honest about source coverage, partial results, freshness and unknown values.
6. Deterministic code—not AI—decides property/rate equivalence, verified availability and savings eligibility.
7. Never allow StayDrop to book, pay, cancel, modify or rebook for the user.
8. Enforce authenticated user ownership at API and database layers; isolate anonymous searches with short-lived opaque guest-session credentials and strict rate limits; keep secrets server-side.
9. Support all-ages account eligibility only through approved age-appropriate safeguards and any required parent/guardian consent.
10. Keep public AI disabled until a non-Gemini alternative provider is approved for the intended audience and data. Gemini is internal synthetic/redacted testing only; OpenAI/other providers are candidates, not approved fallbacks.
11. Preserve source evidence, timestamps, rule versions and auditability for comparison decisions.

## 3. Approved technology baseline and architecture

### 3.1 Owner-approved implementation stack

The following decisions were confirmed by the product owner on 29 December 2026. They supersede conflicting technology suggestions in the earlier SRD draft, while preserving compatible functional and security requirements.

| Layer | Approved baseline | Implementation rule |
|---|---|---|
| Existing repository | Preserve the current StayDrop codebase, repository structure and folder conventions | No rewrite or framework migration solely to match an earlier proposal. Audit the repository before changing existing modules. |
| Frontend | React + Vite + TypeScript | Retain current routing, build setup and working frontend modules. |
| UI and styling | Tailwind CSS (existing v4 baseline) and the existing component system; shadcn/ui may be retained where already used | Do not replace existing working components without a specific requirement. |
| Backend | Node.js + TypeScript | Preserve the existing server framework and working backend modules. Do not introduce a second API server or duplicate middleware without an architectural need. |
| Database | PostgreSQL hosted on Supabase | Supabase is the managed PostgreSQL host; do not create a second production database. |
| ORM and migrations | Prisma | Prisma schema and migrations are version-controlled. Use a pooled runtime connection where appropriate and a direct connection for schema migrations. |
| Authentication | Supabase Auth | Supabase Auth is the authoritative identity provider. Do not build a parallel password/JWT authentication system. Existing backend routes must validate Supabase-issued access tokens. |
| File storage | Supabase Storage | Private buckets for booking PDFs and derived documents; use short-lived signed upload/download URLs. |
| Validation | Zod | Validate HTTP inputs, environment variables and AI structured outputs at trust boundaries. |
| Background processing | Trigger.dev Free for initial development/testing and limited pilot | One central dispatcher schedules four daily monitoring cycles; idempotent child jobs perform provider checks and notifications; extraction runs only when the approved AI feature gate is enabled. |
| Frontend hosting | Cloudflare Pages Free | Host the built static React/Vite application. Do not place secrets in browser-exposed variables. |
| Backend hosting | Render Free | Host the Node.js API for development, demos and limited testing, with cold-start and ephemeral-filesystem constraints accepted. |
| Database/auth/storage hosting | Supabase Free | Use within published database, storage, egress, inactivity and backup limits. |
| Primary AI preference | Google Gemini API | Internal synthetic/appropriately redacted testing only. Public consumer requests are disabled under the owner decision; Gemini is not the public production provider. |
| Public AI alternative | Not approved | Public OCR/LLM requests stay disabled until a non-Gemini alternative provider is approved for consumer use, under-18 eligibility, relevant data categories, privacy, security and processing terms. |
| Secondary AI candidate | OpenAI API | May be evaluated, but is not an approved public fallback. No automatic failover or customer-data routing without separate approval. |
| Hotel inventory/rate sources | Provider-independent adapters | Provider names are targets only. Enable a source only after authorisation, terms review and end-to-end capability tests. |
| Email | Provider-neutral notification adapter; Resend remains a candidate from the source SRD | Final sender/provider selection, domain verification and deliverability tests remain open. |
| WhatsApp | WhatsApp Business Platform through an approved Cloud API/BSP | Requires explicit user opt-in, approved templates/route and delivery callback handling. BSP selection remains open. |
| Account audience | All ages, including users under 18 | Accounts for minors are allowed only after age-appropriate safeguards and any required guardian-consent workflow are designed, reviewed and implemented. |

**Preservation rule:** Existing working backend modules, frontend pages, utilities, API contracts and folder structure are retained unless they conflict with an approved requirement or a security control. Refactoring should be incremental. Before altering authentication, database access or deployment scripts, inventory the current implementation and document the migration path. Supabase Auth replaces the need for a second application-managed credential system; it does not require discarding unrelated working backend modules.

### 3.2 Logical architecture

```mermaid
flowchart TB
    U[Browser / Responsive Web UI] --> CF[Cloudflare Pages\nReact + Vite + TypeScript]
    CF -->|HTTPS + Supabase access token| API[Node.js + TypeScript API\nRender Free]
    CF -->|Auth session| SA[Supabase Auth]
    API --> AUTH[Supabase token verification\nOwnership and authorization]
    API --> Z[Zod request validation]
    API --> DOMAIN[Shared domain and service modules]
    DOMAIN --> PRISMA[Prisma data-access layer]
    PRISMA --> PG[(Supabase PostgreSQL)]
    API --> STORAGE[Supabase private Storage]
    TD[Trigger.dev scheduled dispatcher] --> TASKS[Trigger.dev background tasks]
    TASKS --> DOMAIN
    TASKS --> PRISMA
    DOMAIN --> SEARCH[Search and discovery]
    DOMAIN --> BOOK[Booking intake and lifecycle]
    DOMAIN --> COMP[Normalisation and deterministic comparison]
    DOMAIN --> MON[Monitoring and savings]
    DOMAIN --> NOTIFY[Notification service]
    SEARCH --> REG[Provider capability registry]
    REG --> ADAPT[Typed hotel-provider adapters]
    ADAPT --> HOTEL[Authorised hotel-data providers]
    BOOK --> AI[AI / OCR provider abstraction]
    AI --> GEM[Gemini API - selected preference; terms gate]
    AI -. optional .-> OAI[OpenAI API - secondary]
    NOTIFY --> EMAIL[Approved email provider]
    NOTIFY --> WA[Approved WhatsApp BSP]
    NOTIFY --> PG
```

This is a logical modular-monolith design. It does not require a separate deployable microservice for every domain. The web API and Trigger.dev tasks may execute in separate runtimes but must share typed contracts and domain/service code where practical. Background tasks must not depend on a Render request process remaining awake.

### 3.3 Runtime and deployment topology

| Runtime/service | Deployment | Responsibilities | State rules |
|---|---|---|---|
| Web frontend | Cloudflare Pages | Serve compiled SPA assets, client routing and browser UI | Static assets only; no API keys, service-role keys or provider secrets in client bundles. |
| Application API | Render Free web service | Authenticated HTTP API, Zod validation, orchestration and short request/response operations | Stateless. No durable local files or in-process scheduled jobs. Expect cold starts after idle periods. |
| Database | Supabase PostgreSQL | Canonical relational records, constraints, indexes and audit/event data | Persistent system of record; schema managed by Prisma migrations. |
| Authentication | Supabase Auth | Email/password, Google login if configured, sessions, recovery and token issuance | Do not store passwords or maintain a second source of identity. |
| File store | Supabase Storage | Private booking confirmations and controlled derived files | Opaque object keys, private buckets and signed URLs; storage quotas apply. |
| Background runtime | Trigger.dev Cloud | Central dispatcher, provider fan-out, OCR/LLM jobs, monitoring, retries and notifications | Durable job state and idempotency; no reliance on Render cron or a sleeping API process. |
| AI providers | Gemini API / optional OpenAI API | OCR-assisted extraction, structured extraction, interpretation and grounded support | Provider keys and prompts are server-side; log metadata, not customer content. |
| External integrations | Authorised OTA/aggregator APIs, email provider and WhatsApp BSP | Hotel rates, availability, deep links and notification delivery | Capability and contract gates must be passed before enablement. |

### 3.4 Free-tier constraints and operating assumptions

Free tiers are a development and limited-pilot cost strategy, not an uptime or production guarantee. Provider plans and quotas can change; verify them in each account before deployment and at every release gate. The following is a planning snapshot checked on 29 December 2026.

| Service | Relevant published free allowance/behaviour | Required StayDrop treatment |
|---|---|---|
| Cloudflare Pages | Static asset requests are free; Free plan has build and asset limits (currently 500 builds/month, one concurrent build, 20,000 files/site and 25 MiB per asset). Pages Functions consume Workers request quota. | Use Pages as a static frontend host; keep the API on Render. Avoid adding Pages Functions unless their separate quotas are deliberately modelled. |
| Render Free | Free web services spin down after 15 minutes without inbound traffic and take about one minute to wake; filesystem is ephemeral; 750 free instance hours are shared per workspace per month; no persistent disk or one-off jobs. | Use only for development/demo/limited pilot. Store no durable data locally; do not run scheduler or worker processes here. Cold-start latency must be visible and tested. |
| Supabase Free | Current published baseline includes 500 MB database, 1 GB file storage, 5 GB uncached egress plus 5 GB cached egress, 50,000 MAU; Free projects may pause after a week of low activity. Free plan does not include automatic database backups. | Enforce PDF size/page and retention limits, monitor storage/egress, test restore procedures and do not rely on free-plan inactivity behaviour for always-on monitoring. |
| Trigger.dev Free | Current published baseline includes $5 monthly usage credits, 20 concurrent runs, 10 schedules and one-day log retention. | Use one recurring dispatcher schedule; cap fan-out concurrency; implement external alerting/retention for essential non-sensitive operational metrics. Define a safe degraded state when credits or concurrency are exhausted. |
| Gemini API unpaid quota | Unpaid Services may use submitted prompts/responses to improve products and may be reviewed by humans under Google's stated terms. | Synthetic/redacted data only. Do not submit real booking PDFs or personal/confidential data using unpaid-tier requests. |
| Gemini API paid service | Paid Services terms state prompts/responses are not used to improve Google's products; limited logging may still occur for safety/legal purposes. | Use a billing-enabled Paid Service for real customer content only after terms, region, retention and data-processing review. Billing activation may change data terms for the project; verify the exact project/key plan. |
| OpenAI API | API data is not used to train models by default unless the customer opts in; abuse-monitoring logs may retain content for up to 30 days by default. Some approved retention controls may be available. | Use only after endpoint, logging, retention and data-processing review; do not describe API processing as zero-retention by default. |

**Operational implications:**

1. Render Free is not suitable for a user-facing service that promises immediate API response or uninterrupted availability. The first request after spin-down may incur a cold start.
2. Trigger.dev jobs must execute independently of the Render web process. Shared domain code may be imported by Trigger.dev tasks; task workers should connect to Supabase using secured server-side credentials.
3. Supabase Storage—not Render local disk—is the durable file store. Temporary processing files must be deleted and never treated as persistent.
4. Supabase Free does not provide the same backup/recovery assurances as paid plans. Before real customer bookings are accepted, establish tested encrypted backups and a documented recovery procedure.
5. Hotel provider APIs, Gemini/OpenAI paid requests, WhatsApp and email can incur charges even when the application hosts remain on free plans.
6. Never bypass free-tier restrictions with keep-alive pings, account rotation or other quota evasion. When a limit is reached, degrade safely, notify operations and avoid silently skipping or fabricating checks.

**Planning references (checked 29 December 2026):** [Cloudflare Pages pricing and limits](https://developers.cloudflare.com/pages/platform/limits/) · [Render Free services](https://render.com/docs/free) · [Supabase pricing](https://supabase.com/pricing) · [Supabase Free project pausing](https://supabase.com/docs/guides/platform/free-project-pausing) · [Trigger.dev pricing](https://trigger.dev/pricing) · [Gemini API additional terms](https://ai.google.dev/gemini-api/terms) · [OpenAI API data controls](https://developers.openai.com/api/docs/guides/your-data).

## 4. Module boundaries and responsibilities

| Module | Responsibilities | Data ownership |
|---|---|---|
| Identity & Access | Sign-up/sign-in, Google OAuth, sessions, recovery, profile, account deletion, age/safeguard and consent state | Profiles, auth mapping, account lifecycle and consent evidence |
| Guest Session | Issue/validate short-lived opaque guest credentials, enforce search/read scope, expiry and abuse limits | Guest sessions and ephemeral search ownership |
| Search API | Validate destination, dates, occupancy, currency and authenticated/guest request context | Search sessions and criteria |
| Search Orchestrator | Select eligible providers, fan-out, timeouts, partial aggregation, quotas and cost limits | Search provider runs |
| Provider Registry | Provider configuration, capability flags, authorisation/terms status, limits, health and secret references | Provider config and capability audit |
| Provider Adapters | Map canonical requests to provider APIs and provider responses to internal contracts | Provider-specific request/response metadata allowed by contract |
| Property Identity | Canonical hotel catalog, provider hotel ID mapping, address/geo evidence and verification state | Hotels and mappings |
| Offer Normaliser | Canonical money, room, meal, cancellation, payment, availability and source evidence | Immutable search/monitoring offer snapshots |
| Pre-booking Comparison | Field-level equivalence, label and ranking calculations | Comparison groups, reason codes and rule version |
| Click-out | Validate stored authorised URL, record idempotent event, redirect safely | Click-out event and attribution metadata |
| Booking Intake | Safe URL parsing, booking draft, document upload and manual correction | Booking draft and document metadata |
| Extraction | Embedded text/OCR, LLM schema extraction, confidence/evidence and validation | Immutable extraction runs |
| Monitoring | Four-cycle scheduler, per-provider attempt jobs, retries, state checks and history | Monitoring jobs and checks |
| Post-booking Comparison | Exact/alternative/not comparable and savings state | Price comparisons and opportunities |
| Notification | Consent-aware email/in-app/WhatsApp and delivery receipts | Alert and delivery events |
| Support Assistant | Grounded Q&A over authenticated user's saved records | Assistant session/message records |
| Observability/Admin | Safe logs, metrics, tracing, provider health, operational controls and audit events | Operational and audit data |

## 5. Runtime and data flows

### 5.1 Pre-booking search sequence

```mermaid
sequenceDiagram
    actor User
    participant UI as Web UI
    participant API as Search API
    participant DB as PostgreSQL
    participant Q as Trigger.dev Task Queue
    participant O as Orchestrator
    participant P as Provider Adapters
    participant C as Normaliser/Comparator
    User->>UI: Submit destination, dates, occupancy
    UI->>API: POST /api/v1/searches (Supabase token or guest-session credential)
    API->>API: Validate session scope, rate limits, India scope, dates and occupancy
    API->>DB: Create search + provider-run records
    API-->>UI: search_id + initial status (202)
    API->>Q: Trigger provider fan-out task
    Q->>O: Run provider fan-out task
    O->>DB: Resolve enabled/authorised provider capabilities
    par Eligible provider calls
      O->>P: Search provider A
      O->>P: Search provider B
    end
    P-->>O: Provider-level result/error states
    O->>C: Normalise offers + canonical property resolution
    C->>DB: Save snapshots and comparison outcomes
    UI->>API: Poll/read search results
    API-->>UI: Partial/complete results + coverage + freshness
```

Key controls: provider outcomes are independent; partial results are valid; unknown data remains unknown; failed sources do not become prices; results carry timestamps and source attribution.

### 5.2 Provider click-out

1. Client submits offer ID, search ID and idempotency token.
2. Server checks session/ownership, offer status, expiry and provider deep-link capability.
3. Server resolves the link stored with the authorised offer; it never accepts an arbitrary destination URL from the client.
4. Server records allowed attribution/click event and returns safe redirect/open response.
5. Provider owns inventory, final terms, checkout and payment.

### 5.3 Booking URL/PDF intake

1. Create draft and validate user ownership.
2. For URL: HTTPS allowlist, redirect/DNS/IP validation, sensitive parameter redaction; never access protected account pages.
3. For PDF: short-lived signed upload to a private bucket, extension/MIME/magic/size/page/checksum/malware checks.
4. Extract embedded text; OCR scanned pages; store page/evidence anchors.
5. Send minimum necessary content to provider-neutral LLM extraction interface.
6. Validate structured output against field schema and business rules; persist immutable extraction result and confidence/evidence/model version.
7. Show review/correction screen; mandatory fields require user confirmation before monitoring.

### 5.4 Monitoring sequence

```mermaid
sequenceDiagram
    participant D as Trigger.dev Dispatcher
    participant DB as Supabase PostgreSQL
    participant W as Trigger.dev Provider Task
    participant A as Provider Adapter
    participant M as Matcher/Savings Engine
    participant N as Notification Service
    D->>DB: Select confirmed active bookings due in this cycle
    D->>DB: Insert unique cycle records and child-job keys
    D->>W: Enqueue bounded idempotent provider tasks
    W->>DB: Recheck booking and provider eligibility
    W->>A: Request authorised rate check
    A-->>W: Offers or provider outcome
    W->>DB: Persist check and immutable offer snapshots
    W->>M: Evaluate property, stay, occupancy, terms, price and freshness
    M->>DB: Persist match, field reasons and savings state
    alt Verified opportunity passes threshold and dedupe
      M->>N: Create canonical alert event
      N->>DB: Persist channel delivery states
    else Not eligible / incomplete / stale
      M->>DB: Persist non-alert outcome
    end
    D->>DB: Record cycle outcome; recurring Trigger.dev schedule invokes the next cycle
```

Every cycle has a stable identity based on booking, IST monitoring date and cycle number; provider child tasks add provider identity. A repeated Trigger.dev delivery must not duplicate observations or alerts. State is rechecked before the provider request and before notification.

## 6. Canonical data model and persistence rules

### 6.1 Main entities

Use UUID primary keys, explicit foreign keys, UTC event timestamps, hotel-local date values for stay dates, and decimal/`NUMERIC` values for money. Suggested entities:

- `profiles`, `notification_preferences`, approved age/consent evidence where required
- `guest_sessions` (store only token hashes, expiry, revocation and rate-limit metadata)
- `hotels`, `hotel_provider_mappings`, `provider_configs`
- `hotel_searches` (exactly one authenticated owner or guest-session owner), `search_provider_runs`, `search_offers`, `search_offer_comparisons`, `offer_clickouts`
- `bookings`, `booking_documents`, `booking_extractions`, `booking_rooms`
- `monitoring_jobs`, `price_checks`, `provider_offers`, `price_comparisons`, `savings_opportunities`
- `alerts`, `notification_deliveries`
- `assistant_sessions`, `assistant_messages`, `audit_events`

### 6.2 Data invariants

- Every user-owned row is scoped by verified Supabase user ID and protected by API checks and database RLS. Guest-owned search rows are scoped to an unguessable, short-lived guest-session credential and cannot be read by another guest session. Guest sessions cannot own bookings, documents, saved searches, monitoring jobs or account-linked alerts.
- Provider hotel IDs are unique in provider scope; canonical hotel mapping requires corroborating evidence and verification state.
- Booking checkout date must be after check-in; required dates/occupancy must validate before confirmation.
- Preserve source text separately from canonical values for room/rate/policy fields.
- Keep `unknown`/`null` distinct from `false`, zero, no meals, free cancellation or no availability.
- Store original currency and amount; use decimal arithmetic; store FX source/time for any permitted conversion.
- Store price/offer observations and extraction runs with immutable source timestamps/provenance; corrections are new versions/events, not silent mutation of source evidence.
- Provider retention rights determine snapshot TTL and permitted fields.
- Never store payment card details, OTA credentials, session cookies or raw protected booking content outside defined, controlled intake processing.


### 6.3 Supabase Auth, Prisma and row-level ownership

- Supabase Auth is the single authoritative authentication service for account features. The frontend obtains a Supabase session/access token using the supported client flow; it sends the access token as a Bearer token to the Node.js API. Anonymous search uses a separate short-lived opaque guest-session credential issued by the API; it is not a substitute for Supabase Auth and cannot access account/booking endpoints.
- The API validates token authenticity, issuer, audience and expiry using a supported Supabase verification method. User identity is taken from the verified token subject (`sub`), never from a client-supplied `user_id` field.
- `profiles.id` maps to the Supabase Auth user ID. Application profile data must not duplicate passwords, password hashes or credential lifecycle state.
- Every user-owned Prisma query must include the verified owner ID in its predicates. Service methods receive an authenticated principal/context; controllers must not pass arbitrary owner IDs from request bodies. Guest search queries must instead be scoped to the server-validated guest-session ID/token hash, expiry and session state; never accept a raw owner/session identifier from a client without validating its credential.
- Configure PostgreSQL Row Level Security for user-owned tables as a second isolation layer. Because Prisma commonly uses a direct or pooled PostgreSQL connection, validate how the selected connection role interacts with RLS. If the application relies on `auth.uid()`/JWT claims in RLS policies, set the verified user claims and non-bypass role transaction-locally for each user-scoped transaction, or use a supported Supabase user-scoped client path. Never assume that RLS applies automatically to an elevated/service database connection.
- Service-role credentials and database roles that bypass RLS are restricted to narrowly scoped server-side administrative/background operations. They must never be exposed to the browser or used for ordinary user-facing reads without explicit owner predicates and audited purpose.
- Keep separate environment values for the pooled runtime database connection and direct migration connection where required by the Supabase/Prisma deployment. Migrations run in a controlled CI/deployment step, not during every web request.
- Supabase Storage buckets remain private. Upload and download permissions must be scoped to the authenticated owner; signed URLs are short-lived and never written to public logs.
- Add automated cross-user isolation tests for every user-owned table, API endpoint, document object and background task.

## 7. Provider integration technical contract

### 7.1 Capability model

Each provider config must independently represent: `search`, `property_details`, `offer_details`, `rate_rules`, `availability_recheck`, `repeat_monitoring`, `deep_link`, and optional `webhooks`. Capability must be gated by authorisation/terms approval, geographic coverage, credentials, provider limits and operational health.

### 7.2 Adapter interface (illustrative)

```ts
interface HotelProviderAdapter {
  providerKey: string;
  capabilities: ProviderCapabilitySet;
  searchHotels(criteria: CanonicalSearchCriteria): Promise<ProviderSearchResult>;
  getHotelDetails?(providerHotelId: string, context: ProviderContext): Promise<ProviderHotelDetails>;
  getOffers?(request: ProviderOfferRequest): Promise<ProviderOfferResult>;
  getRateRules?(offerId: string, context: ProviderContext): Promise<ProviderRateRules>;
  recheckAvailability?(offerId: string, context: ProviderContext): Promise<AvailabilityResult>;
  monitorBooking?(criteria: CanonicalBookingCriteria): Promise<ProviderMonitoringResult>;
  buildAuthorisedDeepLink?(offer: CanonicalOffer): Promise<AuthorisedDeepLink>;
  verifyWebhook?(headers: Record<string, string>, body: Uint8Array): Promise<VerifiedWebhook>;
}
```

This is an illustrative internal contract, not a claim that every provider supports every operation. Adapter implementations must map provider errors to stable internal states and avoid storing payloads prohibited by contract.

### 7.3 Provider run states

`Success`, `Partial`, `NoInventory`, `Unavailable`, `RateLimited`, `Failed`, `Unsupported`. Preserve per-provider request ID, start/end time, duration, error code, capability and retryability. A provider failure is not a rate observation.

## 8. Offer normalisation and matching

Normalise property, dates, occupancy, room/bed, meal, cancellation, payment, total, currency, taxes/fees, availability, source, timestamp, expiry and authorised link. Preserve raw source text only where contract permits and keep canonical mapped values plus evidence separately.

Deterministic equivalent-rate evaluation order:

1. canonical hotel/property identity;
2. exact check-in/check-out;
3. room count, adults, children, child ages and per-room allocation;
4. room category/bed/capacity;
5. meal inclusion/guest coverage;
6. refundability, cancellation deadline, fee and timezone;
7. payment timing, deposit and restrictions;
8. full-stay total and all mandatory taxes/fees;
9. currency or approved timestamped FX;
10. live availability and freshness/recheck state.

Pre-booking classes: `Equivalent Rate`, `Different / Comparable Rate`, `Insufficient Data`. Post-booking classes: `Exact Match`, `Comparable Alternative`, `Not Comparable`, with internal evidence/inconclusive/stale states. Persist field-level pass/fail/unknown, reason codes, evidence and `rule_version`.

## 9. Savings calculation and alert evaluation

- Use decimal-safe arithmetic; preserve source currency.
- Gross savings = original total − alternative total only when the comparison is eligible.
- Estimated net savings subtracts known cancellation/switching costs. Unknown costs remain unknown; never silently coerce null to zero.
- Potential savings is an estimate; verified opportunity requires fresh available Exact Match, complete totals and configured threshold; realised savings requires final booking/cancellation/refund information and must be labelled user-reported unless independently verified.
- Alert fingerprint should include booking, canonical provider offer, key price/terms, rule version and/or stable offer identity so unchanged offers deduplicate.
- Absolute/percentage threshold, cooldown and minimum improvement remain open configuration values.

## 10. Background jobs, scheduling and cost limits

### 10.1 Trigger.dev task layout

Trigger.dev is the approved background orchestration service for the initial development and limited-pilot deployment. Define typed tasks for:

- `monitoring-dispatcher`: recurring central dispatcher; selects active, confirmed and due bookings.
- `provider-search-run`: performs one provider search and persists its independent outcome.
- `booking-document-extraction`: extracts embedded text/OCR and invokes the configured AI extraction adapter.
- `booking-provider-check`: performs one authorised provider monitoring request.
- `notification-delivery`: sends one channel delivery and records provider outcome/callback identifiers.
- `retention-cleanup`: applies approved expiry/deletion policies to eligible records and file objects.

Task code must use shared domain/service packages and typed contracts rather than routing internal worker work through the public Render API. This keeps scheduled work independent of Render Free cold starts. Each task validates its payload and rechecks relevant database state before performing an external side effect.

### 10.2 Four-cycle monitoring dispatcher

The owner-approved scheduling design is one central dispatcher that initiates four monitoring cycles per 24 hours. The dispatcher creates cycle records and fans out provider-specific child tasks; it must not create one cron schedule per booking.

- Use a single recurring Trigger.dev schedule with four default dispatch windows: 00:00, 06:00, 12:00 and 18:00 in `Asia/Kolkata` (IST). These windows are owner-approved. The schedule initiates cycles; queue lag, provider quotas and outages may delay or defer individual checks, so the product must not promise completion at the exact minute.
- At each run, select only bookings that are confirmed, active, within the stay lifecycle and not paused/stopped/deleted/cancelled/completed.
- Insert a unique `monitoring_cycle` record for each booking and daily cycle. A suitable uniqueness key is `(booking_id, monitoring_date_ist, cycle_number)`; provider child jobs use `(cycle_id, provider_key)` or a stable provider attempt number.
- Enqueue provider child tasks only for providers whose repeated-monitoring capability, contract status, property coverage and operational health are enabled.
- Enforce per-provider concurrency, per-user and global caps, bounded timeouts, provider-specific quotas, retry/backoff with jitter and `Retry-After` handling.
- Recheck booking state before calling a provider and again before creating an alert. A pause/stop/delete/cancel/checkout action must suppress future work; already-running tasks should stop before unnecessary side effects when possible.
- Persist cycle state even if no eligible source is available. Use explicit states such as `Queued`, `Running`, `Completed`, `Partial`, `Deferred`, `Failed` and `Skipped`; never treat a missed/failed cycle as a price observation.
- When Trigger.dev credits, concurrency or provider quotas are exhausted, record a deferred/failed state, alert operations and apply a defined retry window. Do not silently drop a due cycle or invent a result.

The six-hour cadence is a scheduling mechanism, not a promise that all provider checks finish at the exact scheduled minute. Queue lag, provider rate limits and outage windows must be visible to users/operations.

### 10.3 Idempotency, retries and backpressure

- Use stable idempotency keys for search sessions, provider runs, monitoring cycles, provider child jobs, click-out events and notification delivery attempts.
- Use database uniqueness constraints as the final duplicate-prevention control; queue-level idempotency alone is insufficient.
- Retry only transient failures. Do not endlessly retry invalid credentials, disabled capabilities, contract/terms errors, unsupported destinations or malformed requests.
- Apply exponential backoff with jitter, maximum attempts, per-provider circuit breakers, `Retry-After` and dead-letter/manual review states where appropriate.
- Separate provider fan-out from result aggregation so a slow provider cannot block successful partial results indefinitely.
- Set queue/concurrency limits from provider agreements and Trigger.dev plan limits. The free plan currently lists 20 concurrent runs; the system must support a lower configured ceiling.
- Include per-search, per-booking/day and provider-request cost budgets. Stop or degrade when a budget is reached rather than creating an uncontrolled retry storm.

### 10.4 Pilot workload model

The original source example of 100 users × one active booking × four cycles × seven target providers equals up to 2,800 provider attempts/day before retries. This is a capacity illustration, not an assumed real workload or permission to query all named providers. Actual load is determined by active-booking caps, providers with approved repeated-monitoring rights, partner quotas, concurrency, and user activity. The registered-user cap of 100 does not define the active-booking cap; that remains open.

Search jobs use separate global and per-provider quotas, partial-result deadlines, request timeouts and cache/retention rules. Monitoring and discovery workloads must not consume provider quotas reserved for the other capability unless the agreement explicitly allows it.

## 11. API contract

Use `/api/v1`, JSON, server-side schema validation, ownership checks, structured errors and operation IDs for long-running work. Search endpoints accept either a verified Supabase user token or a valid scoped guest-session credential. Guest sessions grant only access to their own temporary searches/results/click-outs; booking, saved-search, profile, monitoring, price-history and account-alert endpoints require Supabase Auth. Provider and AI secrets never reach the browser. The endpoint inventory is carried forward and extended as follows:

| Method / path | Purpose |
|---|---|
| `POST /api/v1/guest-sessions` | Issue short-lived opaque guest-session credential with expiry and abuse controls |
| `POST /api/v1/searches` | Create search for authenticated user or valid guest session and enqueue provider fan-out |
| `GET /api/v1/searches/{id}` | Read search lifecycle and provider status |
| `GET /api/v1/searches/{id}/results` | Paginated properties and offers with source coverage |
| `GET /api/v1/searches/{id}/hotels/{hotelId}/offers` | Hotel-level provider offers |
| `GET /api/v1/searches/{id}/comparison` | Field-level comparison and rankings |
| `POST /api/v1/offers/{id}/clickout` | Validate and redirect to stored authorised link |
| `POST /api/v1/bookings/url` | Create URL booking draft |
| `POST /api/v1/bookings/documents/upload-url` | Create signed private upload session |
| `POST /api/v1/bookings/documents/{id}/process` | Queue extraction |
| `GET /api/v1/bookings/{id}/extraction` | Read extraction evidence and missing fields |
| `POST /api/v1/bookings/{id}/confirm` | Confirm fields and schedule monitoring |
| `GET /api/v1/bookings`, `GET /api/v1/bookings/{id}` | List/read owned bookings |
| `PATCH /api/v1/bookings/{id}` | Update booking; material changes require reconfirmation |
| `POST /api/v1/bookings/{id}/pause`, `/resume` | Control monitoring lifecycle |
| `DELETE /api/v1/bookings/{id}` | Stop future work and begin retention/deletion flow |
| `GET /api/v1/bookings/{id}/price-history` | Read observations and match outcomes |
| `GET /api/v1/alerts`, `POST /api/v1/alerts/{id}/read` | List/read alerts |
| `PATCH /api/v1/notification-preferences` | Update channels and consent history |
| `POST /api/v1/assistant/sessions/{id}/messages` | Grounded support question |
| `POST /api/v1/webhooks/{provider}` | Verify and process provider callbacks |

HTTP status conventions include 200, 201, 202, 400, 401, 403, 404, 409, 413, 422 and 429. Error envelopes must be stable and safe; 404 may intentionally hide ownership state.

## 12. AI/OCR provider architecture and controls

### 12.1 Owner-approved public-AI policy

- Gemini API is retained only for permitted internal testing with synthetic or appropriately redacted data. It is not approved for public consumer requests under this baseline.
- Public AI/OCR/LLM processing is disabled until a non-Gemini alternative provider is selected and approved for the exact StayDrop use case, all-age audience (including under-18 users where applicable), data categories, security controls, data-processing terms, region and retention.
- OpenAI may be evaluated as an alternative candidate, but it is not pre-approved as a secondary/fallback provider. Do not route real user data to it or another provider without the same explicit approval.
- Use fail-closed feature flags. Initial recommended values: `PUBLIC_AI_ENABLED=false`, `AI_GEMINI_PUBLIC_ENABLED=false`, `AI_ALTERNATIVE_PROVIDER_APPROVED=false`. Enabling public AI requires a documented approval record and release test; no runtime outage may silently enable a different provider.
- Manual booking-field entry, correction and confirmation are mandatory P0 functionality. If public AI is disabled or unavailable, the booking flow must remain fully usable without OCR/LLM output. Do not block monitoring once the user has manually confirmed all required fields.

### 12.2 P0 AI capabilities when approved

OCR, structured booking extraction, confidence/evidence capture, and advisory property/room/policy mapping remain P0 capabilities. They may be enabled only after the public-AI approval gate passes. Where a non-LLM OCR/document-processing component is proposed, it must receive its own privacy/security/vendor review before processing real customer documents. Keep provider-agnostic interfaces and avoid coupling domain services to vendor SDK response objects.

Illustrative interfaces:

```ts
export interface StructuredExtractionProvider {
  provider: string;
  extractBooking(input: BookingDocumentInput): Promise<BookingExtractionResult>;
  interpretPolicy?(input: PolicyInterpretationInput): Promise<PolicyInterpretationResult>;
}

export interface SupportAnswerProvider {
  provider: string;
  answer(input: GroundedSupportInput): Promise<GroundedSupportResult>;
}
```

Provider/model selection is configuration-driven and server-side. Record model/version, prompt/schema version, confidence, evidence and extraction schema version. Send only minimum necessary fragments. Never log PDFs, OCR text, prompts, model responses, access tokens or API keys.

### 12.3 Deterministic boundaries

AI is advisory. Zod and domain rules validate any model output. AI must never be the final authority for:

- hotel identity or room/rate equivalence;
- price, currency, tax or mandatory-fee composition;
- live availability or source freshness;
- Exact Match / Comparable Alternative / Not Comparable classification;
- gross/net savings, alert thresholds, deduplication or eligibility;
- booking lifecycle state, ownership or consent.

Low-confidence, incomplete or inconsistent extraction returns to user review/manual correction. Monitoring cannot begin until mandatory booking fields have been user-confirmed.

### 12.4 Conversational support assistant — P1

The grounded conversational support assistant is P1, not a P0 launch requirement. When approved and enabled, it may answer only from the authenticated user's own permitted booking, comparison, alert and observation records. It must not query or expose guest-session data outside the active guest scope, access another user's records, make booking changes or invent live information. It is disabled until the same public-AI provider and audience/data approval gate has passed.

### 12.5 Under-18 account safeguards and AI-provider eligibility

The product owner has approved account eligibility for users under 18, subject to age-appropriate safeguards and any required parent/guardian consent. The implementation must include the approved age/consent flow before public account activation for minors. The chosen public AI provider must separately permit the intended consumer/minor use and processing of the relevant personal/booking data. Do not assume that a provider being available for general API use makes it suitable for this audience. If no provider passes review, public AI remains disabled and manual booking correction remains the supported P0 path. Legal/privacy review must define age assurance, guardian workflow where required, data minimisation, retention, support/escalation and deletion controls.

## 13. Security architecture

### 13.1 Identity, authentication and authorization

Supabase Auth is required for accounts and every persistent/booking feature. Anonymous search is supported only through a short-lived, opaque guest-session credential issued and validated by the API. Guest credentials are scoped to search creation, result reads and authorised click-outs for that session; they cannot read or create profiles, saved searches, bookings, PDFs, monitoring jobs, price history, account-linked alerts or assistant sessions. Apply strict per-IP/session search limits, expiry, revocation, brute-force protection and non-enumerable errors. Store token hashes rather than raw credentials.

All-age account eligibility includes users under 18. Keep the account activation path behind the approved age-appropriate safeguard and any required parent/guardian consent workflow. Store only the minimum age/consent evidence approved by privacy/legal review.

- Supabase Auth is the sole identity provider for the MVP. Support the selected email/password and Google login flows, secure sign-out, session expiry and account recovery as required by the PRD/SRD.
- The browser obtains and refreshes sessions through Supabase's supported client. The API validates the bearer token and derives the user's identity from the verified token; never trust a `user_id` supplied in a body, query string or header.
- Do not create a parallel local password store, JWT issuer or second login/session system. Any existing authentication code must be reviewed and adapted to validate Supabase sessions rather than running two competing identity sources.
- Enforce record ownership in API service methods and Prisma query predicates. Apply PostgreSQL RLS on user-owned tables as defence in depth and test the actual database connection role/RLS behaviour used by Prisma.
- Keep Supabase service-role and elevated database credentials in server-side secret storage only. Use them only for narrow administrative/background operations with explicit user scoping and audit records.

### 13.2 Secrets and environment configuration

Secrets are stored in the hosting platform's environment/secret manager and never committed to Git or placed in `VITE_*` variables. At minimum separate development, staging and production values for:

- Supabase URL and public anon/publishable key (public key may be browser-exposed only with correct RLS); service-role key (server only);
- pooled runtime database URL and direct migration URL;
- Gemini API key and optional OpenAI API key;
- hotel provider credentials and webhook secrets;
- Trigger.dev project/environment credentials;
- email provider key and WhatsApp/BSP token, phone-number ID and webhook secret.

Rotate credentials on suspected exposure, remove old keys, and ensure logs/config dumps do not reveal secrets.

### 13.3 Input, URL and document security

- HTTPS only; strict URL parsing; provider hostname allowlist; safe redirect resolution with DNS/IP validation on every hop.
- Block loopback, private, link-local, multicast, reserved and cloud metadata destinations to mitigate SSRF and DNS-rebinding attacks.
- Never authenticate to an OTA user account, access protected booking pages, bypass CAPTCHA/anti-bot controls or circumvent provider rate limits.
- Private PDF bucket, opaque storage key, short-lived signed URL, extension/MIME/magic-byte checks, size/page limits, malware scanning and safe PDF parsing.
- Treat PDF text, provider payloads, webhooks and AI outputs as untrusted. Validate and encode before rendering; protect against prompt injection and stored/reflected XSS.
- Provider click-out accepts a stored offer/deep-link identifier and never an arbitrary user-provided redirect target.

### 13.4 Application and integration security

- CORS restricted to approved frontend origins; CSRF protection where cookie-based flows are used; secure headers; rate limiting and request-size limits.
- Zod validation at API boundaries and domain invariants in service code; reject unknown/invalid fields where appropriate.
- Webhook signature/HMAC validation, timestamp tolerance, replay protection and idempotent processing.
- WhatsApp notifications require explicit opt-in, recorded consent source/time and immediate opt-out enforcement.
- Mask PII and booking references in logs, traces, notifications and list views; never log raw PDFs, tokens, passwords or provider secrets.
- Retention/deletion rules cover search queries, provider offers, PDFs, extracted content, alerts, assistant context and security audit records. Data residency, vendor DPA and cross-border transfer review are release gates.
- Provide user data access, correction, export and deletion pathways, subject to legal/contractual retention obligations.

### 13.5 Security verification

Tests must cover cross-user access, RLS, privilege boundaries, SSRF/redirect chains/DNS rebinding, arbitrary redirects, file spoofing/malware, prompt injection, webhook replay, secret leakage, consent enforcement, log redaction, retention cleanup and account deletion.

## 14. Observability, reliability and operations

Use correlation IDs across request → search → provider run → offer → comparison → click-out, and booking → extraction → monitor cycle → alert → delivery. Metrics should include provider latency/outcomes, source coverage, partial-result rate, search first-result time, queue lag, job retries, monitor completion, extraction confidence/manual correction, offer freshness, comparison distribution, verified-alert false-positive tests, notification acceptance/delivery, click-out, per-search/per-booking cost and system errors. Do not emit sensitive user data in telemetry.

Runbooks required: provider outage/credential expiry, rate-limit saturation, provider contract/capability disablement, search backlog, monitoring backlog, OCR/LLM failure, notification outage, WhatsApp opt-out, suspected data exposure, deletion request and backup recovery.

## 15. Non-functional targets and decision-dependent values

Confirmed scale is up to 100 registered users. The SRD intentionally leaves several measured targets open: search first-result deadline and p95 latency, per-provider timeouts, freshness windows, active-booking cap, per-user/global search limits, monthly/daily provider and AI budget, PDF size/page limit, retention periods, RPO/RTO, restore frequency and actual alert threshold/cooldown. These must be approved and tested before production; do not invent targets as confirmed requirements.

## 16. Test strategy

- Unit: validators, fee/total composition, hotel identity, deterministic matching, savings, state machines, idempotency, thresholds and consent.
- Provider contract: capabilities, request/response mapping, source attribution, errors, quotas, timeout, retry-after, availability and deep link.
- Integration: RLS, API ownership, database constraints, storage signed URLs, OCR/LLM schema, queues, notification callbacks and webhooks.
- Golden fixtures: same/different property, dates, occupancy, room, meal, cancellation, payment, taxes/fees, currency, unknowns, stale/unavailable and partial sources.
- Security: cross-user access, SSRF/DNS rebinding/redirects, arbitrary redirect, secrets/logs, file spoofing, malware, webhook replay, prompt injection and data leakage.
- E2E: register, search, compare, click-out, URL/PDF intake, extraction correction/confirmation, monitoring, alert, preferences, pause/resume/stop/delete and history.
- Load/cost: 100-user pilot workload, fan-out, concurrency, rate limits, retry storms and cost circuit breakers.

## 17. Deployment and environment design

### 17.1 Environments

- **Local development:** React/Vite and Node.js API; local/test Supabase project or isolated database; Trigger.dev development environment; mock hotel providers; synthetic booking PDFs; test email sink. No real customer documents or production credentials.
- **Preview/staging:** Cloudflare Pages preview deployment and a Render staging service where available; isolated Supabase project/schema; Trigger.dev development/preview environment; sandbox provider credentials; non-production notification destinations; privacy-safe telemetry.
- **Initial MVP/pilot:** Cloudflare Pages Free frontend, Render Free Node.js API, Supabase Free database/auth/storage and Trigger.dev Free background runtime. Use only with explicit awareness of sleep, quotas, inactivity pausing, minimal/no included backups and limited log retention. This is a constrained pilot configuration, not an uptime commitment.

### 17.2 Build and deployment responsibilities

| Component | Build/deploy rule |
|---|---|
| React/Vite frontend | Build static assets in CI and deploy to Cloudflare Pages. Apply SPA fallback/routing rules. Only public configuration (API URL, Supabase URL and public anon key) may be exposed to the browser. |
| Node.js API | Build TypeScript to the deployment runtime and deploy as a stateless Render web service. Bind to the platform-provided port. Run health/readiness endpoints; do not run long-lived cron loops. |
| Prisma | Generate Prisma client during build. Run reviewed migrations as a controlled deployment step using the direct database connection. Do not run migrations automatically on every API boot. |
| Trigger.dev tasks | Deploy the scheduled dispatcher and task definitions using separate development/production Trigger.dev environments. Import shared domain/service code from the repository. |
| Supabase | Manage schema changes through Prisma migrations and controlled Supabase configuration. Configure private storage buckets, Auth redirect URLs, OAuth provider settings and RLS policies. |
| Secrets | Configure separate environment variables/secrets per environment. Validate required settings with Zod at process startup and fail closed when critical secrets are missing. |

### 17.3 Free-hosting operational rules

- Render Free web services can sleep after 15 minutes of inactivity and may take about one minute to wake. The first request must tolerate cold start; the frontend should present a retry/loading state rather than assume the API is always warm.
- Render filesystem is ephemeral. Do not store PDF uploads, database files, generated artifacts or durable queues on the service disk. Use Supabase Storage/PostgreSQL.
- Do not use Render Free as the clock for the four daily cycles. Trigger.dev owns schedules and task execution.
- Background tasks must not call the Render API merely to reuse internal business logic; share domain modules and data-access contracts so Trigger.dev can run the work independently.
- Supabase Free inactivity pausing, storage/database/ejection quotas and backup limitations must be monitored. Implement encrypted logical backups to an approved external destination before processing real customer data.
- Trigger.dev Free concurrency and monthly usage credits must be budgeted. One schedule is used for the central dispatcher; child tasks are bounded by provider and plan concurrency.
- Avoid relying on free tiers for contractual SLAs, critical alerts or guaranteed 24×7 monitoring. A paid upgrade or alternative host is required before making such claims.

### 17.4 Migration path beyond free tiers

Keep the application deployable to a standard Node.js container/runtime and any PostgreSQL-compatible managed database. Keep storage behind a file-storage interface compatible with Supabase Storage/S3-compatible object storage; keep job scheduling behind task definitions and idempotent queue contracts. The migration plan must preserve schema/data, signed-file access controls, provider credentials, schedule identity, retry state and audit records. Moving off a free tier must not require rewriting product/domain rules.

### 17.5 Release and rollback controls

- Version-control code, Prisma schema/migrations, Trigger.dev tasks, environment-variable names and deployment configuration.
- Run unit, type, lint, migration and security tests before deploy.
- Keep frontend/API/task versions compatible; use backward-compatible expand/migrate/contract database changes.
- Disable an unsafe provider or AI route through feature flags without blocking unaffected providers or the rest of the application.
- Document rollback and recovery steps. A code rollback must not silently roll back completed bookings, observations or alert events.
- Region, backup destination, data transfer and vendor processing terms require approval before production customer data is introduced.

## 18. Build plan and technical exit criteria

| Phase | Technical deliverables | Exit criteria |
|---|---|---|
| 1. Foundation | Audit existing repo/folder structure; preserve frontend/backend modules; connect Supabase Auth, PostgreSQL, Prisma, RLS, private config/secrets and telemetry | No unnecessary rewrite; token verification, ownership and baseline security tests pass |
| 2. Search foundation | Search API/session, Zod criteria validation, provider registry, mock adapter, Trigger.dev fan-out and partial states | Search criteria and provider lifecycle behave deterministically; jobs are idempotent |
| 3. Comparison/provider coverage | Canonical property mapping, normaliser, comparison rules, ranking, two-source authorised integration and click-out | End-to-end partner proof, golden match fixtures and safe redirect tests pass |
| 4. Booking intake | URL resolver, Supabase private upload, file/malware checks, mandatory manual entry/correction and confirmation; OCR/structured extraction and mapping are added only after a non-Gemini public provider is approved | Safe URL/PDF and manual workflow tests pass; feature flags fail closed; no customer data is sent to Gemini internal testing |
| 5. Monitoring/alerts | Single Trigger.dev dispatcher at 00:00, 06:00, 12:00 and 18:00 IST; idempotent provider jobs, quotas, deterministic savings engine, email/in-app and WhatsApp gating | Four-cycle behaviour, no false alerts, safe deferral, delivery and stop-state tests pass |
| 6. Pilot hardening | Cost budgets, RLS/security audit, retention/deletion, backup/restore, UAT and runbooks | All P0 acceptance criteria pass for 100-user pilot and configured booking limits |

## 19. Technical decision register

### 19.1 Owner-approved decisions

| ID | Decision | Approved answer | Status |
|---|---|---|---|
| TD-01 | Existing repository/framework | Preserve the existing StayDrop codebase, folder structure and working modules. Keep React + Vite + TypeScript + Tailwind on the frontend; no unnecessary migration to Next.js. | **Approved** |
| TD-02 | Backend/database/ORM/auth/storage/validation | Node.js + TypeScript backend; PostgreSQL on Supabase; Prisma ORM; Supabase Auth; Supabase Storage for private PDFs; Zod at trust boundaries. Preserve working backend modules and avoid duplicate authentication. | **Approved** |
| TD-03 | Background processing | Trigger.dev Free for initial build/testing; one central dispatcher initiates four cycles per 24 hours; provider child jobs are idempotent and use quotas, bounded retries and backoff. | **Approved** |
| TD-04 | Initial hosting | Cloudflare Pages Free for frontend; Render Free for Node.js API; Supabase Free for Postgres/Auth/Storage; Trigger.dev Free for jobs. Design for migration to paid/reliable services. | **Approved for development/limited MVP pilot** |
| TD-05 | Hotel provider architecture | Provider-neutral adapters for Booking.com, MakeMyTrip, Goibibo, Agoda, Expedia, Cleartrip and hotel-direct sources. No API access is assumed; only authorised and verified capabilities may be enabled. At least two independent authorised rate sources for cross-platform comparison; one source authorised for repeated monitoring. | **Architecture approved; vendor access open** |
| TD-06 | AI provider strategy | Gemini API is for permitted internal synthetic/redacted testing only; public AI is disabled until an alternative is approved for the exact product audience and data. OpenAI may be evaluated but is not an approved fallback. AI remains advisory; comparison and savings remain deterministic. | **Approved** |
| TD-07 | Anonymous guest search | Permit anonymous India hotel search through short-lived opaque guest sessions; sign-in required for saved searches, bookmarks, booking imports, monitoring, persistent history and account-linked alerts. | **Approved** |
| TD-08 | Account age policy | Permit users under 18 to create and operate accounts, subject to age-appropriate safeguards and any required parent/guardian consent. | **Policy direction approved; implementation safeguards remain a launch gate** |
| TD-09 | Public AI deployment | Disable public AI until a non-Gemini alternative provider is approved. Gemini remains internal synthetic/redacted testing only. Manual booking entry/correction is mandatory. | **Approved** |
| TD-10 | AI release priority | OCR, structured extraction and advisory mapping remain P0 but public enablement is provider-gated; grounded conversational support assistant is P1. | **Approved** |
| TD-11 | Monitoring windows | One central dispatcher initiates four daily cycles at 00:00, 06:00, 12:00 and 18:00 Asia/Kolkata (IST), subject to quotas/outages. | **Approved** |

### 19.2 Remaining open decisions and launch dependencies

| ID | Open item | Why it remains open | Required before |
|---|---|---|---|
| OD-01 | Audit of exact existing repository modules, backend framework, current auth integration and folder structure | The architectural direction is approved, but implementation must identify what is already working before editing it. | Code changes affecting core structure/auth |
| OD-02 | Provider-specific partner accounts, API products, scopes, rate-shopping rights, repeated monitoring rights, quotas, deep-link and caching terms | Provider targets do not prove access or permission. | Corresponding provider enablement; two-source comparison launch gate |
| OD-03 | Email vendor and sender-domain configuration | Resend is only a source-SRD candidate; no owner selection supplied. | Email notification pilot |
| OD-04 | WhatsApp BSP/Cloud API, approved templates, business verification and opt-in wording | Required for permitted WhatsApp delivery. | WhatsApp launch |
| OD-05 | Guest-session implementation details | Guest search policy is approved; token transport, cross-domain cookie/session handling, TTL, rate limits and optional sign-in conversion still need design and security tests. | UX/API and security freeze |
| OD-06 | Active booking cap per user/global, search quotas and fair-use limits | 100 registered users is not an active-booking or provider-request quota. | Pilot capacity and provider quota configuration |
| OD-07 | Scheduler execution and deferred-cycle policy | Four IST dispatch windows are approved; queue completion, provider quotas, retries and user-visible deferred/failed states must be tested and configured. | Scheduler/UAT |
| OD-08 | PDF max size/page count, retention periods and extracted-data retention | Must align with Supabase limits, privacy notice, provider contracts and storage budget. | Real PDF/customer-data processing |
| OD-09 | Backup destination, backup frequency, RPO/RTO and restore-test cadence | Supabase Free does not include production-style automatic backups. | Real customer-data pilot |
| OD-10 | Search first-result latency, provider timeout budgets, freshness windows and partial-result threshold | These values depend on provider contracts and pilot measurements. | Performance acceptance |
| OD-11 | Minimum savings threshold, cooldown and re-alert improvement | Required to avoid noisy or misleading alerts. | Verified alert pilot |
| OD-12 | Alternative public AI provider, model IDs, per-task budgets and fallback conditions | Public AI is disabled until a non-Gemini alternative provider is approved for the all-ages audience, intended consumer purpose, data categories and processing terms; model IDs and spend caps follow testing. | Any public AI enablement |
| OD-13 | Region/data-transfer assessment and vendor data-processing agreements | Hosting and AI vendor processing regions must be reviewed for applicable privacy obligations. | Production customer data |
| OD-14 | Trigger.dev/host free-tier budget and alerting owner | Free plan quotas and credit exhaustion can interrupt background work. | Pilot operations |
| OD-15 | Internal Gemini testing boundaries | Gemini is restricted to permitted internal synthetic/appropriately redacted testing. Confirm the applicable project/key terms before each use; do not use it for public consumer processing under this baseline. | Internal test enablement |
| OD-16 | Minor account safeguards and consent implementation | All-age account eligibility is approved, including users under 18; age assurance, guardian consent where required, support/escalation, retention and account rights must be designed and reviewed. | Before under-18 public account activation |

## 20. Implementation guardrails and acceptance conditions

1. Do not migrate the frontend to Next.js or reorganise the repository just to match a sample architecture. Preserve existing working modules and make targeted changes.
2. Do not introduce a second authentication system. Supabase Auth is the approved source of identity; backend endpoints validate Supabase-issued access tokens.
3. Do not expose database credentials, Supabase service-role key, Gemini/OpenAI keys, hotel provider credentials, email keys or WhatsApp tokens in frontend code or `VITE_*` variables.
4. Do not rely on Render Free local disk, in-process schedules or an always-awake HTTP server. Persist data in Supabase and run scheduled tasks through Trigger.dev.
5. Do not schedule one recurring job per booking. Use one central dispatcher and idempotent child jobs.
6. Do not enable a hotel provider until the exact API product, market coverage, allowed purpose, rate fields, repeated-check permission, deep-link rules, caching/retention and quota have been verified.
7. Do not send real booking PDFs or personal data to Gemini unpaid services. Under this owner decision, Gemini is permitted only for internal synthetic/appropriately redacted testing and is not the public provider. Keep all public AI/OCR/LLM requests disabled until a non-Gemini alternative provider has explicit approval for consumer/minor audience eligibility, relevant data types, privacy, security, region and retention. OpenAI is only a candidate, not an approved fallback; never fail over customer data automatically.
8. Keep manual booking entry/correction/confirmation fully functional as a P0 fallback. OCR, structured extraction and advisory mapping remain P0 capabilities but are disabled publicly until the alternative-provider gate passes. The grounded conversational support assistant is P1.
9. Do not let AI decide property/rate equivalence, availability, savings, notification threshold or lifecycle status.
10. Do not represent a failed provider call, stale offer or incomplete total as a price movement, current inventory or verified saving.
11. Do not accept real customer documents until private storage, malware/file validation, retention/deletion, access controls and tested backup/recovery are in place.
12. Do not describe the free-tier pilot as production-grade or promise uninterrupted four-times-daily monitoring. Surface deferred/failed cycles and require a paid/reliable infrastructure upgrade before SLA-backed service.
13. Cross-platform comparison is not launch-ready until at least two independent authorised sources (or an approved attributed aggregator satisfying the SRD condition) pass end-to-end tests. Post-booking monitoring separately requires at least one source authorised for recurring checks.

## 21. Cross-document consistency contract

The following values must remain identical in the PRD, SRD and TRD:

| Topic | Normative shared baseline |
|---|---|
| Guest search | Anonymous search is allowed using short-lived scoped guest sessions; no persistent booking/save features without Supabase sign-in |
| Account age | All ages, including under-18 users, subject to approved age-appropriate safeguards and any required parent/guardian consent |
| Public AI | Disabled until a non-Gemini alternative provider is approved for the intended audience and data; Gemini internal synthetic/redacted tests only |
| P0 AI | OCR, structured booking extraction and advisory mapping remain P0 but are public-release-gated; manual entry/correction always works |
| P1 AI | Grounded conversational support assistant is P1 |
| Monitoring | Four central dispatcher windows: 00:00, 06:00, 12:00 and 18:00 Asia/Kolkata (IST), subject to quotas/outages |
| Stack | React/Vite/TypeScript, Node.js/TypeScript, Supabase PostgreSQL/Auth/Storage, Prisma, Zod, Trigger.dev, Cloudflare Pages and Render; preserve repository/folders |

If any implementation change affects one of these decisions, update all three documents and the decision register in the same change set.

## 22. Source traceability

This TRD v1.1 reconciles the supplied StayDrop PRD/SRD with the six previously approved technical decisions and five additional product decisions supplied on 29 December 2026. It is the technical authority for the approved implementation stack and technical details; it does not replace the PRD (product outcomes and priorities) or SRD (testable system requirements). Public AI remains disabled pending alternative-provider approval; this is a release dependency, not a claim that a particular provider is legally or contractually approved. This document is not legal advice.

- Product baseline: `StayDrop_PRD_Reconciled_v4.1.md` — active reconciled PRD.
- Software requirements baseline: `StayDrop_SRD_Reconciled_v4.1.md` — active reconciled SRD.
- Technical baseline: this document, `StayDrop_TRD_Reconciled_v1.1.md`.
- Owner decision record: technical decisions TD-01..TD-06 and product reconciliation decisions TD-07..TD-11, dated 29 December 2026 and reproduced in Section 19.1.

Technical changes should be recorded with decision ID, date, rationale, impacted modules, migration risk, security/privacy implications and affected PRD/SRD requirements. External provider terms, hosting quotas and AI data terms must be rechecked before production launch because they may change after this document's review date.

---

*End of StayDrop TRD v1.1. The implementation stack and product reconciliation decisions are recorded; unresolved external integrations, minor-safeguard implementation, alternative public-AI approval, operational thresholds and production-reliability controls remain tracked in Section 19.2.*
