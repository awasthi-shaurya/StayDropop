# StayDrop — Reconciliation Summary

**Decision date:** 29 December 2026  
**Updated files:** PRD v4.1, SRD v4.1, TRD v1.1

## Owner-approved product decisions applied

1. **Anonymous search:** allowed through short-lived, scoped and rate-limited guest sessions. Supabase sign-in is required for saved searches, bookmarks, booking imports, monitoring, persistent history and account-linked alerts.
2. **Account age:** users under 18 may create and operate accounts, subject to age-appropriate safeguards and any parent/guardian consent required for the use case. The policy is approved; the exact safeguard and consent implementation remains a public-launch gate.
3. **Public AI:** Gemini is limited to permitted internal synthetic/appropriately redacted testing. Public AI is disabled until a non-Gemini alternative provider is approved for the intended user audience (including minors), data categories, security, privacy, region and retention. Manual booking entry/correction remains available.
4. **AI priority:** OCR, structured booking extraction and advisory hotel/room/policy mapping remain P0 capabilities but are public-release-gated. The grounded conversational support assistant is P1.
5. **Monitoring:** one central dispatcher initiates four daily cycles at 00:00, 06:00, 12:00 and 18:00 Asia/Kolkata (IST). Provider quotas, outages and queue lag may defer completion.

## Additional reconciliation applied

- The SRD's outdated Next.js/Vercel proposal was replaced in the active requirements body with the approved React + Vite + TypeScript, Node.js + TypeScript, Supabase PostgreSQL/Auth/Storage, Prisma, Zod, Trigger.dev, Cloudflare Pages and Render baseline.
- The TRD remains the technical authority and preserves the existing repository, folder structure and working modules.
- PRD and SRD now distinguish anonymous search from authenticated/persistent features and document guest-session scope, expiry and security tests.
- Manual booking entry/correction is a required P0 path whenever public AI is disabled or unavailable.
- AI priorities are consistent: extraction/mapping P0 (gated), conversational support P1.
- The three active bodies point to one another's reconciled versions. Original source appendices remain intact but are explicitly marked historical and non-normative where they conflict with the active baseline.

## Remaining launch dependencies (not owner-policy contradictions)

- Guest-session credential transport, TTL, abuse limits and sign-in conversion design.
- Age assurance, consent/guardian workflow where required, minor-specific support, privacy and retention controls.
- Approval of a non-Gemini public AI provider for the exact all-ages audience and data types.
- Two independent authorised attributed rate sources for full cross-platform comparison; at least one source separately authorised for repeat monitoring.
- Provider terms, cache/retention rights, quota and fan-out decisions.
- Active-booking/search limits, latency/freshness targets, savings thresholds and alert cooldowns.
- Email sender, WhatsApp BSP/templates, hosting/data region, backup/restore and production reliability decisions.

## Version authority

- `StayDrop_PRD_Reconciled_v4.1.md` — product outcomes and priorities.
- `StayDrop_SRD_Reconciled_v4.1.md` — testable system behaviour and requirements.
- `StayDrop_TRD_Reconciled_v1.1.md` — approved implementation architecture and technical controls.

When any shared decision changes, update all three documents and the TRD decision register in the same change set.
