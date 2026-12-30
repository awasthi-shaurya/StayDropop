# StayDrop — Product Requirements Document (PRD)

**Integrated baseline:** v4.1 reconciled product baseline + all compatible v3.0/v4.0 requirements  
**Document ID:** SD-PRD-004-CONSOLIDATED  
**Version:** 4.1 — Owner-reconciled product baseline  
**Decision date:** 29 December 2026  
**Status:** Product decisions reconciled; provider, safeguards and operational launch dependencies remain tracked below  
**Market:** Hotels located in India only for initial MVP  
**Platform:** Responsive web application  
**Language:** English for initial MVP  
**Pilot ceiling:** Up to 100 registered users  
**Commercial model:** Free initial MVP; operating/provider costs still exist  
**Booking/payment boundary:** Booking and payment always take place on the provider/hotel platform, not in StayDrop  
**Source documents:** StayDrop PRD v3.0 (03 November 2026) and StayDrop PRD v4.0 (10 November 2026)

> **Product promise:** Compare before you book. Keep saving after you book.

## Document control and use

This consolidated PRD combines the supplied v3.0 and v4.0 product material and applies the owner-approved reconciliation decisions dated 29 December 2026. Version 4.1 is the active product baseline. It preserves compatible product requirements while resolving guest search, account eligibility, public AI availability, P0/P1 AI priorities and the default monitoring windows. The complete source transcripts remain in the appendices for traceability; they are historical, non-normative records and do not override this active v4.1 baseline.

### Requirement language

- **MUST / SHALL:** mandatory behaviour for the stated release.
- **SHOULD:** strong recommendation.
- **MAY:** optional capability.
- **P0:** initial MVP; **P1:** post-pilot; **P2:** future expansion.
- **CONFIRMED:** carried from the supplied source baseline or explicit product direction.
- **PROPOSED:** buildability recommendation that still needs product-owner approval where material.
- **OPEN:** decision required before the relevant product or release gate.
- **DEPENDENCY:** partner, vendor, contractual, policy, legal or operational prerequisite.

## 1. Executive summary

StayDrop is a hotel price-intelligence platform for hotels located in India. It serves travellers at two moments in one reservation lifecycle:

1. **Before booking:** a traveller searches by destination or hotel, supplies dates and guest/room composition, and compares current offers for the same canonical property across enabled, authorised booking sources. StayDrop normalises totals and booking conditions, separates equivalent rates from materially different alternatives, and provides authorised provider links. The traveller completes checkout with the provider or hotel.
2. **After booking:** a traveller imports an existing reservation by original booking URL or PDF confirmation. StayDrop extracts or collects its material conditions, asks the traveller to review and confirm them, then performs up to four scheduled price-check cycles per 24 hours for eligible active bookings using sources authorised for repeated monitoring. It classifies new offers, calculates gross and estimated net savings where supported, maintains price history and sends consent-based alerts.

The lifecycle is: **Discover → Compare → Choose provider → Book externally → Add/confirm reservation → Monitor → Review savings opportunity → Decide independently whether to switch.** A user may also enter directly through Add Existing Booking.

StayDrop does not book, pay, cancel, amend or rebook on a user's behalf. It does not guarantee prices, inventory, refunds, cancellation outcomes or savings. A provider name in the product roadmap is a target only; it is not evidence of a live integration.

### Critical provider launch gates

- To claim cross-platform comparison, at least **two independent rate sources** must be contractually and technically authorised for India hotel search/rate display and provide usable offer, price, availability and material-terms data. An approved aggregator is acceptable only where it attributes distinct offers to at least two underlying sources.
- Post-booking monitoring separately requires at least one source explicitly authorised for repeated checks for the relevant use case.
- If those conditions are not met, the feature must remain unavailable, restricted or clearly labelled as limited. Mock adapters support development and QA but do not satisfy live-provider readiness.

## 2. Product vision, mission and principles

### Vision

Become a trusted hotel price-intelligence platform for Indian travellers: compare where to book before paying and keep checking whether the same stay becomes cheaper after booking.

### Mission

Reduce the effort and uncertainty of hotel price decisions through transparent, like-for-like comparison before booking and reliable, user-controlled price monitoring after booking.

### Product principles

1. **Like-for-like first:** distinguish equivalent offers from different hotels, rooms, bed configurations, occupancy, meals, refund rules, payment terms and fee structures.
2. **Total payable over headline price:** prioritise the complete stay total including taxes and mandatory fees where exposed by the source.
3. **Source transparency:** show who supplied each offer, when it was checked, what is included, and whether availability is current, stale or unconfirmed.
4. **User control:** users independently complete booking, cancellation and rebooking on the relevant provider or hotel platform.
5. **Authorised data only:** documented APIs, feeds, affiliate or partner integrations may be used only within approved terms.
6. **AI assists; rules decide:** AI may extract or interpret data, but deterministic validation controls equivalence, availability and savings status.
7. **No false certainty:** failed checks, stale quotes, partial taxes and unknown policies are not evidence of a price movement or verified savings.
8. **Privacy by design:** collect only information needed for search, booking confirmation, monitoring, notifications and support; protect booking confirmations and contact details.

## 3. Problem statement and opportunity

### Before booking

Travellers often repeat the same search across multiple sites. Headline prices can differ from total payable prices; room names, taxes, meal inclusion, cancellation deadlines, payment rules and availability may also differ. A low headline rate may not be the cheapest total or may be materially different. Repeated manual comparison is time-consuming and makes a confident decision difficult.

### After booking

Hotel prices and availability can change after a reservation is made. Travellers may miss a better equivalent offer because they do not repeatedly check the same hotel and conditions, or because cancellation penalties and refund rules are difficult to assess.

### Opportunity

StayDrop uses one canonical hotel and rate-comparison model for both journeys. Before booking it displays provider offers side by side; after booking it compares new offers to the user-confirmed reservation and identifies supported savings opportunities. Its value is decision-quality comparison, not simply displaying low prices.

## 4. Target market, users and personas

**Initial geography:** hotel properties located in India.  
**Audience:** travellers of all ages, including users under 18, subject to age-appropriate safeguards and any required parent/guardian consent.  
**Account policy:** users under 18 may create and operate accounts only through the age/safeguard flow approved for launch. The specific age-assurance, guardian-consent, privacy and support procedures remain implementation/legal review gates.  
**Guest access:** visitors may search and compare without signing in. An account is required to save searches, bookmark hotels/offers, import bookings, activate monitoring, receive account-linked alerts, or retain booking history.  
**Not in initial MVP:** agency accounts, multi-user agency workflows and international hotel inventory.

A child entered as a hotel-room occupant is not automatically a StayDrop account holder. Occupancy details must be collected only to the extent required by the provider search and clearly separated from account age/consent data.

| Persona | Primary need | StayDrop response |
|---|---|---|
| Budget-conscious traveller / student | Find the lowest genuine total and avoid missing later savings | Guest or account-based cross-platform comparison, scheduled monitoring after sign-in and clear net-savings context |
| Family or group traveller | Compare exact room count, guest mix, child ages and meal inclusion | Occupancy-aware search and matching; visible room/meal differences |
| Traveller under 18 | Use age-appropriate hotel discovery and account features where permitted | Age-appropriate experience and safeguards; consent controls applied where required |
| Leisure traveller / couple | Understand where to book and whether flexible cancellation is worth the price | Provider comparison with refund, cancellation and payment terms |
| Business traveller | Make a quick, defensible choice and avoid repeated checks | Compact best-value view, source freshness and alerts |
| Frequent traveller | Track multiple stays without losing price history | Saved records, per-booking controls and configurable caps |
| Travel agent / small agency | Potentially compare and monitor customer stays at scale | Future opportunity only; excluded from initial MVP |

## 5. Product goals and non-goals

### Goals

- Search India hotel inventory by destination or hotel name using authorised providers.
- Capture check-in/check-out, rooms, adults, children and child ages where required.
- Show multiple provider offers for the same canonical hotel and stay in a side-by-side comparison.
- Prioritise full-stay total payable and expose taxes, mandatory fees, room/rate, meals, cancellation and payment differences.
- Provide a source link to complete booking directly with the provider or hotel.
- Import an existing reservation through URL or PDF, review/correct extracted fields and confirm them.
- Monitor eligible active reservations up to four scheduled cycles per day through authorised APIs.
- Classify Exact Match, Comparable Alternative and Not Comparable offers; calculate gross and estimated net savings responsibly.
- Provide search results, booking dashboard, price history, comparison detail and user-selected notifications.
- Run a free pilot capped at 100 registered users while measuring coverage, accuracy, false alerts and operating cost.

### Non-goals for initial MVP

- StayDrop checkout, payment collection, card vaulting or merchant-of-record activity.
- Automatic booking, cancellation, amendment or rebooking.
- Collection/storage of OTA passwords, cookies, session credentials or payment-card data.
- Unauthorised scraping, browser automation against protected pages, CAPTCHA/anti-bot evasion or rate-limit circumvention.
- Guaranteeing displayed price, room inventory, cancellation outcome, refund or savings.
- Claiming every named provider is connected before partner approval and end-to-end validation.
- International hotels, native mobile apps, other travel categories and agency workflows.

## 6. Scope and release priorities

### P0 — Initial MVP

| Capability | P0 requirement |
|---|---|
| Hotel discovery | Search India hotel inventory by destination or hotel name with dates and occupancy; provider-dependent filters and partial results; allow anonymous guest search through a short-lived, rate-limited guest session |
| Cross-platform comparison | Compare offers for the same canonical hotel and exact stay request across enabled sources |
| Offer transparency | Show full-stay total, currency, taxes/fees, room/rate, meals, cancellation/refund, payment, availability, source and timestamp where returned |
| Provider handoff | Open selected offer through authorised HTTPS deep link; no StayDrop checkout |
| Account and access | Email/password and Google login, secure sessions, profile, preferences and account deletion; sign-in is required for saved searches, bookmarks, booking imports, monitoring, account-linked history and alerts; under-18 accounts are permitted through approved safeguards/consent controls |
| Existing booking intake | Original booking URL and private PDF confirmation upload; mandatory manual entry/correction and user confirmation; OCR/structured extraction and mapping assistance remain P0 capabilities but public AI processing is disabled until an alternative provider is approved |
| Post-booking monitoring | Four scheduled cycles per 24 hours for eligible active bookings, with default dispatch windows at 00:00, 06:00, 12:00 and 18:00 Asia/Kolkata (IST), subject to provider quotas and outages |
| Comparison and savings | Exact Match / Comparable Alternative / Not Comparable; gross and estimated net savings and lifecycle-state distinctions |
| Dashboard and history | Search result detail, active/paused/completed booking list, latest check, source coverage, price history and alerts for authenticated users |
| Notifications | Email and in-app; WhatsApp only after explicit opt-in and approved provider route/templates |
| AI assistance | P0 OCR, structured booking extraction and advisory hotel/room/policy mapping only after a suitable alternative provider passes intended-use, minors, privacy, security and data-processing review; public Gemini use is disabled; manual entry/correction must always work |
| Trust and safety | Age-appropriate safeguards for under-18 account holders, required parent/guardian consent where applicable, data minimisation and account support/reporting paths |
| Operations | Provider/job logging, provider health, retry handling, security telemetry and operational controls |

### P1 — Post-pilot

Grounded conversational support assistant over the authenticated user's own records; broader provider coverage after partner approval and technical certification; richer support and trend analysis; personalised recommendations; additional notification options; improved monitoring controls and operational analytics. Premium plans, affiliate revenue, referral programmes and agency products require separate product/legal review.

### P2 — Future

Native Android/iOS applications, international hotel coverage, additional travel categories, advanced personalisation and other expansion opportunities retained from earlier product material. These are not MVP commitments.

### AI release dependency

P0 describes the intended capability priority, not permission to send public-user data to an unapproved model. Until a non-Gemini alternative AI provider is formally approved for the product's consumer/minor audience and the relevant data types, public AI/OCR/LLM processing remains disabled. The P0 booking-intake journey must still be usable through manual entry, correction and confirmation. Gemini may be used only for permitted internal testing with synthetic or appropriately redacted test data. The grounded support assistant remains P1 and is subject to the same public-AI approval gate.

## 7. Supported providers and coverage policy

Provider targets carried forward from the v3.0 PRD are Booking.com, MakeMyTrip, Goibibo, Agoda, Expedia, Cleartrip and hotel direct-booking sources. Each source must be assessed for the exact capability needed: search, availability, rate details, terms, deep links, attribution and/or repeat monitoring.

| Provider target | Product treatment / validation note |
|---|---|
| Booking.com | Priority target; suitable approved demand/affiliate integration required; supply connectivity APIs must not be mistaken for consumer rate-shopping capability |
| MakeMyTrip | Obtain partner documentation for shopping/availability and required comparison terms |
| Goibibo | Validate approved rate-shopping capability and partner terms |
| Agoda | Verify demand-side rate retrieval; APIs intended to push supply to Agoda are not automatically suitable |
| Expedia | Apply for partner access and verify Rapid API scope and India inventory coverage |
| Cleartrip | Obtain current partner approval, API version and commercial terms |
| Hotel direct | Property-by-property via booking engine, CRS or authorised distribution partner; no universal endpoint is assumed |

The UI must disclose partial coverage. A failed source is not a price, a zero-price offer or proof that inventory does not exist. A provider returning a property without a rate must not be presented as a price check. Provider authorisation and capabilities are configured independently for search, offer details, rate rules, availability recheck, deep link and repeated monitoring.

## 8. Primary user journeys

### 8.1 Discover a hotel before booking

1. A visitor may search as a guest without signing in, or an authenticated user may search while signed in.
2. For guest searches, the system issues or validates a short-lived, opaque guest-session credential; it applies abuse/rate limits and does not create a persistent user profile.
3. The user enters destination or hotel name, check-in/check-out dates, room count, adults, children and required child ages.
4. The system validates India scope, dates and occupancy and queries only enabled, authorised and capable providers.
5. The user sees hotel results with property identity/location, returned total, source coverage and freshness.
6. Search results remain accessible only to the originating guest session or authenticated owner and expire according to the configured short TTL/provider terms.
7. Saving searches, bookmarks, importing bookings or enabling monitoring requires sign-in.

### 8.2 Compare offers for the same hotel

Each offer shows full-stay total where returned, currency, room/rate plan, meal inclusion, cancellation/refund, payment terms, availability, provider, timestamp and freshness. Equivalent rates are grouped separately from known alternatives. Sorting includes lowest total among equivalent offers, best supported cancellation flexibility and lowest total overall with differences clearly labelled. Unknown material fields prevent an equivalent-rate claim.

### 8.3 Choose a provider and complete booking externally

The user selects an offer and follows its authorised deep link. StayDrop may record click-out/attribution only where permitted and disclosed. The provider owns final price, inventory, checkout, payment, confirmation and cancellation terms. StayDrop does not reserve inventory or guarantee the quote.

### 8.4 Connect a completed booking to monitoring

After external booking, the user selects Add Booking / Track This Stay, supplies the URL or PDF, reviews/corrects the reservation and confirms mandatory fields. Monitoring begins only when required fields and a suitable authorised source are present.

### 8.5 Add an existing reservation directly

A traveller who booked elsewhere can start with URL/PDF intake without first completing a StayDrop search.

### 8.6 Review a post-booking alert

The user opens a notification, sees original and alternative totals, match class, source, timestamp, policy differences, gross and estimated net savings, and decides independently whether to visit the provider and switch.

## 9. Functional product requirements

Existing requirement IDs are retained from PRD v4.0. The PR-GUEST and PR-SAFE rows are additive v4.1 requirements created by the owner-approved reconciliation. Full legacy wording and v3.0 detailed requirements remain in the historical source-preservation appendices.

| ID | Product requirement summary | Priority |
|---|---|---|
| PR-ACC-01 | Email/password and Google authentication, sign-out and recovery | P0 |
| PR-ACC-02 | View/update profile and notification preferences | P0 |
| PR-ACC-03 | Independent email, in-app and WhatsApp preferences | P0 |
| PR-ACC-04 | Recorded WhatsApp opt-in; immediate respect for opt-out | P0 |
| PR-ACC-05 | Account deletion request and clear retention/deletion explanation | P0 |
| PR-GUEST-01..04 | Anonymous search through a short-lived guest session; session-scoped results/click-out; expiry and rate limits; no saved/booking features without sign-in | P0 |
| PR-SAFE-01..03 | Permit under-18 accounts only after approved age-appropriate safeguards and any required parent/guardian consent; minimise age/guardian data | P0 |
| PR-SRCH-01..08 | India hotel search; dates/occupancy validation; authorised provider selection; source coverage/freshness; canonical hotel details; partial results; pagination/sorting/filtering | P0 |
| PR-CMP-01..06 | Canonical offer normalisation; full-stay price/terms display; Equivalent/Different/Insufficient labels; safe sort; source freshness; incomplete offers excluded from equivalent winner | P0 |
| PR-OUT-01..04 | Authorised HTTPS deep links; no checkout/payment; checkout price/inventory warning; permitted/disclosed click-out attribution | P0 |
| PR-BKG-01..07 | URL/PDF intake; safe URL validation; manual booking-field entry/correction and user confirmation always available; OCR/LLM extraction only after provider approval; missing fields block monitoring; booking controls; no OTA/card credentials | P0 |
| PR-MON-01..06 | Four best-effort cycles/day at default dispatch windows 00:00, 06:00, 12:00 and 18:00 IST; authorised adapters only; timestamped observations; errors are not observations; correct stop conditions | P0 |
| PR-SAVE-01..02 | Gross vs estimated net savings; unknown costs stay unknown; distinct potential/verified/realised states | P0 |
| PR-HIST-01 | Search snapshots retained only as provider terms permit; post-booking price history | P0 |
| PR-ALERT-01..02 | Deterministic exact-match/freshness/availability/threshold gate; deduplicate unchanged offers | P0 |
| PR-NOTIF-01..02 | Email/in-app; WhatsApp opt-in/approval; informative payload with source and timestamp while avoiding sensitive details | P0 |
| PR-AI-01..03 | OCR/structured extraction and advisory property/room/policy mapping with confidence/evidence; P0 capability gated until an alternative public provider is approved; manual booking entry/correction remains available; AI cannot decide live price, availability or exact equality | P0 |
| PR-AI-04 | Grounded assistant over saved user records; P1; no booking actions or invented live data | P1 |

## 10. Price and rate comparability framework

Pre-booking compares provider offers against one another for the requested hotel and stay. Post-booking compares a new offer against the user-confirmed reservation. Both use a shared canonical model, but their reference points and user labels differ.

| Dimension | Equivalent condition | If different or unknown |
|---|---|---|
| Property | Same canonical hotel with provider mapping and corroborating address/location evidence | Different/ambiguous property is not comparable or requires evidence |
| Dates | Exact check-in and check-out | Not comparable |
| Occupancy | Same rooms, adults, children and relevant child ages | Not comparable |
| Room/bed | Equivalent category, configuration and material capacity/attributes | Difference is an alternative; unknown blocks equivalence |
| Meals | Equivalent meal inclusion and covered guests | Show difference; not equivalent |
| Cancellation | Equivalent refundability, deadline, fee/penalty and policy timezone | Show difference; unknown cannot qualify as equivalent |
| Payment | Equivalent pay-now/pay-later, deposit and restrictions | Show difference |
| Price | Full-stay total payable including taxes/mandatory fees, or explicit incomplete state | Incomplete totals cannot win equivalent ranking or trigger verified savings |
| Currency | Same currency or approved timestamped FX conversion | Mark incomplete until normalised |
| Availability | Available for requested stay at observation time and revalidated where required | Stale/unavailable cannot be promoted as currently bookable |

### Pre-booking labels

- **Equivalent Rate:** same property/stay/occupancy and material room/rate conditions pass deterministic rules; eligible for lowest-equivalent-total sort.
- **Different / Comparable Rate:** same property/stay context but one or more known terms differ; show the exact difference and do not call it like-for-like.
- **Insufficient Data:** total, currency, availability or material fields cannot be verified; informational only and excluded from equivalent ranking.

### Post-booking labels

Retain **Exact Match**, **Comparable Alternative** and **Not Comparable**, with internal states **Needs Evidence**, **Inconclusive** and **Stale**. Only a fresh, available Exact Match with complete total and deterministic evidence may create a verified savings opportunity.

## 11. Price presentation, sorting and savings rules

- Use full-stay total for requested rooms/occupancy as the primary figure. Clearly label per-night/per-room values if full total is unavailable.
- Break out base price, taxes, mandatory fees and optional charges where returned. Unknown compulsory charges mean the total is incomplete.
- Show original currency and any converted value separately, with FX source and timestamp.
- Show freshness by timestamp or provider-defined expiry. Never describe stale observations as live inventory.
- Default sort: lowest total among equivalent offers. A separate lowest-total-overall sort may exist but must label material differences and incompleteness.
- Provider failures and missing inventory are source states, not price data.
- StayDrop never reserves the price; provider checkout is authoritative.
- A click-out, notification open or intention to rebook is not realised savings.

### Savings state model

- **Gross potential savings:** original booking total minus alternative total before estimated switching/cancellation costs, only when totals and match conditions support calculation.
- **Estimated net savings:** gross amount less known cancellation penalties, fees and other supported costs. Unknown costs remain unknown/incomplete; do not treat unknown as zero.
- **Potential savings:** observed estimate, not money saved.
- **Verified opportunity:** Exact Match + fresh/available offer + complete total + configured threshold at observation time.
- **Realised savings:** user-confirmed final new booking total and cancellation/refund outcome; label as user-reported unless independently verified.

Thresholds, cooldowns and minimum improvements remain open configuration decisions.

## 12. Product edge cases

| Scenario | Expected product behaviour |
|---|---|
| Only one source returns offers | Show available offers and disclose limited cross-platform coverage |
| No authorised provider connected | Explain live comparison is unavailable; do not fabricate or scrape |
| Provider returns property but no rate | Show property only if useful, with rate-unavailable state; do not imply a price check |
| Partial provider results | Render successful sources and separate failed/inconclusive states |
| Different provider room names | Use provider IDs and room/bed evidence; uncertain mapping is not equivalent |
| Taxes/mandatory fees missing | Mark total incomplete; exclude from equivalent winner and verified alert |
| Offer expires/disappears before click-out | Recheck if supported; otherwise show last-observed state and checkout warning |
| Cancellation or meal terms differ | Show as alternative with precise difference |
| Currency differs | Preserve source currency; use timestamped FX only if configured and permitted |
| Hotel cannot be mapped | Keep ungrouped or ask for evidence; never merge by name alone |
| Booking details missing from URL/PDF | Ask user to correct fields; do not assume silently |
| Provider outage/rate limit | Bounded retry/backoff; preserve last successful observation |
| Cancellation cost unknown | Estimated net savings is unknown/incomplete, not equal to gross savings |

## 13. User stories

The full US-01 onward user-story table and acceptance summaries are retained in PRD v4.0 source appendix. Core stories cover searching hotels, comparing same-property offers, distinguishing flexible from non-refundable rates, opening provider links, importing existing reservations, monitoring price changes, evaluating equivalence, understanding net savings, receiving consent-based alerts and pausing/stopping monitoring.

## 14. Success metrics and pilot targets

These are proposed pilot measures, not proven historical performance claims. Establish baselines during closed testing and revise after provider access, quotas and costs are known.

- Search success rate by destination, provider and query type.
- Provider coverage and source-level success/partial/error/no-inventory rates.
- Offer completeness: full-stay total, currency, availability and material conditions populated.
- Comparable-offer availability for same hotel/stay across at least two sources.
- Price-display accuracy against provider checkout/validated quote at test time.
- Provider click-through, with affiliate attribution disclosure where applicable.
- Booking activation from submitted URL/PDF to confirmed monitoring.
- Monitoring completion among eligible scheduled checks, with outage reporting.
- Count/value of verified Exact Match opportunities; never mislabel as realised savings.
- False verified alert rate; proposed acceptance target is zero known false verified savings alerts.
- Alert delivery success by channel; source proposes a 98% target for provider acceptance/status, subject to measurement definition.
- Operating cost per search and per active booking/day, including provider, AI, storage, hosting, email and WhatsApp.
- Registered user cap of 100; active-booking cap is separately configured.

## 15. Trust, privacy and user communication

- Explain that provider searches share destination, stay dates and occupancy with external providers as required.
- Guest searches use a short-lived, opaque guest session, strict rate limits and minimal session data. Guest search data is not a saved user record and is deleted/expired under the approved TTL and provider-contract rules.
- Obtain appropriate consent for booking PDF processing and separate WhatsApp opt-in.
- Permit users under 18 to create and operate accounts only through the approved age-appropriate safeguards and any required parent/guardian consent. Before launch, approve the age-assurance approach, consent evidence, guardian workflow where required, privacy notice, account recovery/deletion path, support escalation and vendor eligibility for minors.
- Do not collect date of birth or guardian details unless the approved age/safeguard design requires them; keep age/consent records access-controlled and minimise retention.
- Until an alternative AI provider is approved for public use—including use involving minors where applicable—disable all public AI/OCR/LLM requests. Gemini is restricted to permitted internal synthetic/redacted testing. Manual booking entry, review and correction must remain available.
- Never request/store OTA passwords, session cookies, card numbers, CVV or payment credentials.
- Keep PDFs private; mask booking references and guest details in list views, notifications and URLs.
- Publish separate retention policies for searches, provider snapshots, PDFs, extracted fields, alerts and security records.
- Provide access, correction, export and deletion pathways subject to applicable retention obligations.
- Disclose affiliate/attribution links. Ranking must not secretly favour a provider because of commission.
- Explain that prices/availability may change and provider checkout is authoritative.
- Review applicable Indian privacy rules, child/minor safeguards, partner terms and vendor data transfers before launch. This PRD is not legal advice.

## 16. Constraints, assumptions and dependencies

| Item | Status | Treatment |
|---|---|---|
| India hotels only; all ages including under-18 users subject to safeguards; English MVP; free pilot; 100 registered-user ceiling | Confirmed product direction | P0 baseline; age/consent implementation is a launch gate |
| Four checks per 24 hours for active eligible bookings | Confirmed | Best effort under provider limits and outages |
| Default monitoring windows of 00:00, 06:00, 12:00 and 18:00 IST | Owner-approved | One central dispatcher; queue completion may lag; provider quotas/outages remain authoritative |
| Email/in-app; WhatsApp with separate opt-in | Confirmed | Provider route/templates must be approved |
| Original URL and private PDF booking intake | Confirmed | User review/correction before monitoring |
| Pre-booking search and cross-provider comparison | Product direction | P0 core capability |
| Anonymous guest search | Owner-approved | Short-lived guest session; no saved searches/bookings/monitoring; rate limits and expiry required |
| Authentication for persistent features | Owner-approved | Required for saved searches, bookmarks, booking imports, monitoring, account-linked history and alerts |
| Under-18 account eligibility | Owner-approved direction | Age-appropriate safeguards and any required guardian consent must be designed and reviewed before public launch |
| P0 OCR/extraction/mapping assistance | Confirmed priority; release-gated | Public processing disabled until an alternative provider is approved; manual entry/correction is mandatory fallback |
| Public AI provider | Open dependency | Approve a non-Gemini alternative for intended audience/data before public AI enablement; Gemini remains internal testing only |
| Grounded conversational support assistant | Confirmed P1 | Post-pilot; same AI provider approval and data safeguards apply |
| Search quote retention | Proposed / contract-dependent | Apply provider-specific permitted TTL and fields |
| First authorised demand-side search provider(s) | Launch-critical dependency | Prove full search → offer → comparison → link-out flow |
| Provider display, deep-link, caching and attribution rules | Open | Review before provider launch |
| Per-user/global active-booking cap and search limits | Open | Configure independently of 100-user registration ceiling |
| Search latency and provider timeout budgets | Open | Decide before performance testing |
| Offer freshness and recheck policy | Open | Source-specific policy |
| Savings threshold, cooldown and minimum improvement | Open | Decide before alerts pilot |
| WhatsApp BSP and hosting/data region | Open | Security, privacy, cost and latency review |
| Age assurance, guardian workflow where applicable, minor-specific support and retention | Open implementation/legal dependency | Approve before allowing under-18 account registration in public service |
| PDF size/page limit and retention | Open | Decide before real PDF acceptance |
| Alternative public AI provider and processing terms | Open launch dependency | Approve consumer/minor use, data categories, region, retention, security and cost before public AI enablement |

## 17. Risks and mitigations

- **Provider access unavailable or insufficient:** gate launch claims; keep disabled/unavailable states honest; do not substitute unauthorised scraping.
- **False hotel/rate match:** use canonical IDs and corroborating evidence; deterministic tests; unknown material fields block equivalence.
- **False savings alert:** only successful fresh exact matches with complete totals and configured threshold may alert; deduplicate unchanged offers.
- **Provider quote changes:** show source and timestamp/freshness; provider checkout remains final authority.
- **Privacy or document exposure:** private storage, user ownership, minimal data transfer, retention and deletion workflows.
- **AI hallucination or extraction error:** confidence/evidence, schema validation, user confirmation and deterministic authority.
- **Provider quota/cost growth:** provider-specific controls, per-user/global limits, retries with jitter, budgets and circuit breakers.
- **Notification misuse:** separate preferences and explicit WhatsApp consent; record opt-in/opt-out and delivery outcomes.
- **Ambiguous net savings:** leave unknown switching/cancellation costs unknown; clearly distinguish estimated from realised savings.

## 18. MVP acceptance criteria

1. A visitor can search an India destination or hotel without signing in using a short-lived guest session; authenticated users can also search.
2. Guest search sessions are scoped, rate-limited, expire automatically and cannot access another guest's searches or persistent account data.
3. Saving searches, bookmarks, importing bookings, activating monitoring and accessing account-linked history/alerts require authentication.
4. The account flow supports users under 18 only after the approved age-appropriate safeguards and any required parent/guardian consent workflow are implemented and tested.
5. At least two independent sources, or an approved aggregator with distinct underlying-source attribution, are contractually and technically authorised and return auditable offers.
6. At least two provider offers for the same canonical hotel can be compared when inventory allows; single-source coverage is disclosed.
7. Offers show source, freshness, full-stay total where available, currency, taxes/fees, room/rate and material booking terms.
8. Different/incomplete rates are never presented as equivalent or lowest like-for-like prices.
9. Authorised deep links open provider offers; StayDrop does not collect payment or create reservations.
10. URL/PDF booking import supports manual entry/correction and user confirmation before monitoring. If no approved public AI provider is available, all booking-intake tasks remain completable without OCR/LLM processing.
11. Public AI requests remain disabled until a non-Gemini alternative provider is explicitly approved for the intended audience, including minors where applicable, and for the relevant data categories. Gemini remains restricted to permitted internal synthetic/redacted testing and is not enabled for public use under this baseline.
12. OCR/structured extraction and advisory mapping remain P0 capabilities but are enabled publicly only after the AI approval gate passes; AI never makes authoritative comparison or savings decisions.
13. Four monitoring cycles/day are initiated at 00:00, 06:00, 12:00 and 18:00 IST for eligible active bookings, subject to quotas and state; late/deferred/failed runs are visible and are not treated as price observations.
14. Match classifications and field-level reasons are correct and traceable.
15. Gross, estimated net, potential, verified and realised savings are distinct; unknown costs remain unknown.
16. Email/in-app alerts work; WhatsApp is consent- and approval-gated.
17. Provider errors, stale offers and incomplete responses cannot create price movements or verified alerts.
18. Database row-level security and API ownership prevent cross-user access; guest-session tests prevent cross-session access.
19. Retention, deletion, backup, incident handling, provider terms, minor safeguards and coverage disclosures are documented and tested.
20. Pilot registered users are capped at 100, with independent search/request/active-booking limits.

## 19. Remaining decisions and release dependencies

The following items remain genuinely open; owner-approved choices are not reopened by this list.

| Decision | Why it matters | Required gate |
|---|---|---|
| Two-source availability and commercial/attribution model | Determines whether cross-platform comparison can truthfully launch | Search MVP launch |
| Provider capability matrix | Search and repeat-monitoring permissions may differ | Before each provider enablement |
| Search results latency/partial-result timeout | UX and performance expectations | Performance test plan |
| Offer freshness/recheck window | Whether an offer may be labelled current/bookable | Comparison implementation |
| Active booking cap; search/user/day caps | Controls cost and provider quotas | Pilot launch |
| Savings thresholds/cooldown | Alert accuracy and user trust | Alerts pilot |
| Retention/TTL per data class and guest-session TTL | Provider contracts, privacy and guest data lifecycle | Schema/security freeze |
| Minor age-assurance and guardian-consent implementation | Makes the approved all-ages account policy safe and supportable | Before under-18 account launch |
| Alternative public AI provider and data-processing approval | Public P0 OCR/extraction/mapping cannot be enabled without a permitted provider | Before public AI enablement |
| WhatsApp BSP/templates | Consent, delivery and platform approval | WhatsApp enablement |
| Hosting/data region, RPO/RTO | Residency, recovery and legal review | Production readiness |

## 20. Version precedence and traceability

- This PRD v4.1 is the active product baseline and incorporates owner decisions made on 29 December 2026.
- The v4.0 product direction supersedes v3.0 where pre-booking discovery, comparison and provider handoff are concerned.
- Compatible v3.0 post-booking requirements remain active, including URL/PDF intake, extraction confirmation, four daily checks, exact matching, savings, history, notifications, privacy, account controls and pilot constraints.
- Guest search, all-ages account eligibility subject to safeguards, public AI gating, AI feature priorities and the four default IST monitoring windows are governed by the v4.1 decisions above.
- Technical implementation details stay in the companion SRD/TRD; the PRD defines user-visible outcomes and product commitments.
- The source-preservation appendices are historical, non-normative transcripts. Where they differ from this active v4.1 body, the active body and the current owner decision register take precedence.

## 20. Version precedence and traceability

- The v4.0 product direction supersedes v3.0 where pre-booking discovery, comparison and provider handoff are concerned.
- Compatible v3.0 post-booking requirements remain active, including URL/PDF intake, extraction confirmation, four daily checks, exact matching, savings, history, notifications, privacy, account controls and pilot constraints.
- Earlier v2.0 and v1.0 material reproduced within PRD v3.0 is preserved as historical traceability, not silently treated as the latest release priority.
- Technical implementation details stay in the companion SRD/TRD; the PRD defines user-visible outcomes and product commitments.

---

> **Historical source notice:** The appendices below preserve the original v3.0/v4.0 source transcripts verbatim for traceability. They are not active requirements where they conflict with this reconciled PRD v4.1. Use Sections 1–20 above as the normative product baseline.

# Source preservation appendices

The following appendices retain every source PDF's extracted textual content, including legacy baselines, detailed tables, requirement IDs, examples, decision registers and historical appendices. They are intentionally included in full so no source point is lost during consolidation.

## PRD v3.0 — complete source-preservation transcript

> The following is the complete text extraction of the supplied PDF, retained page-by-page for traceability. Original page order and wording are preserved; only Markdown page wrappers have been added. Tables may retain PDF text-layout spacing.

### PRD v3.0 — PDF page 1

```text
                                                  STAYDROP
                            ELABORATED PRODUCT REQUIREMENTS DOCUMENT
                                                 Version 3.0 | 03 November 2026


    India hotel market • All travellers • English • Free initial MVP • Up to 100 registered users




StayDrop PRD v3.0 • Confidential working draft                                                 Page 1
```

### PRD v3.0 — PDF page 2

```text
 PART I — PRESERVED PRD v2.0 BASELINE
 Complete prior v2.0 content is carried forward, including requirements, tables, assumptions and decision register.

 STAYDROP

 Product Requirements Document

 Elaborated product specification | Version 2.0

   Product                                                                       StayDrop - post-booking hotel price monitoring

   Market                                                                        Hotels located in India only

   Audience                                                                      All travellers

   Platform                                                                      Responsive web application

   Language                                                                      English

   Version                                                                       2.0 - Draft baseline

   Date                                                                          03 November 2026

   Initial capacity                                                              Up to 100 registered users

   Commercial model                                                              Free initial MVP


 Document status: Draft for product and engineering review

 Prepared from StayDrop PRD v1.0, StayDrop SRD v1.0, user-confirmed decisions, and clearly-labelled design recommendations.

 Document purpose and how to read this version
 This document expands the six-page StayDrop PRD v1.0 into a product specification that can guide UX, engineering, testing and
 pilot decisions. It preserves the original product proposition: a traveller submits an existing hotel booking, StayDrop checks
 permitted sources for lower comparable prices, and the traveller independently decides whether to cancel and rebook.

 Requirement status is intentionally distinguished. “Confirmed” means directly selected by the product owner or present in the
 supplied v1.0 documents. “Proposed” means a recommendation added to make the product buildable. “Open” means a decision
 still required before launch. Provider access and legal compliance must be independently confirmed before production use.

   Important scope rule StayDrop does not cancel reservations, book replacement rooms, guarantee lower prices, or represent a price difference as realised
   savings before the user actually rebooks.


 1. Executive summary

 StayDrop is a post-booking hotel price monitoring service for travellers booking hotels located in India. A user submits an existing
 reservation by pasting its original booking URL or uploading its PDF confirmation. StayDrop extracts and validates the booking
 conditions, then uses authorised hotel-data APIs to perform scheduled price checks four times per day. When a lower offer is
 found, the system classifies the offer, explains differences, calculates gross and estimated net savings, and notifies the user
 through email, in-app notifications and WhatsApp where the user has opted in.

 The initial MVP is free to users and is designed for up to 100 registered accounts. It is an automated API-first product; manual price
 checking is not the operating model. The system must not scrape booking websites without permission. The MVP can only claim
 automated coverage for providers with approved access and technically suitable search/availability capabilities.

   Product decision                                                              Baseline

   Geography                                                                     Hotels located in India only

   Target audience                                                               All travellers

   Language                                                                      English

   Booking intake                                                                Original booking URL and PDF confirmation upload

   Monitoring                                                                    Automated through approved API integrations

   Cadence                                                                       Four times per day

   Notifications                                                                 Email, in-app and WhatsApp

   User price                                                                    Free during initial MVP

   User capacity                                                                 Up to 100 registered users

   Payments                                                                      No payment collection or payment gateway in the initial MVP




StayDrop PRD v3.0 • Confidential working draft                                                                                                       Page 2
```

### PRD v3.0 — PDF page 3

```text
 2. Product vision, mission and principles

 2.1 Vision
 Become a trusted hotel price-monitoring platform for Indian travellers, helping people make smarter booking decisions and avoid
 missing genuine savings opportunities.

 2.2 Mission
 Reduce the effort and uncertainty involved in checking whether an existing hotel reservation can be replaced with a genuinely
 better offer, while keeping the traveller in control of every booking decision.

 2.3 Product principles
 Comparability before savings: do not call an offer a price drop unless the booking conditions are equivalent.

 Transparency before persuasion: show the source, timestamp, price composition, cancellation terms and assumptions.

 User control: the user alone decides whether to cancel, rebook, pause or remove a booking.

 Authorised data only: use provider APIs and integrations under valid partner terms; do not rely on unauthorised scraping.

 AI assists; rules decide: AI can extract and interpret information, but deterministic validations control price-match and savings
 status.

 Privacy by design: collect only booking data required for monitoring and protect uploaded confirmations and contact details.

 No false certainty: failed checks, stale offers and incomplete conditions are not evidence of a price movement.

 3. Problem statement and opportunity

 Travellers often book hotels weeks or months before check-in. Prices and availability can change after booking. Users may miss
 savings because they do not repeatedly compare the same property and dates, because booking terms differ between offers, and
 because cancellation conditions or fees can be difficult to assess.

 StayDrop addresses this problem by automating permitted price checks and presenting a decision-ready comparison. Its value is
 not simply finding the lowest displayed price; its value is distinguishing a genuinely equivalent offer from an apparently cheaper but
 materially different offer.

 4. Target market, users and personas

 Initial geographic scope is hotels located in India. The target audience is all travellers, including leisure travellers, couples, families,
 students, budget-conscious travellers and business travellers. These groups are not separate product tiers in the initial MVP.

   Persona                                        Need                                             Product value

   Budget-conscious traveller                     Avoid overpaying after booking; understand       Automated checks, clear net-savings estimate and
                                                  whether switching is worthwhile.                 cancellation context.

   Family or group traveller                      Compare multi-guest and multi-room conditions    Occupancy-aware extraction and comparison;
                                                  accurately.                                      transparent room and meal differences.

   Business traveller                             Reduce repeated manual checking and get useful   Scheduled monitoring and concise notifications.
                                                  alerts.

   Occasional leisure traveller                   Understand an unfamiliar booking confirmation    PDF extraction, plain-language explanations and
                                                  and possible savings.                            user-controlled actions.


 5. Product goals and non-goals

 5.1 Goals
 Enable users to submit an existing India hotel reservation using a booking URL or PDF confirmation.

 Extract booking details and require the user to confirm them before monitoring begins.

 Automatically check authorised price sources four times per day for active bookings.

 Identify exact lower-priced offers and separately label non-equivalent alternatives.

 Show original price, alternative price, gross difference, estimated net savings, source and timestamp.

 Deliver verified price-drop alerts through user-selected supported channels.

 Provide an understandable booking dashboard and price history.

 Operate a free pilot for up to 100 registered users while measuring coverage, accuracy and operating cost.




StayDrop PRD v3.0 • Confidential working draft                                                                                               Page 3
```

### PRD v3.0 — PDF page 4

```text
 5.2 Non-goals for the initial MVP
 Automatic cancellation, modification or rebooking of the original reservation.

 Storing hotel account passwords, payment-card information or user login credentials for OTAs.

 Unauthorised scraping, browser automation that bypasses access controls, or circumvention of provider limits.

 Guaranteeing a lower price, guaranteed inventory, or guaranteed refund/cancellation outcome.

 Collecting payment or charging subscriptions during the free initial MVP.

 International hotel coverage, native Android/iOS applications, travel-agent products or other travel categories.

 6. Scope and release priorities

 6.1 Initial MVP - required
   Capability                                                                       MVP requirement

   Account                                                                          Email/password and Google login, secure sessions, profile and account
                                                                                    deletion.

   Booking intake                                                                   Paste booking URL or upload PDF confirmation.

   Extraction and confirmation                                                      OCR/LLM-assisted extraction; user reviews and confirms all material
                                                                                    booking fields.

   Automated monitoring                                                             Four scheduled checks per day through approved provider APIs.

   Comparison                                                                       Exact Match, Comparable Alternative and Not Comparable classifications.

   Savings                                                                          Gross and estimated net savings; potential, verified and realised status
                                                                                    definitions.

   Dashboard                                                                        Active bookings, monitoring state, latest check, price history and alerts.

   Notifications                                                                    Email, in-app and WhatsApp with appropriate user opt-in and platform
                                                                                    approvals.

   AI assistance                                                                    Core extraction, hotel identity, room and policy assistance; deterministic
                                                                                    validation remains authoritative.

   Operations                                                                       Background job logging, provider-health alerts, retry handling and basic
                                                                                    service telemetry.



 6.2 Post-pilot / later releases
 Broader provider coverage after partner approval, technical certification and commercial review.

 Expanded AI support assistant capabilities and richer conversational booking explanations.

 Advanced trend analysis, personalised recommendations and additional notification options.

 Premium plans, affiliate revenue, referral programmes or agency products only after separate product and legal review.

 Mobile applications and international hotel coverage.

   Release gate The MVP must not be described as monitoring all listed platforms until each integration is live, authorised and validated for the specific
   search-and-rate-comparison use case.


 7. Supported booking sources and provider targets

 The user-selected targets are Booking.com, MakeMyTrip, Goibibo, Agoda, Expedia, Cleartrip and hotel direct-booking sources. The
 original booking source is used to identify the existing reservation context; comparison may query any authorised source that can
 return a suitable offer for the same hotel and stay conditions.

   Target                                                                           Product treatment

   Booking.com                                                                      Priority target; use a suitable approved demand/affiliate integration. Do not
                                                                                    confuse supply connectivity APIs with consumer rate-shopping capability.

   MakeMyTrip                                                                       Priority target; obtain partner documentation that supports hotel
                                                                                    shopping/availability and terms required for comparison.

   Goibibo                                                                          Priority target; validate whether an approved rate-shopping API is available
                                                                                    under partner terms.

   Agoda                                                                            Priority target; verify a demand-side rate retrieval capability. Supply APIs for
                                                                                    pushing hotel rates to Agoda are not automatically suitable.



StayDrop PRD v3.0 • Confidential working draft                                                                                                               Page 4
```

### PRD v3.0 — PDF page 5

```text
   Target                                                                  Product treatment

   Expedia                                                                 Priority target; apply for partner access and confirm Rapid API scope and
                                                                           India inventory coverage.

   Cleartrip                                                               Priority target; obtain current partner approval, API version and commercial
                                                                           terms before implementation.

   Hotel direct                                                            Connect to a hotel booking engine, CRS or authorised distribution partner on
                                                                           a property-by-property basis; there is no assumed universal endpoint.


 Provider access is a launch dependency, not a guaranteed feature. The product must show an honest “source unavailable/not
 covered” state when an authorised provider cannot return an offer. A failed provider check must never be represented as a higher
 price, a lower price or evidence of no availability.

 8. Primary user journeys

 8.1 Register and start
 1. User opens the responsive web application and creates an account or signs in.

 2. User reviews the privacy notice and chooses notification preferences, including a separate WhatsApp opt-in.

 3. User reaches the dashboard and selects Add booking.

 8.2 Add a booking by URL
 1. User pastes the original booking URL.

 2. System validates the URL scheme and hostname against permitted domains, extracts a source identifier where possible, and
 sanitises sensitive query parameters.

 3. System does not log in to the OTA account or scrape protected pages. If an authorised API cannot resolve booking conditions,
 the user is asked to upload the PDF or complete missing fields.

 4. System displays extracted or user-entered details for confirmation.

 8.3 Add a booking by PDF
 1. User uploads a PDF confirmation using a private upload flow.

 2. System validates file type, size, page count and file safety before processing.

 3. OCR and LLM extraction identify booking fields and return field-level confidence and evidence snippets.

 4. User reviews and corrects missing or uncertain fields; no monitoring begins until required fields are confirmed.

 5. The original file is retained only under the published retention policy and is never exposed publicly.

 8.4 Monitor and alert
 1. A booking enters Monitoring only after required conditions are confirmed and at least one suitable source is configured.

 2. The system schedules four check cycles per 24 hours, subject to provider limits and retry/backoff rules.

 3. Every successful observation stores provider, timestamp, total price, currency, availability, room/rate terms and comparison
 result.

 4. A lower exact match that satisfies the configured alert threshold creates a verified price-drop event and sends notifications to
 opted-in channels.

 5. The user opens the alert, reviews the offer and independently follows the provider link to make any new booking.

 9. Functional product requirements

 9.1 Account and preferences
   ID                                            Requirement                                         Priority

   PR-ACC-01                                     Users can register and sign in using                P0
                                                 email/password or Google login, sign out and
                                                 reset access securely.

   PR-ACC-02                                     Users can view and update profile details and       P0
                                                 notification preferences.

   PR-ACC-03                                     Users can independently enable/disable email,       P0
                                                 in-app and WhatsApp notifications.



StayDrop PRD v3.0 • Confidential working draft                                                                                                   Page 5
```

### PRD v3.0 — PDF page 6

```text
   ID                                            Requirement                                           Priority

   PR-ACC-04                                     WhatsApp notifications require recorded, explicit     P0
                                                 opt-in and must respect opt-out.

   PR-ACC-05                                     Users can request account deletion and receive a      P0
                                                 clear explanation of data deletion/retention.



 9.2 Booking submission and confirmation
   ID                                            Requirement                                           Priority

   PR-BKG-01                                     A user can add a booking from an original URL or      P0
                                                 PDF confirmation.

   PR-BKG-02                                     The system validates URL hostnames, scheme,           P0
                                                 redirects and unsafe destinations.

   PR-BKG-03                                     The system extracts or collects property, location,   P0
                                                 check-in/out, guest/room counts, room type, meal,
                                                 cancellation, payment and total-price data.

   PR-BKG-04                                     The user can edit and confirm extracted values        P0
                                                 before monitoring.

   PR-BKG-05                                     Incomplete or ambiguous required fields block         P0
                                                 monitoring and are explained to the user.

   PR-BKG-06                                     The user can view, pause, resume, stop and            P0
                                                 remove their booking.

   PR-BKG-07                                     No OTA username, password, session cookie or          P0
                                                 payment card is requested or stored.



 9.3 Automated price monitoring
   ID                                            Requirement                                           Priority

   PR-MON-01                                     Active bookings are checked four times per day        P0
                                                 using scheduled background jobs.

   PR-MON-02                                     Only authorised provider adapters may query           P0
                                                 offers.

   PR-MON-03                                     Each check records source, timestamp, request         P0
                                                 outcome and the offer conditions returned.

   PR-MON-04                                     Provider failure, timeout, rate limit or incomplete   P0
                                                 response is recorded as a failed/inconclusive
                                                 check, not a price result.

   PR-MON-05                                     Monitoring stops after checkout or when the user      P0
                                                 stops/removes the booking.

   PR-MON-06                                     The cadence and source selection are                  P0
                                                 configurable without changing application code.



 9.4 Price classification
   Class                                         Definition                                            Savings treatment

   Exact Match                                   Same property, exact stay dates, same                 May qualify as a verified comparable price drop.
                                                 room/occupancy and equivalent meal,
                                                 cancellation, payment, tax and mandatory-fee
                                                 conditions.

   Comparable Alternative                        A useful alternative with one or more disclosed       Display differences; do not label as an equivalent
                                                 differences, such as room category, meal,             verified price drop.
                                                 flexibility or payment terms.

   Not Comparable                                Different property/dates/occupancy or a material      Do not calculate verified savings or send a
                                                 mismatch or insufficient evidence.                    price-drop alert.


 Exact matching must be conservative. If a material condition cannot be verified, the offer must not be promoted to Exact Match. AI
 similarity scores may help rank candidates but cannot override missing rate rules or deterministic checks.

 9.5 Savings and price presentation

StayDrop PRD v3.0 • Confidential working draft                                                                                                       Page 6
```

### PRD v3.0 — PDF page 7

```text
   Term                                                                         Product definition

   Gross potential savings                                                      Original booked total minus alternative total for a verified comparable offer,
                                                                                before known cancellation/change costs.

   Estimated net savings                                                        Gross potential savings minus known cancellation charges, non-refundable
                                                                                amounts, new booking fees or other known switching costs. Unknown costs
                                                                                must be shown as unknown, not zero.

   Potential savings                                                            An estimate based on a currently observed offer; not yet realised by the user.

   Verified savings opportunity                                                 An Exact Match offer whose current availability, total price and required
                                                                                conditions were verified by an authorised source at the recorded time.

   Realised savings                                                             The actual difference after the user independently cancels/rebooks and
                                                                                confirms the new total and refund/cancellation outcome. Do not infer this
                                                                                automatically.

   Display requirement Always display the observation timestamp and provider. A quote can change or disappear after the check; the system must not imply
   that the price is reserved.



 9.6 Dashboard and price history
 Show active, paused, completed and attention-required bookings.

 Show current monitoring state, last successful check, next scheduled check and provider coverage.

 Show original booking total, latest exact comparable offer, estimated savings and alert history.

 Display a price-history timeline with timestamps and source labels; gaps must not be interpolated as actual prices.

 Show alternatives separately from verified equivalent price drops.

 9.7 Notification requirements
 Email, in-app and WhatsApp are the selected MVP channels.

 An in-app alert is persisted even if an external notification fails.

 WhatsApp must use an approved WhatsApp Business Platform route, explicit opt-in and the applicable approved message
 templates for business-initiated notifications.

 Notification content includes hotel, dates, original price, alternative total, gross and estimated net savings, match classification,
 source, observation time and a link to review details.

 Deduplicate repeated alerts for the same offer; send a new alert only when the offer materially changes or a configured
 improvement threshold is met.

 Record delivery attempts and provider message identifiers/status where available.

 9.8 AI-powered experiences
   Capability                                         User value                                           Boundary

   OCR                                                Read text and tables from PDFs.                      OCR output is untrusted until field validation and
                                                                                                           user confirmation.

   LLM extraction                                     Interpret irregular booking confirmations and        Return structured JSON with confidence and
                                                      normalise fields.                                    evidence; do not invent missing values.

   Hotel entity matching                              Identify the same property across providers.         Use provider IDs, address/location and
                                                                                                           deterministic signals; uncertain matches require
                                                                                                           conservative handling.

   Room matching assistance                           Suggest equivalent room categories and bed           AI suggestion is not proof of equivalence; exact
                                                      configurations.                                      match requires rate/product evidence.

   Policy interpretation                              Explain cancellation and meal conditions.            Preserve original policy text; flag ambiguous
                                                                                                           terms; no legal/financial guarantee.

   AI support assistant                               Answer questions about the user’s booking,           Ground answers in stored booking/price events,
                                                      checks and savings.                                  cite timestamps, do not cancel/rebook or invent
                                                                                                           live prices.


 10. Product rules and edge cases




StayDrop PRD v3.0 • Confidential working draft                                                                                                          Page 7
```

### PRD v3.0 — PDF page 8

```text
   Scenario                                                                     Expected behaviour

   Hotel cannot be identified                                                   Ask user to confirm property details or mark the booking as unable to
                                                                                monitor; do not match by name alone.

   Room type missing                                                            Request user input or preserve as unknown; no Exact Match until resolved.

   Child ages missing where provider requires them                              Request missing ages before a reliable occupancy comparison.

   Alternative rate is non-refundable                                           Classify as Comparable Alternative unless original terms are also equivalent.

   Meals differ                                                                 Show as a different option, not an equivalent drop.

   Taxes/fees absent                                                            Mark total as incomplete and do not issue a verified savings alert.

   Provider API is down or rate-limited                                         Retry under backoff; show last successful check and current status; never
                                                                                treat as a price observation.

   Offer sells out before user opens it                                         Mark offer stale/unavailable after revalidation; preserve historical observation
                                                                                with timestamp.

   Currency differs                                                             Store original currency and amount; convert only with a timestamped FX
                                                                                source and show converted value and rate timestamp.

   Cancellation cost unknown                                                    Show net savings as “cannot be calculated yet” or a range only when
                                                                                grounded; never assume zero.

   User pauses monitoring                                                       Cancel future due jobs; retain existing history according to retention policy.

   Booking is cancelled or checkout occurs                                      Stop monitoring and mark completed/stopped; retain data only under the
                                                                                retention policy.


 11. User stories

   ID                                                User story                                             Acceptance summary

   US-01                                             As a traveller, I want to paste my booking URL so      URL is validated; fields are resolved or clearly
                                                     that I can start monitoring without re-entering        requested; user confirms.
                                                     everything.

   US-02                                             As a traveller, I want to upload my PDF                Safe upload, extraction preview, field confidence
                                                     confirmation so that booking conditions can be         and correction path.
                                                     extracted.

   US-03                                             As a traveller, I want checks four times a day so      Four scheduled cycles per 24h while active and
                                                     that I do not have to recheck manually.                source-authorised.

   US-04                                             As a traveller, I want to know whether a cheaper       Offer classification and difference explanations
                                                     room is truly equivalent.                              are displayed.

   US-05                                             As a traveller, I want gross and estimated net         Both values and unknown assumptions are
                                                     savings so that I can consider cancellation costs.     visible.

   US-06                                             As a traveller, I want an alert on my chosen           Preferences, WhatsApp opt-in and deduplication
                                                     channels when a verified drop occurs.                  are respected.

   US-07                                             As a traveller, I want to pause or stop monitoring.    Future jobs stop and state is visible.

   US-08                                             As a traveller, I want an AI assistant to explain my   Answers are grounded in saved data and do not
                                                     booking and price comparison.                          execute booking actions.


 12. Success metrics and pilot targets

 The following are proposed pilot targets, not historical performance claims. Establish a baseline during closed testing and revise
 targets after provider coverage and rate limits are known.

   Metric                                                                       Definition / proposed pilot target

   Registration                                                                 Number of registered accounts; capacity ceiling: 100 during initial MVP.

   Booking activation                                                           Share of submitted bookings that pass user confirmation and enter
                                                                                Monitoring.

   Monitoring completion                                                        At least 95% of scheduled checks complete successfully when the source
                                                                                provider is operational and the booking is eligible.

   Source coverage                                                              Share of monitored bookings with at least one authorised provider capable of
                                                                                returning suitable offers; report provider-level coverage.

   Match quality                                                                Zero known false Exact Match price-drop alerts in acceptance testing; track
                                                                                user-reported mismatch rate.




StayDrop PRD v3.0 • Confidential working draft                                                                                                          Page 8
```

### PRD v3.0 — PDF page 9

```text
   Metric                                                                    Definition / proposed pilot target

   Alert delivery                                                            At least 98% of notification attempts receive a successful provider
                                                                             acceptance/status, measured separately by channel.

   Savings opportunity                                                       Count and value of verified exact-match opportunities; keep separate from
                                                                             realised savings.

   False-alert rate                                                          Target zero false verified savings alerts in UAT and pilot review.

   Retention                                                                 Active users and active monitored bookings over time.

   Operating cost                                                            Cost per active booking per day, including API, AI, storage and WhatsApp
                                                                             messaging costs.


 13. Trust, privacy and user communication

 Explain what booking and contact information is collected and why.

 Obtain clear consent for processing uploaded booking confirmations and for each optional notification channel.

 Provide a separate WhatsApp opt-in and simple opt-out.

 Do not request OTA passwords or payment-card details.

 Protect original PDFs and avoid exposing booking references or guest personal information in notification previews.

 Publish retention periods for source documents, extracted data, price observations and account records.

 Offer account and booking deletion controls subject to lawful retention obligations.

 Clearly state that price and inventory are checked at a point in time and can change before the user rebooks.

 14. Constraints, assumptions and dependencies

   Type                                          Item                                                    Status

   Confirmed                                     India hotels only; all travellers; English; four        Confirmed by product owner
                                                 checks/day; Email, in-app and WhatsApp; free
                                                 MVP; 100 registered-user capacity.

   Confirmed                                     Booking URL and PDF confirmation are the two            Confirmed by product owner
                                                 intake methods selected.

   Confirmed                                     All six AI capabilities are in product scope.           Confirmed by product owner

   Proposed                                      Exact Match / Comparable Alternative / Not              Working default; confirm before build freeze
                                                 Comparable classification.

   Proposed                                      Retain Next.js, TypeScript, Tailwind, shadcn/ui,        Working default; confirm before build freeze
                                                 Supabase, Trigger.dev, Resend and Vercel.

   Proposed                                      Core extraction and matching before advanced AI         Working rollout sequence
                                                 support assistant.

   Open                                          Maximum number of active monitored bookings             Must be set before pilot
                                                 per user.

   Open                                          Alert threshold (minimum absolute/percentage            Must be set before pilot
                                                 savings) and re-alert cooldown.

   Open                                          PDF size/page limits and document retention             Must be set before pilot
                                                 duration.

   Dependency                                    At least one authorised provider with suitable          Launch-critical
                                                 rate-shopping capability and India inventory.

   Dependency                                    WhatsApp Business account/provider onboarding,          Launch-critical for WhatsApp channel
                                                 opt-in and template approvals.

   Dependency                                    Budget for provider API calls, AI inference,            Launch-critical
                                                 hosting, email and WhatsApp fees despite free
                                                 user pricing.


 15. Risks and mitigations

   Risk                                          Impact                                                  Mitigation

   No approved rate-shopping API access          Automated monitoring cannot reliably launch             Secure one suitable provider integration before
                                                 across chosen platforms.                                pilot; stage additional providers; never scrape as a
                                                                                                         workaround.




StayDrop PRD v3.0 • Confidential working draft                                                                                                       Page 9
```

### PRD v3.0 — PDF page 10

```text
   Risk                                              Impact                                               Mitigation

   Provider API is not intended for consumer price   Incorrect integration or contract breach.            Review API purpose, partner eligibility, permitted
   search                                                                                                 data use, caching and redistribution before
                                                                                                          implementation.

   AI extraction error                               Incorrect booking conditions create false matches.   Field-level confidence, user confirmation and
                                                                                                          deterministic validation.

   Room/rate ambiguity                               Cheaper but non-equivalent offers appear as          Conservative matching; show non-equivalent
                                                     savings.                                             options separately.

   Changing availability/prices                      Offer no longer available when user clicks.          Freshness timestamp, revalidation and explicit
                                                                                                          no-reservation warning.

   Free model has uncontrolled variable costs        Pilot becomes financially unsustainable.             Rate limits, active-booking cap, provider budget
                                                                                                          alerts and cost-per-booking monitoring.

   WhatsApp delivery unavailable or costly           Expected notification channel fails or incurs        Opt-in, approved templates, delivery status,
                                                     unplanned cost.                                      channel fallback and budget controls.

   Booking PDF contains sensitive data               Privacy or security incident.                        Private storage, restricted access, malware
                                                                                                          scanning, data minimisation and retention
                                                                                                          controls.


 16. Acceptance criteria for the initial MVP

 1. A user can register, sign in and manage notification preferences.

 2. A user can submit a booking URL or PDF confirmation.

 3. Booking information is extracted or collected, reviewed and confirmed before monitoring.

 4. The system performs four scheduled checks per day for active bookings using at least one approved, technically suitable
 provider integration.

 5. Each observation includes source, timestamp, price, currency, availability and relevant room/rate conditions.

 6. Exact Match, Comparable Alternative and Not Comparable results are displayed correctly.

 7. Gross potential savings and estimated net savings are calculated and labelled separately.

 8. Potential, verified opportunity and realised savings are never conflated.

 9. Email, in-app and opt-in WhatsApp notifications can be delivered and deduplicated.

 10. Users can pause, resume, stop and remove bookings.

 11. Provider errors cannot create false price-drop alerts.

 12. The system demonstrates user-level data isolation and documented retention/deletion behaviour.

 13. Pilot capacity is capped at 100 registered accounts and active-booking limits are configurable.

 17. Decisions required before build freeze

 Confirm the working three-level price classification and the conditions that qualify as Exact Match.

 Confirm final technology stack and production hosting region/data residency approach.

 Set active monitored booking cap per user and overall cap for 100-user pilot.

 Set minimum savings alert threshold and re-alert cooldown.

 Approve PDF size/page limits and document/booking/price-history retention schedule.

 Select the first provider based on signed access, permitted use case, inventory coverage and total cost.

 Decide whether AI support assistant is a launch feature or a post-pilot feature; all six capabilities remain documented in the product
 vision.

 18. Source basis and external references

 This v2.0 draft is grounded in the user-supplied StayDrop PRD v1.0 and SRD v1.0 and the product decisions recorded in the
 conversation. External references below were checked on 03 November 2026. Provider documentation is evidence of published
 capabilities and access requirements, not proof that StayDrop has been accepted as a partner.

 [S1] StayDrop PRD v1.0 (user-supplied, 6 pages).

 [S2] StayDrop SRD v1.0 (user-supplied, 12 pages).

 [R1] Booking.com Demand API overview. Describes accommodation search and supported integration flows subject to partner
 access. https://developers.booking.com/demand/docs/getting-started/overview


StayDrop PRD v3.0 • Confidential working draft                                                                                                      Page 10
```

### PRD v3.0 — PDF page 11

```text
 [R2] Expedia Group Rapid API - getting started. Requires Expedia partner status and implementation launch requirements.
 https://developers.expediagroup.com/rapid/setup

 [R3] Agoda Direct Supply API - getting started. Documents supply-side connectivity; validate demand-side rate retrieval separately.
 https://developer.agoda.com/supply/docs/getting-started

 [R4] Cleartrip Hotel API FAQs. Published integration steps describe partner contact, staging, API credentials and search/rate-rule
 flows; verify current status before relying on it. https://www.cleartrip.com/faq/api/hotel/

 [R5] MakeMyTrip myBiz Travel Request API. Published API concerns corporate travel request flows; not evidence by itself of a
 public consumer rate-shopping API. https://mybiz.makemytrip.com/integrated-travel-solutions/travel-request-api

 [R6] Booking.com Connectivity Portal. Connectivity partnership availability and its supply-side API scope must not be confused with
 the Demand API. https://connect.booking.com/?lang=en

 [R7] MeitY - Digital Personal Data Protection Rules 2025. Check the latest rules, corrigenda and staged commencement timeline at
 implementation time. https://www.meity.gov.in/documents/act-and-policies/digital-personal-data-protection-rules-2025-gDOxUjMtQ
 Wa?pageTitle=Digital-Personal-Data-Protection-Rules-2025

 [R8] Gazette notification G.S.R. 843(E), 13 November 2025. Sets staggered commencement dates for provisions of the DPDP Act.
 https://egazette.gov.in/WriteReadData/2025/267647.pdf

 [R9] Twilio WhatsApp Business Platform overview and opt-in requirements. Operational documentation summarising opt-in,
 template and 24-hour customer-service-window requirements; current Meta policies govern.
 https://www.twilio.com/docs/whatsapp/api




StayDrop PRD v3.0 • Confidential working draft                                                                                 Page 11
```

### PRD v3.0 — PDF page 12

```text
 PART II — ELABORATED PRODUCT SPECIFICATION
 1.1 Document control and requirement notation
 This is an expanded product-owner specification. It preserves the complete content of the prior StayDrop PRD v2.0 and adds
 implementation-level product detail. It does not replace the Software Requirements Document (SRD), which owns low-level
 architecture, database, API, deployment and technical design.

 Requirement labels: CONFIRMED = explicitly selected by the product owner or present in the supplied baseline; PROPOSED = a
 recommended product rule added for completeness; OPEN = must be decided before the relevant release gate; DEPENDENCY =
 relies on an external provider, approval, policy or service.

 Priority labels: P0 = required for initial MVP; P1 = post-pilot enhancement; P2 = future expansion. A P0 feature may still be gated by
 provider approval or legal readiness.

 1.2 Product context and value proposition
 StayDrop is a post-booking price-monitoring product, not a hotel search engine, online travel agency, booking intermediary or
 cancellation service. The user already has a reservation. StayDrop helps determine whether a better offer can be found for the
 same stay and explains whether switching may be financially worthwhile.

 The core product value is trustworthy comparison. A lower headline rate is not sufficient. The offer must be evaluated using
 property identity, dates, occupancy, room and bed configuration, meal inclusion, cancellation/refund terms, payment conditions,
 taxes, mandatory fees, currency and availability.

 Primary value proposition: Book now. Save when prices drop. StayDrop reduces repeated manual checking and makes price
 changes understandable without taking control of the user's reservation.

 1.3 Product boundaries and explicit exclusions
 StayDrop does not: cancel, amend or rebook an existing reservation; guarantee that a displayed offer remains available; guarantee
 that a hotel will honour a rate; guarantee that the original booking can be cancelled without penalty; guarantee refunds; store OTA
 passwords, session cookies or payment-card information; or bypass access controls, CAPTCHAs, rate limits or partner restrictions.

 The product may provide a link to an alternative offer and explain the user-reported or source-published cancellation terms. The
 user must independently verify final terms with the original booking provider and independently complete any cancellation or new
 reservation.

 The initial MVP is free. It does not collect payments, sell premium subscriptions or require a payment gateway. Earlier pricing ideas
 (■99 per monitored booking, ■199 premium monitoring and custom agency pricing) remain historical business-model hypotheses
 for later validation, not MVP prices.

 1.4 Detailed user segments and needs
   Segment                                Primary job to be done                  Potential friction                    StayDrop response

   Leisure traveller                      Check whether an existing stay can      May not understand rate differences   Plain-language comparison and
                                          be booked for less                                                            clear cancellation caveats

   Budget-conscious traveller / student   Avoid missing a genuine saving          Limited time to recheck rates         Scheduled monitoring and
                                                                                                                        net-savings estimate

   Couple or family                       Compare same dates, guests and          Occupancy, child ages and room        Occupancy-aware extraction and
                                          room needs                              count can alter rates                 matching

   Business traveller                     Reduce manual checking and              Needs concise, timely information     Four scheduled checks and compact
                                          receive useful alerts                                                         notifications

   Frequent traveller                     Monitor multiple future stays           Several bookings can create cost      Booking list, per-booking status and
                                                                                  and notification volume               configurable limits (limits OPEN)

   Travel agent / small agency            Potentially monitor multiple customer   Agency workflow and multi-user        Not in initial MVP; retain as future
                                          stays                                   access not defined                    opportunity



 1.5 Detailed user journey and screen-level expectations
 A. Landing and onboarding
 The landing page explains the post-booking use case, how monitoring works, the supported booking intake methods, the fact that
 monitoring depends on authorised source coverage, the free initial MVP, and the limitation that StayDrop never cancels or rebooks.
 Avoid promising coverage for every listed provider before access is verified.




StayDrop PRD v3.0 • Confidential working draft                                                                                                        Page 12
```

### PRD v3.0 — PDF page 13

```text
 Registration supports email/password and Google login as specified in the original PRD. After registration, the user sees a concise
 explanation of data processing and selects notification preferences. WhatsApp requires a separate, explicit opt-in; it must not be
 preselected.

 B. Add booking – URL path
 The Add Booking flow accepts the original booking URL. The system validates HTTPS, hostname, redirect destinations and URL
 safety. It strips or redacts unnecessary query parameters and does not attempt to access private user accounts. If the URL does
 not contain enough booking detail or an authorised integration cannot resolve it, the user is asked to upload the PDF confirmation
 or enter missing details through a guided correction form.

 C. Add booking – PDF path
 The Add Booking flow accepts a PDF confirmation. The UI explains what data will be extracted and why. The user sees upload
 progress, processing status, extracted fields, confidence/evidence indicators and fields requiring correction. The user must confirm
 the booking before monitoring starts. A failed or low-confidence extraction must not create a silently guessed booking.

 D. Booking review and confirmation
 The confirmation view should group fields into property, stay dates, guests/rooms, room/rate, meal, cancellation/refund, payment,
 taxes/fees, original total, currency, source and booking reference. Sensitive booking references should be masked in general list
 views. The user confirms that the displayed details match their reservation.

 E. Active booking dashboard
 The dashboard lists active, paused, completed and attention-required bookings. Each card/row shows hotel and location,
 check-in/out, original total, monitoring state, last successful check, next scheduled check, source coverage, latest exact
 comparable offer if any, and alert count. Failed checks are shown as operational status, never as a price increase/decrease.

 F. Booking details and price history
 The detail page separates the original reservation, exact matches, comparable alternatives and not-comparable results. The history
 view shows actual observations with timestamps and source labels. Missing observations remain gaps; the chart must not
 interpolate missing prices or imply checks occurred when they did not.

 G. Alert review
 The alert detail view shows the original price, alternative total, gross potential savings, estimated net savings (or why it cannot be
 calculated), match classification, matched and differing conditions, provider, observation time, availability status and outbound offer
 link. It must state that rates and inventory can change before the user acts.

 H. Pause, resume, stop and remove
 Pause suspends future checks but preserves history. Resume validates that the booking has not passed checkout and that at least
 one suitable authorised source remains available. Stop ends monitoring without necessarily deleting the booking record. Remove
 invokes the published deletion/retention workflow and prevents future checks.

 1.6 Detailed booking data requirements
   Data group                                    Fields to capture                                    Product handling

   Property                                      Hotel name, canonical hotel identity,                Do not rely on name-only matching; ambiguous
                                                 address/location, city, state, country, provider     property blocks Exact Match
                                                 property IDs

   Stay                                          Check-in date, check-out date, local property        Exact dates required for Exact Match
                                                 timezone

   Occupancy                                     Adults, children, child ages where required, room    Occupancy must match; missing required ages
                                                 count                                                block reliable comparison

   Room                                          Room category/name, bed configuration,               Unknown room details cannot be silently treated
                                                 occupancy capacity, material amenities if            as equivalent
                                                 available

   Meal                                          Breakfast or other meal inclusion, meal plan         Differences are disclosed and prevent Exact
                                                                                                      Match unless equivalent

   Cancellation                                  Refundability, free-cancellation deadline, penalty   Unknown terms remain unknown; never assume
                                                 amount/terms, cancellation timezone if known         zero penalty

   Payment                                       Pay now/pay later, deposit, prepayment, payment      Material differences are disclosed and can prevent
                                                 restrictions                                         Exact Match

   Price                                         Original total, currency, tax/fee breakdown,         Compare total payable amounts on a like-for-like
                                                 included/excluded charges                            basis




StayDrop PRD v3.0 • Confidential working draft                                                                                                 Page 13
```

### PRD v3.0 — PDF page 14

```text
   Data group                                    Fields to capture                                   Product handling

   Booking source                                Original URL, platform, booking reference if user   URL is sanitised; reference is protected and not
                                                 supplies it                                         exposed in notification previews

   Evidence                                      PDF reference, extraction confidence, source        Retain only according to approved retention policy
                                                 text/evidence spans, user corrections and
                                                 confirmation timestamp



 1.7 Booking lifecycle and product states
   State                                         Meaning                                             Allowed transition / behaviour

   Draft                                         User has started adding a booking but required      Can be edited or discarded
                                                 details are not confirmed

   Processing                                    URL/PDF extraction is in progress                   Show status; retry bounded failures

   Needs attention                               Required fields are missing, ambiguous or low       User corrects details; monitoring remains off
                                                 confidence

   Ready to monitor                              User confirmed required details and a suitable      Schedule initial check
                                                 source is configured

   Monitoring                                    Booking is active and eligible for scheduled        Four scheduled checks/day subject to provider
                                                 checks                                              limits

   Paused                                        User paused monitoring                              No new scheduled checks; history retained

   Completed                                     Checkout date has passed or booking lifecycle       No new checks
                                                 ended

   Stopped                                       User explicitly stopped monitoring                  No new checks; record remains according to
                                                                                                     retention rules

   Unable to monitor                             No suitable authorised source or required data is   Explain reason; allow correction or stop
                                                 available

   Removed / deletion pending                    User requested removal/deletion                     Cancel jobs and apply deletion/retention policy



 1.8 Monitoring cadence and user expectations
 CONFIRMED: four times daily. Product display should describe this as up to four scheduled checks per day, because provider rate
 limits, outages, job retries, booking eligibility and source coverage can prevent an individual check from completing. Do not imply a
 check succeeded merely because it was scheduled.

 PROPOSED: distribute the four check windows across the day using a configurable schedule in the relevant property timezone,
 with a documented default. The exact clock times are OPEN and should be chosen after provider quotas and operating-cost
 estimates are known. A check should not be duplicated when a retry is already in progress.

 The dashboard should distinguish: scheduled, running, successful, partially successful, failed, skipped due to pause/eligibility, and
 no suitable source. Last successful observation remains visible when a later check fails.

 1.9 Provider coverage and source transparency
 Requested integration targets: Booking.com, MakeMyTrip, Goibibo, Agoda, Expedia, Cleartrip and hotel direct-booking sources.
 These are product targets, not guaranteed MVP integrations or evidence of existing partnerships.

 The product must maintain a provider coverage state per booking: supported and authorised; authorised but temporarily
 unavailable; unsupported/not onboarded; no matching inventory; or inconclusive. The user-facing product should state which
 sources were actually checked, not simply list every target platform.

 At least one provider with authorised, technically suitable India hotel search/availability and rate details is a launch-critical
 dependency. Each additional provider requires review of partner approval, permitted use case, commercial/affiliate terms, rate
 limits, caching and retention rules, geographic coverage, booking/availability capabilities and display requirements.

 Hotel direct-booking sources may be supported only where a lawful, permitted API/feed or other approved integration exists. Public
 website presence alone does not authorise automated extraction.

 1.10 Price-match decision framework
 The product uses three working classifications: Exact Match, Comparable Alternative and Not Comparable. This three-level
 approach is a proposed default from the prior v2.0 draft and should be confirmed before build freeze.




StayDrop PRD v3.0 • Confidential working draft                                                                                                  Page 14
```

### PRD v3.0 — PDF page 15

```text
   Dimension                                     Exact Match requirement                           If not met

   Property                                      Same canonical hotel property supported by        Not Comparable if different/uncertain property
                                                 provider identity/address evidence

   Dates                                         Same check-in and check-out dates                 Not Comparable

   Occupancy                                     Same adults, children/ages where relevant and     Not Comparable
                                                 room count

   Room / beds                                   Equivalent room category and bed configuration,   Comparable Alternative or Not Comparable
                                                 supported by rate/product evidence

   Meal                                          Equivalent meal inclusion                         Comparable Alternative

   Cancellation                                  Equivalent refundability and cancellation         Comparable Alternative
                                                 deadline/penalty conditions

   Payment                                       Equivalent pay-now/pay-later and prepayment       Comparable Alternative
                                                 conditions

   Taxes / fees                                  All mandatory taxes and fees included or          Inconclusive; no verified savings
                                                 normalised to total payable

   Currency                                      Same currency or valid timestamped conversion     Inconclusive until normalised

   Availability                                  Offer available for the same requested stay and   Unavailable/stale; no verified price drop
                                                 occupancy at observation time


 Exact Match is conservative. If a material field is unknown, the engine must not promote the offer to Exact Match. AI similarity can
 rank candidate rooms or interpret text but cannot override missing facts or deterministic rules.

 Comparable Alternative is a useful different option with disclosed trade-offs. It may be shown separately but must not be described
 as a confirmed equivalent price drop. Not Comparable covers a different property, stay, occupancy or material mismatch, or
 insufficient evidence.

 1.11 Savings calculation and status model
 Original booked total is the total amount the user confirms for the existing reservation, including known taxes and mandatory fees.
 Alternative total is the total payable for the alternative offer under the same stay conditions, including known taxes and mandatory
 fees.

 Gross potential savings = original booked total − alternative total. This is a gross price difference before known switching costs.

 Estimated net savings = gross potential savings − known cancellation charges − known non-refundable amounts lost − known new
 booking fees or other known switching costs. Do not assume an unknown cost is zero. If material costs are unknown, show “cannot
 be calculated yet” or a clearly grounded range.

 Potential savings is an estimate based on an observed offer and is not money saved. Verified savings opportunity is an Exact
 Match whose availability, total price and material conditions were verified by an authorised source at the recorded time. Realised
 savings is the actual difference after the user independently completes a new booking and confirms the final new total and
 cancellation/refund outcome. StayDrop must not infer realised savings from a click or an alert.

 Example retained from the original SRD: original booking ■12,000; comparable alternative ■10,500; gross potential savings
 ■1,500, subject to verification of taxes, fees and availability. If a known cancellation charge is ■500 and there are no other known
 switching costs, estimated net savings would be ■1,000. If cancellation costs are unknown, net savings remains unknown.

 Negative or zero savings must not trigger a price-drop alert. A configurable absolute and/or percentage threshold is proposed; the
 actual pilot threshold remains OPEN.

 1.12 Notification policy and content
 Selected MVP channels are Email, in-app and WhatsApp. Each channel has an independent preference state. In-app alerts are
 persisted even if email or WhatsApp delivery fails. WhatsApp requires separate explicit opt-in, an approved WhatsApp Business
 Platform route and applicable approved templates for business-initiated notifications.

 Alert content should include hotel name, stay dates, original total, alternative total, gross potential savings, estimated net savings or
 unknown-cost explanation, match classification, provider/source, observation timestamp, availability caveat and a secure link to the
 StayDrop detail page.

 Deduplicate repeated alerts for the same offer. A subsequent alert should be sent only when the offer materially changes or a
 configured improvement threshold is met. The threshold and cooldown remain OPEN.

 Never expose full booking references, guest personal data, PDF contents or sensitive cancellation details in lock-screen previews
 or unprotected URLs. Record delivery attempts and provider message IDs/status where available.




StayDrop PRD v3.0 • Confidential working draft                                                                                                 Page 15
```

### PRD v3.0 — PDF page 16

```text
 1.13 AI capability requirements and boundaries
   Capability                                    Detailed product purpose                              Output / boundary

   OCR                                           Read text, tables and page structure from             Text blocks, page references and quality signals;
                                                 uploaded PDF confirmations                            output is untrusted until validated

   LLM extraction                                Interpret irregular booking confirmations and map     Typed structured fields, confidence, evidence
                                                 content to booking fields                             spans, missing fields and warnings; do not invent
                                                                                                       missing values

   Hotel entity matching                         Identify the same hotel across provider catalogues    Candidate canonical property IDs with
                                                                                                       evidence/confidence; ambiguous mapping must
                                                                                                       be blocked or user-confirmed

   Room matching assistance                      Suggest potentially equivalent room categories        Field-by-field comparison and differences;
                                                 and bed configurations                                semantic similarity alone never proves
                                                                                                       equivalence

   Policy interpretation                         Compare cancellation, refund, meal and payment        Normalised policy attributes, deadlines, ambiguity
                                                 wording                                               flags and source text; no legal guarantee

   AI support assistant                          Answer user questions about saved bookings,           Grounded answer using the authenticated user's
                                                 checks, comparison and savings                        records, timestamps and uncertainty; no booking
                                                                                                       actions or fabricated live data


 AI services are accessed through APIs. Vendor/model selection is OPEN. The product must support replaceable AI adapters,
 schema validation, bounded retries, timeout handling, cost tracking, data minimisation and a non-AI/manual correction path. AI
 output must never be treated as authoritative price, availability or legal policy evidence.

 1.14 Trust, privacy, safety and user controls
 Before upload, explain that the PDF may contain personal and booking information and will be processed to extract stay details.
 Obtain appropriate consent for processing. Provide separate channel consent and simple opt-out for WhatsApp.

 Do not request OTA passwords, session cookies, card numbers, CVV or payment credentials. Mask booking references in list
 views and notification previews. Use private document storage and time-limited access links.

 Provide user controls to view, correct, pause, resume, stop and remove bookings. Provide account deletion controls. Publish
 separate retention rules for original PDFs, extracted booking fields, price observations, notification records, security logs and
 account data. Exact durations are OPEN and must be approved before public pilot.

 The product should communicate that data is collected only for booking extraction, monitoring, comparison, alerts, support and
 security purposes. Applicable Indian privacy requirements and vendor/data-transfer obligations must be reviewed before launch;
 this PRD is not legal advice.

 1.15 Business model and commercial framing
 Initial MVP: completely free to users. No Razorpay integration, subscription checkout, pay-per-booking payment or payment-card
 collection is required for the initial release.

 The original PRD listed possible future revenue streams: free limited monitoring, pay-per-booking, premium subscription,
 travel-agent/agency partnerships and affiliate commissions where permitted by partner agreements. It also listed indicative
 validation prices of ■99 per monitored booking, ■199 for a premium monitoring package and custom agency pricing. These are
 retained as historical hypotheses only and are not approved launch prices.

 Later monetisation requires separate validation of user willingness to pay, provider/affiliate terms, disclosure requirements,
 tax/accounting treatment and whether affiliate incentives could compromise neutral comparison.

 1.16 Success metrics, definitions and pilot reporting
   Metric                                        Definition                                            Reporting guidance

   Registered users                              Count of created user accounts                        Hard initial capacity ceiling: 100

   Active monitored bookings                     Bookings currently in Monitoring state                Report per-user distribution and total

   Booking activation rate                       Confirmed bookings entering Monitoring ÷              Segment by URL vs PDF and provider coverage
                                                 submitted bookings

   Monitoring completion rate                    Successful eligible checks ÷ scheduled eligible       Exclude paused/ineligible checks; report provider
                                                 checks                                                outages separately

   Provider coverage                             Share of active bookings with at least one suitable   Report per provider and reason for uncovered
                                                 authorised source                                     bookings

   Comparable lower-price opportunities          Count of Exact Match offers below original total      Separate from alternative-only options



StayDrop PRD v3.0 • Confidential working draft                                                                                                  Page 16
```

### PRD v3.0 — PDF page 17

```text
   Metric                                              Definition                                             Reporting guidance

   Average potential savings                           Mean gross/estimated net opportunity                   Do not label as realised savings

   Alert delivery success                              Successful provider acceptance/status ÷ attempts       Report separately for email, in-app and WhatsApp

   False-alert rate                                    Verified alerts later found not to meet Exact Match    Target zero known false verified alerts in UAT
                                                       rules

   User retention                                      Active users and monitored bookings over time          Define cohort window before pilot

   Support complaints                                  Complaints related to extraction, matching,            Track severity and root cause
                                                       privacy or alerts

   Operating cost                                      API, AI, storage, email, WhatsApp and hosting          Required because user pricing is free
                                                       cost per active booking/day


 Prior v1.0 success metrics are retained: registered users, active monitored bookings, percentage of bookings successfully
 monitored, number of comparable lower-price offers, average potential savings, alert delivery success, paid conversion rate,
 customer retention, and customer support complaints/false alerts. Paid conversion is not an MVP objective while the product is free;
 it may be revisited after monetisation is approved.

 Prior v2.0 proposed pilot targets are retained as targets, not achieved facts: at least 95% of scheduled checks complete
 successfully when the provider is operational and the booking is eligible; zero known false Exact Match alerts in acceptance testing;
 and at least 98% of notification attempts receive a successful provider acceptance/status, measured separately by channel.
 Establish baselines during closed testing.

 1.17 Detailed edge-case catalogue
   Case                                                                          Required product behaviour

   Hotel not found or ambiguous                                                  Ask user to correct/confirm property; do not guess from name alone

   Room type missing                                                             Request input or retain unknown; block Exact Match

   Child ages required but missing                                               Request ages before occupancy comparison

   Non-refundable alternative vs refundable original                             Comparable Alternative, not Exact Match

   Meal plan differs                                                             Show as a different option

   Taxes/fees missing                                                            Mark total incomplete; no verified savings alert

   Provider outage/rate limit/timeout                                            Retry with bounded backoff; preserve last successful observation; no
                                                                                 fabricated price

   Offer unavailable or sold out                                                 Record unavailable at timestamp; do not calculate savings

   Offer becomes stale before user opens                                         Revalidate where possible; mark stale/unavailable and preserve historical
                                                                                 observation

   Currency differs                                                              Store source amount/currency; convert only with timestamped FX source
                                                                                 and show rate/time

   Cancellation cost unknown                                                     Do not assume zero; net savings cannot be calculated or show grounded
                                                                                 range

   User pauses                                                                   Cancel future due jobs; preserve history

   User resumes                                                                  Check eligibility, checkout date and source availability; schedule next run

   Checkout passes or booking cancelled                                          Stop monitoring and mark completed/stopped

   Extraction fails                                                              Allow manual correction; no monitoring until user confirms required fields

   AI returns malformed/low-confidence output                                    Retry boundedly or request user correction; never save as verified facts

   Duplicate provider response                                                   Deduplicate observations/events using stable provider and offer identifiers
                                                                                 where available

   Duplicate alert                                                               Do not resend for unchanged offer; use fingerprint/cooldown

   User disables WhatsApp                                                        Record opt-out and suppress subsequent WhatsApp sends

   External notification fails                                                   Keep in-app alert and retry transient failures under policy

   User deletes account                                                          Revoke access, cancel jobs and execute documented deletion/retention
                                                                                 workflow



 1.18 Release roadmap and gates

StayDrop PRD v3.0 • Confidential working draft                                                                                                         Page 17
```

### PRD v3.0 — PDF page 18

```text
   Release / phase                                 Scope                                               Exit gate

   MVP foundation                                  Responsive web app, registration, login, profile,   Authentication and user-isolation tests pass
                                                   consent and dashboard shell

   Booking intake                                  URL validation, private PDF upload, OCR/LLM         Both intake methods create confirmed booking
                                                   extraction, correction and user confirmation        records without silent guesses

   Provider and matching                           At least one approved rate-shopping integration,    End-to-end authorised provider test passes
                                                   hotel identity mapping, offer normalisation and     comparison fixtures
                                                   deterministic matching

   Monitoring and alerts                           Four scheduled checks/day, background               Dedupe, pause/resume, provider failure and
                                                   scheduling, price history, savings calculation,     verified alert tests pass
                                                   email/in-app/WhatsApp

   Pilot hardening                                 All six AI capability contracts, privacy/security   Pilot readiness checklist passes for up to 100
                                                   review, support flows, cost controls, UAT           registered users

   Post-pilot                                      Additional providers, advanced assistant,           Separate product approval and provider/legal
                                                   analytics, referral/agency/monetisation options     review



 1.19 Product risks and mitigation plan
   Risk                                            Impact                                              Mitigation / owner action

   No authorised rate-shopping API                 Automated monitoring cannot launch as promised      Secure at least one suitable provider before pilot;
                                                                                                       do not use scraping workaround

   Provider API not designed for rate shopping     Contract breach or unusable data                    Review purpose, eligibility, rate rules, caching,
                                                                                                       display and redistribution terms

   Provider fan-out is expensive                   Free MVP costs exceed budget                        Use source coverage matrix; query only eligible
                                                                                                       sources; configure global/per-booking limits

   AI extraction error                             Wrong booking baseline and false comparisons        Confidence/evidence, user confirmation,
                                                                                                       deterministic validation and regression corpus

   Room/rate ambiguity                             False savings alert                                 Conservative matching and explicit alternatives

   Price/availability changes quickly              Offer unavailable when user acts                    Timestamp, freshness status, revalidation and
                                                                                                       no-reservation disclaimer

   Free MVP variable cost                          Unsustainable operating cost                        Budget alerts, usage limits, active-booking cap
                                                                                                       and cost-per-booking tracking

   WhatsApp approval or delivery issue             Channel unavailable or unexpectedly costly          Official route, opt-in, template approval, delivery
                                                                                                       logs and fallback to in-app/email

   Sensitive PDF exposure                          Privacy/security incident                           Private storage, malware scanning, least privilege,
                                                                                                       short-lived links and retention controls

   Alert fatigue                                   Users disable notifications                         Deduplication, channel preferences, configurable
                                                                                                       thresholds/cooldown

   Unclear cancellation penalty                    Net savings overstated                              Show unknown; direct user to original provider
                                                                                                       terms; never assume zero



 1.20 Open decisions and build-freeze checklist
   Decision                                        Why it matters                                      Required before

   Three-level match taxonomy approval             Determines user-facing comparison semantics         Build freeze

   Maximum active bookings per user and global     Controls provider/AI call volume and free           Pilot
                                                   operating cost

   Minimum alert threshold and re-alert cooldown   Prevents noise and duplicate notifications          Pilot

   Exact schedule times/timezone behaviour         Determines user expectation and provider quota      Pilot
                                                   planning

   PDF maximum size/page count and retention       Security, cost and privacy                          Before accepting production documents
   duration

   First authorised provider and coverage          Launch-critical monitoring dependency               Before MVP launch

   AI API vendor/model                             Quality, cost, latency, privacy and retention       Before production AI processing

   WhatsApp API/BSP, sender and templates          Required for WhatsApp channel launch                Before WhatsApp launch




StayDrop PRD v3.0 • Confidential working draft                                                                                                     Page 18
```

### PRD v3.0 — PDF page 19

```text
   Decision                                             Why it matters                                 Required before

   Hosting region/data residency and vendor transfer    Privacy and contractual compliance             Before production
   review

   Cancellation-cost input source and user correction   Required for estimated net savings             Before verified net-savings display
   flow

   Support process and escalation route                 Needed for pilot operations without an admin   Before public pilot
                                                        product module



 1.21 Traceability to original PRD v1.0
 The following v1.0 content is preserved in this expanded PRD either as a current requirement, a later-release item, a non-goal or a
 historical business hypothesis: product name StayDrop; tagline “Book now. Save when prices drop.”; India market; post-booking
 hotel price monitoring; problem statement; all five product objectives; all listed audience segments; registration with email/password
 and Google login; profile/preferences; booking details; booking reference/original URL; confirmation upload and user confirmation;
 active booking view; pause/stop/delete; permitted source checks; hotel/room matching; price history; lower comparable offers;
 alerts showing original/new price and savings; booking source and conditions; savings dashboard; all P1 and P2 feature ideas; all
 nine price-comparison conditions; full user journey; potential revenue streams and indicative prices; all success metrics; MVP
 responsive web/auth/booking/extraction/monitoring/history/comparison/email/dashboard scope; and all product constraints.

 Changes made after product-owner clarification: initial supported booking intake is narrowed to original URL and PDF confirmation
 (rather than screenshot/image as a separate selected intake path); initial monitoring is automated via approved APIs four times
 daily rather than admin-assisted; Email, in-app and WhatsApp are MVP channels; the MVP is free; initial registered-user capacity is
 100; hotel coverage is India-only; language is English; and no administrator dashboard is part of the product scope.

 The original SRD's technical requirements are not silently converted into PRD feature commitments. They remain in the SRD. The
 PRD retains relevant user-visible outcomes and product constraints.

 1.22 Original v1.0 content preservation appendix
 The complete text of the original user-supplied StayDrop PRD v1.0 is reproduced below as a source-preservation appendix. Where
 its release priority or operating model conflicts with later product-owner decisions, the updated v3.0 requirement in the main body
 takes precedence; the original wording remains here for traceability.




StayDrop PRD v3.0 • Confidential working draft                                                                                               Page 19
```

### PRD v3.0 — PDF page 20

```text
 APPENDIX A — ORIGINAL PRD v1.0 SOURCE TEXT
 Verbatim text extraction from the original six-page PDF supplied for this project. Main-body v3.0 decisions take precedence where
 wording conflicts.

 StayDrop Product Requirements Document (PRD) Version: 1.0 Market: India Product: Post-booking hotel price monitoring platform
 Tagline: Book now. Save when prices drop. 1. Product Overview StayDrop is a hotel price-monitoring platform that helps travellers
 identify potential savings after booking a hotel. Users submit their existing hotel reservation details. StayDrop periodically checks
 permitted hotel price sources for comparable offers. If a lower price is found for equivalent booking conditions, the user receives an
 alert and can decide whether to cancel their existing reservation and book again. StayDrop will not automatically cancel existing
 reservations. 2. Problem Statement Travellers often book hotels weeks or months before their travel dates. Hotel prices and
 availability can change after booking. Customers may miss opportunities to save money because: • They do not regularly recheck
 hotel prices. • Comparing the same room across booking platforms takes time. • Cancellation conditions are easy to overlook. •
 Existing price-alert products may not support their particular booking. StayDrop aims to simplify this process. 3. Product Objectives
 1. Help users identify genuine lower hotel prices after booking. 2. Reduce the effort required to compare hotel offers. 3. Provide
 accurate and transparent savings information.

 4. Make rebooking decisions easier. 5. Develop a commercially sustainable hotel
 price-monitoring service. 4. Target Audience • Indian leisure travellers. • Couples and
 families booking hotels. • Frequent business travellers. • Students and
 budget-conscious travellers. • Travel agents and small travel agencies. 5. Core
 Features P0 – Essential MVP Features User registration • Email and password
 authentication. • Google login. • User profile and preferences. Add hotel booking •
 Enter hotel name. • Enter check-in and check-out dates. • Enter guest and room
 count. • Select booking platform. • Enter booking reference or original booking URL
 where applicable. • Upload booking confirmation screenshot or document. • Confirm
 extracted booking details. Booking management • View active bookings. • View
 booking details. • Pause or stop monitoring.
 • Delete a booking. Price monitoring • Check permitted price sources. • Match the same hotel and comparable room conditions. •
 Store price history. • Identify lower comparable offers. Price-drop alerts • Notify users when a qualifying lower offer is found. •
 Display original price, new price and potential savings. • Show booking source and offer conditions. Savings dashboard • Active
 bookings. • Latest checked prices. • Potential savings. • Price history. P1 – Post-MVP Features • Email notifications. • WhatsApp
 notifications, subject to platform approval. • Premium monitoring plans. • Multiple booking-platform integrations. • Referral
 programme. • Travel-agent dashboard. P2 – Future Features • Mobile applications. • International hotel coverage. • Personalised
 travel recommendations.

 • Advanced price trend analysis. • Additional travel products. 6. Price Comparison Requirements A lower price should only be
 classified as comparable when the following conditions are checked: • Same hotel property. • Same check-in and check-out dates. •
 Same guest and room count. • Equivalent room category and bed configuration. • Equivalent meal inclusion. • Equivalent
 cancellation and refund policy. • Equivalent payment conditions. • Taxes and mandatory fees included. • Same currency or correctly
 converted amount. If conditions differ, the system must label the offer as a different option rather than a confirmed equivalent price
 drop. 7. User Journey 1. User visits StayDrop. 2. Creates an account. 3. Adds an existing hotel reservation. 4. Uploads confirmation
 or enters booking details. 5. Reviews and confirms the extracted information. 6. StayDrop starts permitted price checks. 7. The
 system stores price observations. 8. A qualifying lower offer is detected. 9. User receives an alert. 10. User reviews the alternative
 offer and cancellation conditions.

 11. User independently decides whether to rebook. 8. Business Model Potential
 revenue streams: • Free limited monitoring. • Pay-per-booking monitoring. • Premium
 subscription. • Travel-agent and agency partnerships. • Affiliate commissions where
 permitted by partner agreements. Indicative prices for validation, not confirmed final
 pricing: • ■99 per monitored booking. • ■199 premium monitoring package. • Custom
 pricing for travel agencies. 9. Success Metrics • Number of registered users. •
 Number of active monitored bookings. • Percentage of bookings successfully
 monitored. • Number of comparable lower-price offers found. • Average potential
 savings identified. • Alert delivery success rate. • Paid conversion rate. • Customer
 retention. • Customer support complaints and false alerts. 10. MVP Scope The initial
 MVP should focus on: 1. Responsive web application. 2. User authentication.



StayDrop PRD v3.0 • Confidential working draft                                                                                   Page 20
```

### PRD v3.0 — PDF page 21

```text
 3. Booking submission. 4. Booking confirmation extraction. 5. Admin-assisted price
 monitoring. 6. Price history. 7. Comparable price verification. 8. Email alerts. 9. Basic
 user dashboard. Automated integrations should be activated only after the relevant
 provider authorises the intended use case. 11. Product Constraints • No automatic
 booking cancellation. • No storage of hotel account passwords or payment card
 information. • No unauthorised scraping of booking websites. • No guarantee that a
 cheaper rate will always be available. • No guarantee that the user can cancel their
 existing booking without a fee. • Potential savings must be distinguished from
 realised savings. 12. Product Vision Become a trusted hotel price-monitoring
 platform for Indian travellers, helping people make smarter booking decisions and
 avoid missing genuine savings opportunities.




StayDrop PRD v3.0 • Confidential working draft                                        Page 21
```


## PRD v4.0 — complete source-preservation transcript

> The following is the complete text extraction of the supplied PDF, retained page-by-page for traceability. Original page order and wording are preserved; only Markdown page wrappers have been added. Tables may retain PDF text-layout spacing.

### PRD v4.0 — PDF page 1

```text
                                                                              STAYDROP / PRODUCT REQUIREMENTS DOCUMENT




                                              STAYDROP


                     Product Requirements
                          Document
       Integrated hotel discovery, cross-platform price comparison and post-
                             booking savings monitoring
                                     Product specification | Version 4.0



Document control                                               Value

Document ID                                                    SD-PRD-004

Version                                                        4.0 - Integrated product and system specification

Date                                                           10 November 2026

Status                                                         Expanded draft for product, engineering, QA and security review

Market                                                         Hotels located in India only

Platform                                                       Responsive web application

Language                                                       English for initial MVP

Pilot capacity                                                 Up to 100 registered users

Commercial model                                               Free initial MVP; no payment processing by StayDrop

Source baseline                                                StayDrop PRD v3.0 and SRD v3.0, both dated 03 November 2026




                 Product promise: Compare before you book. Keep saving after you book.
                                               Confidential working draft




                                    Confidential working draft | StayDrop v4.0 | Page 1
```

### PRD v4.0 — PDF page 2

```text
                                                                                        STAYDROP / PRODUCT REQUIREMENTS DOCUMENT


Document purpose and change summary
This PRD redefines StayDrop by combining the original post-booking monitoring proposition with a new first-class pre-booking
hotel discovery and multi-platform price-comparison experience. It is the product-level source of truth for user outcomes,
scope, priorities, requirements, journeys, success measures and launch decisions. The companion SRD defines the
implementation contract.

 Area                                         Version 3.0 baseline                                 Version 4.0 direction

                                                                                                   End-to-end hotel price intelligence: compare
 Product positioning                          Primarily post-booking price monitoring
                                                                                                   before booking and monitor after booking

                                                                                                   Core P0 flow: search hotels and compare live
 Pre-booking discovery                        Not defined as a core capability
                                                                                                   offers across authorised sources

                                                                                                   Retained as a core P0 flow and linked to the
 Post-booking monitoring                      Four checks per day for active bookings
                                                                                                   pre-booking journey

                                                                                                   Search, property mapping, offer details, rate
 Provider integrations                        Rate shopping for monitoring                         rules, availability, deep links and monitoring
                                                                                                   where permitted

                                                                                                   User independently books via provider link;
 Booking completion                           User independently rebooks via provider link         StayDrop does not take payment or create
                                                                                                   bookings



  Precedence This v4.0 document supersedes the v3.0 product positioning wherever the two differ. All compatible v3.0
  requirements remain in force, including India-only coverage, English MVP, free pilot, 100-user cap, URL/PDF booking
  intake, four daily monitoring cycles, privacy controls and no unauthorised scraping.



Requirement notation
P0 = required for initial MVP; P1 = post-pilot; P2 = future expansion. CONFIRMED = carried forward from the supplied baseline
or explicit product direction. PROPOSED = recommended detail to make the product buildable. OPEN = decision required
before the relevant gate. DEPENDENCY = external access, contract, policy or vendor prerequisite. “Must” denotes required
behaviour; “should” denotes a strong recommendation; “may” denotes optional behaviour.


1. Executive summary
StayDrop is a hotel price intelligence platform for hotels located in India. It helps travellers make a better decision at both sides
of a reservation: before paying, they can search for a destination or a specific hotel and compare current offers from multiple
authorised booking platforms and supported hotel-direct sources; after booking, they can add the reservation by URL or PDF
and let StayDrop monitor equivalent offers for potential savings.
For pre-booking use, the traveller enters a destination or hotel, dates, rooms and guest composition. StayDrop queries enabled
provider integrations, resolves the same hotel across provider catalogues, normalises offer prices and booking conditions, and
displays a side-by-side comparison. Results show the full-stay total payable where available, included taxes and mandatory
fees, room/rate details, meal plan, cancellation/refund terms, payment conditions, availability, source and last-checked time.
The user selects a provider and completes the reservation on that provider’s own site or app.
For post-booking use, the traveller imports an existing reservation through its original URL or PDF confirmation. StayDrop
extracts and confirms the reservation conditions, schedules up to four authorised price-check cycles per day, classifies
alternative offers and calculates gross/estimated net savings. Email, in-app and WhatsApp alerts are sent according to user
preferences and consent.
The two journeys are designed as one lifecycle: Discover -> Compare -> Choose provider -> Book externally -> Add/confirm
reservation -> Monitor -> Review savings opportunity -> Decide independently whether to switch. Users may also enter directly
at Add Existing Booking if they booked elsewhere.

  Important launch constraint A provider name in this document is a target, not proof of integration. Full cross-platform
  comparison must launch only after at least two independent rate sources are authorised for India hotel search and return
  usable price, availability and terms data, or an approved aggregator returns distinct offers with attribution to at least two
  underlying sources. Post-booking monitoring separately requires at least one source authorised for repeated checks. The
  product must never use unauthorised scraping or imply that unsupported sources were checked.




                                             Confidential working draft | StayDrop v4.0 | Page 2
```

### PRD v4.0 — PDF page 3

```text
                                                                                     STAYDROP / PRODUCT REQUIREMENTS DOCUMENT


2. Product vision, mission and principles
2.1 Vision
Become a trusted hotel price intelligence platform for Indian travellers - the place to compare where to book before paying and
to keep checking whether the same stay becomes cheaper after booking.

2.2 Mission
Reduce the effort and uncertainty of hotel price decisions through transparent, like-for-like comparison before booking and
reliable, user-controlled price monitoring after booking.

2.3 Product principles
  Compare before savings: help users compare real provider offers before they choose where to book.
  Like-for-like first: distinguish equivalent rates from different rooms, meal plans, refund rules, payment terms and fee
   structures.
  Total payable over headline price: prioritise the complete stay total, including taxes and mandatory fees where the provider
   exposes them.
  Source transparency: show who supplied each offer, when it was checked, what is included and whether availability is
   current or unconfirmed.
  User control: users complete booking, cancellation and rebooking themselves on the relevant provider or hotel site.
  Authorised data only: use documented APIs, feeds, affiliate or partner integrations only within approved terms.
  AI assists; rules decide: AI can extract or interpret data, but deterministic validation controls price equality and savings.
  No false certainty: stale quotes, failed checks, partial taxes or unknown policies cannot be labelled as verified savings.
  Privacy by design: collect only data necessary for search, booking confirmation, monitoring, notifications and support.


3. Problem statement and opportunity
3.1 Before booking
Travellers often compare the same hotel across several websites manually. They may see different headline rates, room
names, taxes, meal inclusions, cancellation deadlines, payment conditions and availability. A low displayed price may not be
the cheapest total or may represent a materially different offer. Repeating searches across platforms consumes time and
makes a confident decision difficult.

3.2 After booking
Hotel prices and availability can change after a reservation has been made. Travellers may miss a better equivalent offer
because they do not repeatedly check the same hotel and conditions, or because cancellation penalties and refund rules are
difficult to interpret.

3.3 StayDrop opportunity
StayDrop unifies these problems through one canonical hotel and rate-comparison model. Before booking, it displays current
provider offers side by side. After booking, it compares new offers with the user-confirmed reservation and surfaces genuine
savings opportunities. The value is decision-quality comparison, not merely a list of low prices.


4. Target market, users and personas
Initial geography is hotels located in India. The target audience remains all travellers, including leisure travellers, couples,
families, students, budget-conscious travellers, frequent travellers and business travellers. Agency accounts are not part of the
initial MVP.

 Persona                                    Primary need                                         StayDrop response

                                                                                                 Cross-platform total-price comparison;
                                            Find the lowest genuine total before paying and
 Budget-conscious traveller / student                                                            scheduled monitoring; clear net-savings
                                            avoid missing later savings.
                                                                                                 context.

                                            Compare the exact room count, guest mix,             Occupancy-aware search and rate matching;
 Family or group traveller
                                            child ages and meal inclusion.                       visible room/meal differences.

                                            Understand where to book and whether flexible        Provider comparison table with refund,
 Leisure traveller / couple
                                            cancellation is worth the price.                     cancellation and payment conditions.


                                           Confidential working draft | StayDrop v4.0 | Page 3
```

### PRD v4.0 — PDF page 4

```text
                                                                                   STAYDROP / PRODUCT REQUIREMENTS DOCUMENT

 Persona                                 Primary need                                         StayDrop response

                                         Make a quick, defensible choice and avoid            Compact best-value view, source freshness
 Business traveller
                                         repeated manual checks.                              and monitoring alerts.

                                                                                              Booking list, saved records and per-booking
 Frequent traveller                      Track multiple stays without losing price history.
                                                                                              monitoring controls; caps to be configured.

                                         Potentially compare and monitor customer             Future opportunity only; multi-user agency
 Travel agent / small agency
                                         stays at scale.                                      workflow is out of initial MVP.




5. Product goals and non-goals
5.1 Goals
  Allow travellers to search by destination or hotel name using India hotel inventory from authorised providers.
  Allow users to enter stay dates, rooms, adults, children and child ages where required.
  Show hotel offers from multiple connected sources and provide a side-by-side comparison for the same canonical hotel
   and stay.
  Prioritise full-stay total payable and expose taxes, mandatory fees, room/rate, meals, cancellation and payment
   differences.
  Provide a clear source link so users can complete the booking directly with the provider or hotel.
  Allow users to import an existing reservation through URL or PDF, review extracted fields and confirm them.
  Monitor active reservations up to four scheduled cycles per day via authorised APIs.
  Identify Exact Match, Comparable Alternative and Not Comparable offers and calculate gross and estimated net savings
   responsibly.
  Provide price history, comparison detail, notifications and a free pilot for up to 100 registered users.

5.2 Non-goals for the initial MVP
  Taking payment, handling cards, completing checkout or becoming the merchant/booking party.
  Automatically booking, cancelling, modifying or rebooking reservations.
  Storing OTA passwords, cookies, payment-card data or user account credentials for providers.
  Unauthorised scraping, anti-bot evasion, CAPTCHA bypass or circumvention of rate limits/access controls.
  Guaranteeing a displayed rate, room inventory, cancellation outcome, refund or savings amount.
  Claiming all named providers are connected before partner approval and technical validation.
  International hotel coverage, native mobile apps, other travel categories and agency workflows.


6. Scope and release priorities
6.1 Initial MVP - P0
 Capability                                                        MVP requirement

                                                                   Search India hotel inventory by destination or hotel name with dates and
 Hotel discovery
                                                                   occupancy. Provider-dependent filters and partial-result handling.

                                                                   Compare available offers for the same canonical hotel and exact stay
 Cross-platform comparison                                         request across enabled sources. Display source, total price and
                                                                   conditions.

                                                                   Show full-stay total, currency, included/excluded taxes/fees, room/rate,
 Offer transparency                                                meals, refund/cancellation, payment, availability and timestamp where
                                                                   returned.

                                                                   Open the selected offer on its provider/hotel site through an authorised
 Provider handoff
                                                                   deep link. StayDrop does not perform checkout.

                                                                   Email/password and Google login, secure sessions, profile and account
 Account                                                           deletion. Anonymous browsing is a proposed low-friction option; see
                                                                   open decisions.

                                                                   Paste original booking URL or upload private PDF confirmation;
 Existing booking intake
                                                                   OCR/LLM extraction with review and confirmation.

                                                                   Four scheduled checks per 24 hours for active eligible bookings using
 Post-booking monitoring
                                                                   authorised APIs and provider-specific quotas.




                                        Confidential working draft | StayDrop v4.0 | Page 4
```

### PRD v4.0 — PDF page 5

```text
                                                                                           STAYDROP / PRODUCT REQUIREMENTS DOCUMENT

 Capability                                                                 MVP requirement

                                                                            Exact Match, Comparable Alternative and Not Comparable
 Comparison and savings
                                                                            classifications; gross and estimated net savings with status distinctions.

                                                                            Search result detail, active/paused/completed booking list, latest check,
 Dashboard and history
                                                                            source coverage, price history and alerts.

                                                                            Email and in-app; WhatsApp after explicit opt-in, approved platform route
 Notifications
                                                                            and templates.

                                                                            OCR, structured extraction, hotel identity and room/policy assistance.
 AI assistance
                                                                            Deterministic checks remain authoritative.

                                                                            Provider health, background job logs, retries, deduplication, spend
 Operations
                                                                            controls, basic telemetry and user-level isolation.




6.2 Post-pilot / P1
   Broader provider coverage after partner approval and technical certification.
   Saved searches, price-watch alerts before booking and comparison history beyond the short-lived search session.
   Expanded AI assistant and richer natural-language explanations.
   Advanced price trend insights, personalised recommendations and more notification controls.
   Premium plans, referral or affiliate revenue only after separate commercial, legal and disclosure review.

6.3 Future / P2
   Native Android/iOS applications.
   International hotel coverage and multi-language UI.
   Travel-agent / agency workspace and team access.
   Additional travel products and broader trip planning.

  MVP launch gate The pre-booking comparison flow and the post-booking monitoring flow are both core P0 capabilities.
  Do not represent pre-booking search as live cross-platform comparison until at least two independent authorised India
  hotel rate sources (or an approved aggregator with distinct underlying-source attribution) pass end-to-end tests for results,
  totals, availability and permitted links. Post-booking monitoring needs at least one separately authorised repeat-check
  source.




7. Supported provider targets and coverage policy
The named sites below are integration targets inherited from the v3.0 documents and the current product direction. Each
provider must be assessed separately for demand-side hotel search, rate detail, availability, room/rate rules, deep-link rights,
display rights, caching, attribution and commercial terms.

 Provider target                                                            Product treatment / integration caveat

                                                                            Evaluate the Demand API or another approved demand/affiliate
 Booking.com                                                                integration. Do not treat supply-side Connectivity APIs as consumer rate-
                                                                            shopping capability.

                                                                            Evaluate Rapid API access and partner onboarding; validate India
 Expedia
                                                                            inventory, totals, rate rules and deep-link requirements.

                                                                            Confirm a suitable demand-side rate retrieval capability. The
 Agoda                                                                      documented Direct Supply API is not automatically a consumer search
                                                                            API.

                                                                            Obtain current partner approval, API version and written confirmation of
 Cleartrip
                                                                            permitted search/rate comparison use.

                                                                            The published myBiz travel-request flow is not proof of a generic
 MakeMyTrip
                                                                            consumer price-shopping API. Obtain product-specific access.

                                                                            Require written partner confirmation and technical documentation for
 Goibibo
                                                                            demand-side hotel search and price retrieval.

                                                                            Connect property by property through an authorised booking engine,
 Hotel direct
                                                                            CRS or distribution partner; no universal endpoint is assumed.


The UI must show actual coverage per search: checked, unavailable, unsupported/not connected, no matching inventory, rate-limited or
inconclusive. It must not list all targets as if they were queried. A failed source is not a price result and does not mean no availability.
                                                 Confidential working draft | StayDrop v4.0 | Page 5
```

### PRD v4.0 — PDF page 6

```text
                                                                                              STAYDROP / PRODUCT REQUIREMENTS DOCUMENT


8. Primary user journeys
8.1 Discover a hotel before booking
1. The user opens StayDrop and enters a destination or hotel name, check-in/check-out dates, rooms, adults, children and ages where
    needed.
2. The system validates dates and occupancy, then queries only enabled and authorised providers.
3. The user sees available hotel results. Each result shows the property identity/location, the best available indicative total, number of source
    offers and the last-checked time where supported.
4. The user opens a hotel detail page to compare provider offers for that same hotel and stay request.
5. The user adjusts filters or sorting and reviews rate differences before choosing a provider.


8.2 Compare offers for the same hotel
1. Display one row/card per provider offer with total payable for the full stay, currency, room/rate plan, meal inclusion, cancellation/refund
     terms, payment terms, taxes/fees and availability.
2. Group equivalent rates separately from alternatives with material differences. Never compare a refundable rate with a non-refundable rate
     as if they were identical.
3. Provide sort options such as lowest total among equivalent offers, best cancellation flexibility and lowest total overall with differences
     disclosed.
4. Show source, quote timestamp, freshness state and provider coverage. Explain when a source did not return enough detail to compare
     safely.


8.3 Choose a provider and complete booking externally
1. The user selects an offer and uses its authorised outbound link.
2. StayDrop records a click-out event for analytics where permitted, then opens the provider/hotel checkout page.
3. The provider owns final price, inventory, checkout, payment, confirmation and cancellation terms. StayDrop does not guarantee the quote
     will remain unchanged.


8.4 Connect a completed booking to StayDrop monitoring
1. After booking externally, the user selects Add booking / Track this stay and pastes the booking URL or uploads the PDF confirmation.
2. StayDrop extracts or collects booking conditions, and the user reviews/corrects/ confirms them.
3. The booking enters monitoring only after mandatory fields and a suitable source are available.
4. The system compares future offers to the confirmed reservation and notifies the user of qualifying opportunities.


8.5 Add an existing reservation directly
Users who booked outside StayDrop can enter directly at the URL or PDF booking-intake flow. This preserves the original v3.0
journey and must not depend on having used pre-booking search.

8.6 Review post-booking price alert
The user sees the original price, alternative total, gross potential savings, estimated net savings or unknown-cost explanation,
match class, condition differences, source, observation time, availability status and provider link. The user independently
checks cancellation terms and decides whether to switch.


9. Functional product requirements
9.1 Account and preferences
 ID                                               Requirement                                          Priority

                                                  Users can register and sign in using
 PR-ACC-01                                        email/password or Google login, sign out and         P0
                                                  recover access securely.

                                                  Users can view/update profile and notification
 PR-ACC-02                                                                                             P0
                                                  preferences.

                                                  Email, in-app and WhatsApp preferences are
 PR-ACC-03                                                                                             P0
                                                  independently controlled.

                                                  WhatsApp requires explicit recorded opt-in and
 PR-ACC-04                                                                                             P0
                                                  respects opt-out immediately.

                                                  Users can request account deletion and receive a
 PR-ACC-05                                                                                             P0
                                                  clear retention/deletion explanation.




                                                 Confidential working draft | StayDrop v4.0 | Page 6
```

### PRD v4.0 — PDF page 7

```text
                                                                                 STAYDROP / PRODUCT REQUIREMENTS DOCUMENT

9.2 Hotel search and discovery
ID                                Requirement                                               Priority

                                  Users can search India hotels by destination or
PR-SRCH-01                                                                                  P0
                                  hotel name.

                                  Search criteria include check-in/out, room count,
PR-SRCH-02                                                                                  P0
                                  adults, children and required child ages.

                                  System validates dates, occupancy and supported
PR-SRCH-03                                                                                  P0
                                  geographic scope before provider calls.

                                  System queries only providers that are enabled,
PR-SRCH-04                                                                                  P0
                                  authorised and capable of the requested operation.

                                  Search results identify hotel, location, source
PR-SRCH-05                        coverage, best returned total and quote freshness         P0
                                  without implying every source was checked.

                                  Users can open a canonical hotel detail view and
PR-SRCH-06                                                                                  P0
                                  compare offers for the same requested stay.

                                  Partial results are displayable with clear source
PR-SRCH-07                        status; provider failures do not block valid results      P0
                                  from other sources.

                                  Search supports pagination and configurable
PR-SRCH-08                        sorting/filtering based only on returned and              P0
                                  permitted fields.




9.3 Cross-platform offer comparison
ID                                Requirement                                               Priority

                                  Offers for the same canonical hotel and stay are
PR-CMP-01                                                                                   P0
                                  normalised into a common comparison view.

                                  Comparison displays full-stay total payable where
PR-CMP-02                         returned, currency, taxes/mandatory fees,                 P0
                                  room/rate, meal, cancellation and payment terms.

                                  System labels offers as Equivalent Rate,
PR-CMP-03                         Different/Comparable Rate, or Insufficient Data for       P0
                                  pre-booking display.

                                  Users can sort by lowest equivalent total and
PR-CMP-04                         inspect other trade-offs without hiding material          P0
                                  differences.

                                  Each displayed offer shows source and
PR-CMP-05                                                                                   P0
                                  observation timestamp/freshness state.

                                  If full total, availability or material terms are
                                  missing, the offer is marked
PR-CMP-06                                                                                   P0
                                  incomplete/informational and cannot be promoted
                                  as best equivalent price.




9.4 Provider handoff
ID                                Requirement                                               Priority

                                  Users can open the selected provider/hotel offer
PR-OUT-01                                                                                   P0
                                  through an authorised HTTPS deep link.

                                  StayDrop does not accept payment, create the
PR-OUT-02                         reservation or guarantee final provider checkout          P0
                                  price.

                                  The UI warns that rates and inventory may change
PR-OUT-03                                                                                   P0
                                  before or during provider checkout.

                                  Click-out tracking, attribution or affiliate parameters
PR-OUT-04                                                                                   P0
                                  are used only where permitted and disclosed.




                                 Confidential working draft | StayDrop v4.0 | Page 7
```

### PRD v4.0 — PDF page 8

```text
                                                                                  STAYDROP / PRODUCT REQUIREMENTS DOCUMENT

9.5 Existing booking intake and confirmation
ID                                 Requirement                                               Priority

                                   Users can add an existing reservation by original
PR-BKG-01                                                                                    P0
                                   URL or PDF confirmation.

                                   URL validation checks HTTPS, hostname,
PR-BKG-02                                                                                    P0
                                   redirects and unsafe destinations.

                                   System extracts/collects property, dates,
PR-BKG-03                          occupancy, room, meal, cancellation, payment and          P0
                                   total-price fields.

                                   Users can edit and confirm extracted booking fields
PR-BKG-04                                                                                    P0
                                   before monitoring.

                                   Missing or ambiguous mandatory fields block
PR-BKG-05                          monitoring or Exact Match classification and are          P0
                                   explained.

                                   Users can view, pause, resume, stop and remove
PR-BKG-06                                                                                    P0
                                   owned bookings.

                                   No OTA username, password, session cookie or
PR-BKG-07                                                                                    P0
                                   payment card is requested or stored.




9.6 Post-booking monitoring
ID                                 Requirement                                               Priority

                                   Eligible active bookings receive four scheduled
PR-MON-01                          check cycles per 24 hours, best effort subject to         P0
                                   provider quotas and outages.

                                   Only authorised provider adapters may query
PR-MON-02                                                                                    P0
                                   prices and availability.

                                   Each successful observation stores source,
PR-MON-03                          timestamp, currency, total and terms/availability         P0
                                   returned.

                                   Provider timeout, rate limit, error or incomplete
PR-MON-04                                                                                    P0
                                   response is not a price observation.

                                   Monitoring stops after checkout or explicit
PR-MON-05                                                                                    P0
                                   stop/removal/deletion.

                                   Cadence, provider order and source selection are
PR-MON-06                                                                                    P0
                                   configurable without changing application code.




9.7 Savings, history and notifications
ID                                 Requirement                                               Priority

                                   Gross potential savings and estimated net savings
PR-SAVE-01                         are shown separately; unknown costs are never             P0
                                   treated as zero.

                                   Potential, verified opportunity and realised savings
PR-SAVE-02                                                                                   P0
                                   are distinct lifecycle states.

                                   Users can inspect pre-booking search snapshots
PR-HIST-01                         where retained by provider terms and post-booking         P0
                                   price history.

                                   Verified alerts are generated only after
PR-ALERT-01                        deterministic exact-match, freshness, availability        P0
                                   and threshold checks.

PR-ALERT-02                        Repeated unchanged offers are deduplicated.               P0

                                   Email and in-app notifications are supported;
PR-NOTIF-01                                                                                  P0
                                   WhatsApp is opt-in and subject to approval.

                                   Notification content identifies the hotel, dates, price
PR-NOTIF-02                        difference, match class, source and timestamp             P0
                                   without exposing sensitive booking details.




                                  Confidential working draft | StayDrop v4.0 | Page 8
```

### PRD v4.0 — PDF page 9

```text
                                                                                          STAYDROP / PRODUCT REQUIREMENTS DOCUMENT

9.8 AI assistance
 ID                                         Requirement                                             Priority

                                            OCR and structured LLM extraction assist with
 PR-AI-01                                                                                           P0
                                            PDF confirmation fields.

                                            AI may assist canonical hotel/room mapping and
 PR-AI-02                                                                                           P0
                                            cancellation/meal policy interpretation.

                                            AI output includes confidence/evidence and cannot
 PR-AI-03                                   by itself establish live price, availability or exact   P0
                                            rate equality.

                                            A grounded assistant may answer user questions
 PR-AI-04                                   from their saved records; booking actions and           P1
                                            invented live data are prohibited.




10. Price and rate comparability framework
Pre-booking and post-booking use a shared normalisation model but have different reference points. Pre-booking compares
provider offers against one another for the requested hotel/stay. Post-booking compares a new offer against the user-
confirmed reservation.

 Dimension                                  Equivalent-rate condition                               If different or unknown

                                            Same canonical hotel, supported by provider             Different/ambiguous property is not comparable or
 Property
                                            mapping and address/location evidence.                  needs evidence.

 Dates                                      Exact check-in and check-out dates.                     Different dates are not comparable.

                                            Same rooms, adults, children and relevant child
 Occupancy                                                                                          Mismatch is not comparable.
                                            ages.

                                            Equivalent room category, bed configuration and         Known difference is an alternative; unknown
 Room / bed
                                            material capacity/attributes.                           blocks equivalence.

 Meals                                      Equivalent included meals and covered guests.           Show difference; do not call equivalent.

                                            Equivalent refundability, deadline, fees and policy     Show flexibility difference; unknown cannot qualify
 Cancellation
                                            timezone.                                               as equivalent.

                                            Equivalent pay-now/pay-later, deposits and
 Payment                                                                                            Show difference.
                                            restrictions.

                                            Full-stay total payable with taxes and mandatory        No exact price ranking or verified savings if
 Price
                                            fees, or explicit incomplete status.                    incomplete.

                                            Same currency or approved timestamped
 Currency                                                                                           Mark currency incomplete until normalised.
                                            conversion for comparison.

                                            Offer is available for the requested stay at            Stale/unavailable offers cannot be promoted as
 Availability
                                            observation time and revalidated where required.        currently bookable.



  Do not mix unlike offers A cheaper non-refundable room may still be useful, but it must appear as a different option
  rather than an equivalent saving. A different hotel can appear in destination search as a separate property choice, but it is
  not a cross-platform rate match for the selected hotel.



10.1 Pre-booking labels
 Label                                      Meaning                                                 Display treatment

                                            Same hotel/stay/occupancy and material
                                                                                                    Eligible for lowest-equivalent-total sort. Show
 Equivalent Rate                            room/rate conditions meet deterministic
                                                                                                    provider and all conditions.
                                            comparison requirements.

                                            Same property and stay context but one or               Show the difference prominently; do not
 Different / Comparable Rate
                                            more known rate conditions differ.                      present as like-for-like.

                                                                                                    Show only with an incomplete/informational
                                            Material fields, total payable, currency or
 Insufficient Data                                                                                  warning; exclude from equivalent best-price
                                            availability cannot be verified.
                                                                                                    ranking.




                                           Confidential working draft | StayDrop v4.0 | Page 9
```

### PRD v4.0 — PDF page 10

```text
                                                                                              STAYDROP / PRODUCT REQUIREMENTS DOCUMENT

10.2 Post-booking labels
Retain the existing three-level scheme: Exact Match, Comparable Alternative and Not Comparable, with internal Needs
Evidence / Inconclusive / Stale states. Only a fresh, available Exact Match with a complete total and deterministic evidence can
create a verified savings opportunity.


11. Price presentation, sorting and product rules
  Use the full-stay total for requested rooms and occupancy as the primary price. Clearly label per-night or per-room
   amounts if the source does not return the full total.
  Break out base price, taxes, mandatory fees and optional charges when returned. A total with unknown compulsory
   charges is not a complete total.
  Display original currency and any converted value separately with FX source and timestamp.
  Show offer freshness as a timestamp or a provider-defined expiry; do not describe stale observations as current inventory.
  Default pre-booking sort should prioritise lowest total among equivalent offers, not lowest headline price across unlike
   rates.
  Offer a separate lowest-total-overall sort, but label material differences and incomplete conditions.
  Provider failures and missing inventory are source states, not zero-price offers or proof of unavailability across the market.
  No price is reserved by StayDrop. Provider checkout is the final authority on inventory, total and terms.
  Do not infer realised savings from a click-out, booking intent or notification open. Require user-reported final
   booking/refund details.


12. Product edge cases
 Scenario                                                                    Expected behaviour

                                                                             Show available offers and disclose that cross-platform coverage is
 Only one source returns offers
                                                                             limited for this search.

                                                                             Explain that live comparison is unavailable; do not fabricate prices or fall
 No authorised provider connected
                                                                             back to scraping.

                                                                             Show property only if useful, with source/rate-unavailable state; never
 Provider returns property but no rate
                                                                             imply a checked price.

                                                                             Render successful sources and show failed/inconclusive source states
 Provider results are partial
                                                                             separately.

                                                                             Use provider IDs and structured room/bed evidence; uncertain mapping
 Same property has different room names
                                                                             is not equivalent.

                                                                             Mark total incomplete; exclude from equivalent-price winner and savings
 Taxes or mandatory fees unavailable
                                                                             alert.

                                                                             Recheck if supported; otherwise mark last observed and warn that live
 Offer expires or disappears before click-out
                                                                             checkout may differ.

 Different cancellation or meal terms                                        Show as a different/comparable rate with the precise difference.

                                                                             Preserve source currency; use timestamped FX only if configured and
 Currency differs
                                                                             permitted.

                                                                             Ask user or display independent ungrouped property records; never
 Hotel cannot be mapped across providers
                                                                             merge by name alone.

 Booking details missing in URL/PDF                                          Request manual correction; do not silently assume fields.

 Provider outage or rate limit                                               Apply bounded retry/backoff and preserve last successful observation.

                                                                             Estimated net savings is unknown/incomplete, not equal to gross
 Cancellation cost is unknown
                                                                             savings.




13. User stories
 ID                                              User story                                            Acceptance summary

                                                 As a traveller, I want to search hotels by
                                                                                                       Search criteria validated; India inventory queried
 US-01                                           destination and stay details so I can find relevant
                                                                                                       only from authorised sources.
                                                 properties.

                                                 As a traveller, I want to compare the same hotel      Side-by-side offers show total, source, timestamp
 US-02
                                                 across websites so I can choose where to book.        and terms.

                                                Confidential working draft | StayDrop v4.0 | Page 10
```

### PRD v4.0 — PDF page 11

```text
                                                                                            STAYDROP / PRODUCT REQUIREMENTS DOCUMENT

 ID                                        User story                                              Acceptance summary

                                           As a traveller, I want to distinguish flexible from     Differences are visible and not labelled as
 US-03
                                           non-refundable offers.                                  equivalent rates.

                                           As a traveller, I want to open the provider offer to    Authorised outbound link opens provider; no
 US-04
                                           finish booking.                                         StayDrop checkout.

                                           As a traveller, I want to add the reservation I just    URL/PDF intake, extraction review and
 US-05
                                           booked so StayDrop can monitor it.                      confirmation.

                                           As a traveller, I want to see whether the same stay     Four scheduled cycles/day with timestamped,
 US-06
                                           becomes cheaper after booking.                          auditable results.

                                           As a traveller, I want to know whether a cheaper        Exact Match / Comparable Alternative / Not
 US-07
                                           offer is truly equivalent.                              Comparable with field reasons.

                                           As a traveller, I want a realistic net-savings          Known fees deducted; unknown costs explicitly
 US-08
                                           estimate.                                               marked.

                                           As a traveller, I want price alerts through selected    Preferences, WhatsApp consent and deduplication
 US-09
                                           channels.                                               enforced.

                                                                                                   Future jobs stop; historical observations remain
 US-10                                     As a traveller, I want to pause or stop monitoring.
                                                                                                   per retention policy.




14. Success metrics and pilot targets
Targets below are proposed pilot measures, not historical performance claims. Establish baselines during closed testing and
revise after provider coverage, contractual limits and operating cost are known.

 Metric                                                                 Definition / reporting

                                                                        Searches with at least one usable property or rate result / eligible
 Search success rate
                                                                        searches. Segment by destination, provider and query type.

                                                                        Share of searches for which each authorised provider returned a usable
 Provider coverage
                                                                        response; report partial/error/no-inventory states separately.

                                                                        Share of offers with full-stay total, currency, availability and key rate
 Offer completeness
                                                                        conditions populated.

                                                                        Share of hotel searches with at least two equivalent provider offers for
 Comparable offer availability
                                                                        the same hotel/stay.

                                                                        Difference between StayDrop displayed total and provider
 Price display accuracy
                                                                        checkout/validated quote at test time; measure by source.

                                                                        Outbound provider offer clicks / eligible offer views; disclose affiliate
 Provider click-through
                                                                        attribution where applicable.

                                                                        Confirmed imported bookings entering monitoring / submitted bookings;
 Booking activation
                                                                        segment URL vs PDF.

                                                                        Successful eligible checks / scheduled eligible checks, excluding
 Monitoring completion
                                                                        paused/ineligible cycles and reporting outages.

                                                                        Count/value of verified Exact Match opportunities; never label as realised
 Savings opportunities
                                                                        savings.

                                                                        Target zero known false verified savings alerts in acceptance testing and
 False verified alert rate
                                                                        pilot review.

                                                                        Successful provider acceptance/status per channel divided by attempts;
 Alert delivery
                                                                        proposed target at least 98%, measured separately.

                                                                        Cost per search and active booking/day, including provider, AI, storage,
 Operating cost
                                                                        hosting, email and WhatsApp costs.

                                                                        Hard initial pilot capacity ceiling: 100 users. Active booking cap is
 Registered users
                                                                        separately configured.




15. Trust, privacy and user communication
  Explain that search and rate comparison query authorised external providers and may share destination, stay dates and
   occupancy details with those providers.
  Obtain appropriate consent for uploaded booking confirmation processing and separate opt-in for WhatsApp.
                                         Confidential working draft | StayDrop v4.0 | Page 11
```

### PRD v4.0 — PDF page 12

```text
                                                                                        STAYDROP / PRODUCT REQUIREMENTS DOCUMENT

 Do not request or store OTA passwords, session cookies, card numbers, CVV or payment credentials.
 Use private storage for PDFs; mask booking references and guest details in list views, notifications and URLs.
 Publish separate retention policies for search queries, provider offer snapshots, PDFs, extracted fields, alerts and security
  records.
 Provide access, correction, export and deletion workflows subject to applicable retention obligations.
 Disclose affiliate or attribution links where applicable; ranking must not secretly prefer a provider because of commission.
 State that provider prices/availability may change and provider checkout is authoritative.
 Review applicable Indian privacy rules, partner terms and vendor data-transfer arrangements before launch; this PRD is
  not legal advice.


16. Constraints, assumptions and dependencies
Type                                      Item                                                    Status

                                          India hotels only; all travellers; English MVP; free
Confirmed baseline                                                                                Confirmed
                                          pilot; up to 100 registered users.

                                          Four scheduled checks per 24 hours for active
Confirmed baseline                                                                                Confirmed
                                          monitored bookings.

                                          Email, in-app and WhatsApp channels; WhatsApp
Confirmed baseline                                                                                Confirmed
                                          requires separate opt-in.

                                          Existing reservation intake by original URL or PDF
Confirmed baseline                                                                                Confirmed
                                          confirmation.

                                          Pre-booking hotel search and cross-provider offer
New core scope                                                                                    Product direction
                                          comparison is a P0 core capability.

                                          Anonymous search allowed; account required to
Proposed                                                                                          Confirm before UX freeze
                                          save/bookmark, import bookings and monitor.

                                          Pre-booking offer snapshots retained only for
Proposed                                  provider-permitted duration; default short-lived        Contract-dependent
                                          session.

                                          First authorised live demand-side provider and
Open                                                                                              Launch-critical
                                          required response fields.

                                          Provider display, deep-link, caching, attribution and
Open                                                                                              Before provider launch
                                          affiliate disclosure rules.

                                          Active booking cap per user and global cap;
Open                                                                                              Before pilot
                                          search rate limits.

                                          Search result latency target and provider timeout
Open                                                                                              Before performance testing
                                          budgets.

                                          Savings threshold, re-alert cooldown and minimum
Open                                                                                              Before alerts pilot
                                          re-alert improvement.

                                          PDF size/page limits and document/data retention
Open                                                                                              Before real PDF acceptance
                                          durations.

                                          AI vendor/model, WhatsApp BSP, hosting region
Open                                                                                              Before production
                                          and data transfer review.

                                          At least two independent authorised rate sources
                                          (or one approved multi-source aggregator with
Dependency                                clear underlying-source attribution) for India hotel    Launch-critical
                                          search, price, availability and permitted outbound
                                          links.

                                          At least one authorised source with explicit
Dependency                                repeated rate-check permission for post-booking         Launch-critical
                                          monitoring.

                                          Operating budget for API calls, AI, hosting,
Dependency                                storage, email and WhatsApp despite free user           Launch-critical
                                          pricing.




                                         Confidential working draft | StayDrop v4.0 | Page 12
```

### PRD v4.0 — PDF page 13

```text
                                                                                                 STAYDROP / PRODUCT REQUIREMENTS DOCUMENT


17. Risks and mitigations
Risk                                             Impact                                                Mitigation

                                                                                                       Secure and prove two independent comparison
                                                 Cross-platform comparison cannot operate as           sources (or an approved attributed aggregator);
Insufficient authorised provider coverage
                                                 promised; monitoring may also be limited.             separately secure at least one repeat-check
                                                                                                       source for monitoring.

                                                                                                       Review partner eligibility, permitted purpose,
                                                 Contract breach, data-display restriction or
Provider purpose does not permit comparison                                                            caching, display, redistribution and deep-link
                                                 integration shutdown.
                                                                                                       terms.

                                                                                                       Show per-source coverage state on every search
Provider coverage is uneven                      Users may assume all named sites were searched.
                                                                                                       and booking detail.

                                                                                                       Canonical property/room mapping, conservative
Rates differ in room/rule meaning                False cheapest result or false savings alert.
                                                                                                       deterministic matching and explicit differences.

                                                                                                       Timestamp, freshness state, recheck where
Quote changes before click-out                   User frustration and price mismatch.
                                                                                                       supported and no-reservation warning.

                                                                                                       Mark incomplete; exclude from equivalent-price
Taxes/fees are incomplete                        Misleading total price.
                                                                                                       winner where material.

                                                                                                       Field confidence/evidence, user confirmation and
AI extraction error                              Incorrect booking conditions and false matches.
                                                                                                       deterministic rules.

                                                                                                       Search throttles, active-booking caps, provider
Free MVP incurs uncontrolled costs               Unsustainable pilot.
                                                                                                       budgets, cost telemetry and circuit breakers.

                                                                                                       Private storage, RLS, signed URLs, minimisation,
Sensitive PDFs or booking data leak              Privacy and security incident.
                                                                                                       scanning and retention/deletion.

                                                                                                       Disclose relationships, separate commercial
Affiliate incentives harm neutrality             Loss of trust.
                                                                                                       ranking from best-value logic and audit ordering.




18. MVP acceptance criteria
1. A user can search a destination or hotel for India properties using dates, rooms and guest composition.
2. At least two independent rate sources (or an approved aggregator with distinct underlying-source attribution) are contractually and
     technically authorised for India hotel search/rate display and return auditable offers.
3. The user can compare at least two provider offers for the same canonical hotel when the provider inventory makes this possible; if only one
     source responds, coverage is disclosed.
4. Offer cards display source, timestamp/freshness, full-stay total where available, currency, taxes/fees, room/rate and material booking terms.
5. Different or incomplete rates are not presented as equivalent offers or as the lowest like-for-like price.
6. An authorised provider deep link opens the selected offer and StayDrop does not collect payment or create the booking.
7. A user can import an existing booking by URL or PDF, review/correct fields and confirm before monitoring.
8. Four scheduled monitoring cycles per day are created for eligible active bookings, subject to quotas and operational state.
9. Exact Match, Comparable Alternative and Not Comparable logic is correct and traceable to field-level outcomes.
10. Gross, estimated net, potential, verified and realised savings are correctly distinguished; unknown costs remain unknown.
11. Email and in-app alerts operate; WhatsApp is gated by explicit consent and approved configuration.
12. Provider errors, stale offers and incomplete responses cannot create false price movements or verified savings alerts.
13. RLS and API ownership tests prevent cross-user access to bookings, offers, searches, documents and alerts.
14. Retention, deletion, backup, incident handling, provider terms and source coverage disclosures are documented and tested.
15. Pilot capacity is capped at 100 registered users with separate configurable search and active-booking limits.


19. Decisions required before build freeze
Decision                                         Why it matters                                        Required before

                                                 Affects conversion, abuse controls, user data
Anonymous vs authenticated hotel search                                                                UX/API freeze
                                                 retention and schema ownership.

                                                 Determines whether cross-platform comparison
Minimum two comparison sources and
                                                 can be truthfully launched and which offers may       Search MVP launch
commercial model
                                                 be displayed/linked.

Provider priority and fan-out order              Controls coverage, latency, quota and cost.           Integration planning

                                                 Provider terms may restrict caching or historical
Offer retention/cache policy                                                                           Data model freeze
                                                 display.

                                                 Defines loading, partial state and provider
Search timeout/partial-result policy                                                                   Performance/UAT
                                                 failure UX.


                                               Confidential working draft | StayDrop v4.0 | Page 13
```

### PRD v4.0 — PDF page 14

```text
                                                                                         STAYDROP / PRODUCT REQUIREMENTS DOCUMENT

 Decision                                    Why it matters                                        Required before

                                             Registered-user cap alone does not control API
 Active-booking and global job caps                                                                Pilot
                                             volume.

                                             Prevents noisy or commercially arbitrary
 Alert threshold and cooldown                                                                      Alert pilot
                                             notifications.

 PDF limits, retention and data rights       Protects privacy and controls storage/AI cost.        PDF production

                                             Quality, privacy, region, policy and cost
 AI, WhatsApp and hosting vendors                                                                  Production
                                             dependencies.

 Affiliate disclosures and ranking policy    Protects neutral comparison and trust.                Provider click-out launch




20. Source baseline and traceability
This v4.0 PRD is a consolidated evolution of the user-supplied StayDrop PRD v3.0 (21 pages, dated 03 November 2026) and
the companion StayDrop SRD v3.0 (40 pages, dated 03 November 2026). It retains the India-only market, all-traveller
audience, English MVP, free pilot, 100 registered-user capacity, original URL/PDF booking intake, four daily monitoring cycles,
provider-authorised data access, three-level post-booking match model, savings states, email/in-app/WhatsApp notifications,
AI-assisted extraction, privacy controls, operating limits, and prohibition on automatic booking/cancellation and unauthorised
scraping.
The key product change is that hotel discovery and cross-platform price comparison before booking are elevated to P0 and
positioned alongside post-booking monitoring as the two halves of one customer lifecycle. The exact provider integrations,
commercial permissions, API capabilities and launch thresholds remain dependencies/open decisions until independently
confirmed.




                                            Confidential working draft | StayDrop v4.0 | Page 14
```


---

*Consolidation note: source preservation transcripts were extracted from the supplied PDFs. PDF text extraction may not perfectly reproduce visual layout; the integrated requirements above provide the structured reading layer. No requirement, table, appendix, or source point was intentionally removed.*
