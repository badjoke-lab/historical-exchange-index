# HEI v1 and Post-v1 Execution Roadmap

Status: active execution source of truth  
Repository: `badjoke-lab/historical-exchange-index`  
Checkpoint: 2026-08-16

Repository state, reviewed build output, and current GitHub state are authoritative. Dynamic values such as the current main SHA and open pull requests must be read at recovery time rather than treated as permanent roadmap text.

## 1. Required reading order

1. `AGENTS.md`
2. `docs/operations/CLOUDFLARE_DEPLOYMENT_POLICY.md`
3. `config/cloudflare-pages-project.json`
4. this roadmap
5. `docs/HEI_AI_ERA_REGISTRY_SPEC.md`
6. `docs/HEI_AI_ERA_EXECUTION_SCHEDULE.md`
7. `config/maintainer-recovery-contract.json`
8. `docs/HEI_PRODUCT_SURFACES_SPEC.md`
9. `docs/HEI_DATA_GROWTH_MILESTONES_SPEC.md`
10. `docs/HEI_LOCALIZATION_STRATEGY_AND_FOUNDATION_SPEC.md`
11. `docs/HEI_L1_JAPANESE_PILOT_IMPLEMENTATION_PLAN.md`
12. `docs/HEI_L2_LOCALIZATION_EVALUATION_PLAN.md`
13. task-specific specifications and contracts

Execution order comes from this roadmap. Detailed behavior and completion gates come from the relevant specification and current reviewed contracts. The AI-era registry specification and schedule are mandatory cross-cutting authorities for provenance, lifecycle follow-up, deterministic machine use, Explorer, Compare, Stats, and any later AI-assisted retrieval.

## 2. Operating rules

- Canonical changes require reviewed pull requests.
- Monitoring must not directly edit reviewed public state.
- Raw monitoring and unreviewed candidates remain internal.
- Canonical facts remain single-source across locales.
- Explorer query keys, Compare selection keys, enum values, and reviewed slugs remain locale-independent.
- Reviewed milestone counts use public build aggregation semantics, not base-array lengths or candidate counts.
- No third-language pilot may launch before 1000 reviewed entities, Japanese Pilot evidence, an L-2 decision, and a Language Selection Gate decision.
- No third language is preselected.
- Only one additional language pilot should run at a time.
- Production diagnosis starts with deployed commit verification.
- Dynamic main SHA and open PR state must come from current GitHub state.
- AI-era machine-readable, provenance, lifecycle, Explorer, Compare, and Stats boundaries remain mandatory after the finite implementation pass; completion does not authorize weaker review or generated canonical facts.

## 3. Current checkpoint

```text
Phase G — v1.0 Integration Baseline: COMPLETE
Phase H — Compare v1:                 COMPLETE
D-750 Reviewed Entity Milestone:      COMPLETE
L-1 Japanese Pilot:                   COMPLETE / PUBLIC
L-2 Localization Evaluation Gate:     HOLD / EVIDENCE CAPTURE
D-1000 Reviewed Entity Milestone:     COMPLETE
AI-era finite resilience pass:        COMPLETE
Language Selection Gate:              BLOCKED UNTIL L-2 EVIDENCE / DECISION
```

D-1000 frozen completion state:

```text
Entities: 1000
Events:   1025
Evidence: 3781
English dossiers:  1000
Japanese dossiers: 1000
Sitemap dossier routes: 1000 English + 1000 Japanese
```

Current reviewed public state under build aggregation semantics at the 2026-08-16 AI-era closeout:

```text
Entities: 1034
Events:   1039
Evidence: 3871
```

Current authority:

```text
config/maintainer-recovery-contract.json
docs/audits/HEI_D1000_MILESTONE_COMPLETION_2026-08-09.md
docs/HEI_L2_LOCALIZATION_EVALUATION_PLAN.md
data-evaluation/l2-localization-evidence.json
docs/HEI_AI_ERA_REGISTRY_SPEC.md
docs/HEI_AI_ERA_EXECUTION_SCHEDULE.md
docs/audits/HEI_AI_ERA_FINITE_PASS_CLOSEOUT_2026-08-16.md
```

D-1000 is complete. L-2 remains HOLD because required external Search Console, GA4, indexing, and operator-burden evidence is not yet complete. The 1000-entity prerequisite for Language Selection is satisfied, but Language Selection remains blocked until the L-2 evidence and decision requirements are satisfied.

The finite AI-era resilience pass is a completed cross-cutting track. It does not reorder the separate localization roadmap and does not stop ongoing reviewed record growth, monitoring, corrections, evidence maintenance, or scheduled lifecycle follow-up.

### Balancer BIP-928 review delta (PR #1013; pending merge)

The reviewed-build projection for this **PR branch**, not yet a deployed `main` checkpoint, is:

```text
Entities: 1075
Events:   1141
Evidence: 4113
```

It reflects one added Balancer approval event and two associated official sources, with no new exchange entity. The accompanying recovery contract is updated to validate this proposed branch. After review and merge, derive the current public counts again rather than treating these figures as an independent production statement.

### Aero legacy-emissions transition review delta (PR #1014)

The reviewed-build projection for this branch, subject to exact-head checks and deployment verification, is:

```text
Entities: 1075
Events:   1143
Evidence: 4117
```

This adds two announcement/transition events and four official evidence records for Aerodrome and Velodrome without reclassifying either protocol as dead, merged or rebranded. The 2026-10-22 legacy AERO/VELO emissions cutoff is scheduled, not confirmed complete. This is a reviewed data projection, not proof of Cloudflare production deployment.

## 4. Reviewed-count semantics

Do not recover counts from base-array lengths alone.

Authority:

```text
docs/HEI_DATA_GROWTH_MILESTONES_SPEC.md
scripts/lib/reviewed-bundle-aggregation.mjs
scripts/lib/entity-corrections.mjs
```

Milestones count reviewed public state after reviewed bundle aggregation, entity correction, identity resolution, and event/evidence merge semantics.

The D-1000 milestone target `reviewed public entities >= 1000` is complete. Post-D-1000 reviewed growth has advanced the current public state to 1034 entities / 1039 events / 3871 evidence at this checkpoint. Dynamic counts must still be derived at recovery time rather than copied forward blindly.

## 5. Completed phases and frozen baseline evidence

```text
Phase C    Registry milestone                  COMPLETE
Phase D    Change layer                        COMPLETE
Phase E    Discovery foundation                COMPLETE
Phase E.5  Explorer v1                         COMPLETE
Phase F-1  Multilingual Foundation             COMPLETE
G-1        Accessibility Audit                 COMPLETE
G-2        URL Safety Audit                    COMPLETE
G-3        Cross-surface Integration Audit     COMPLETE
G-4        Machine/Public Consistency Audit    COMPLETE
G-5        Production Integration/Verification COMPLETE
G-6        Maintainer Recovery Validation      COMPLETE
G-7 v1.0 Baseline Checkpoint                   COMPLETE
Phase H    Compare v1                           COMPLETE
D-750      Reviewed Entity Milestone            COMPLETE
L-1        Japanese Pilot                       COMPLETE / PUBLIC
D-1000     Reviewed Entity Milestone            COMPLETE
AI-era B-H finite resilience track             COMPLETE
```

Frozen and phase-completion evidence:

```text
docs/audits/HEI_G7_V1_BASELINE_CHECKPOINT_2026-07-07.md
config/v1-baseline-contract.json
scripts/validate-v1-baseline.mjs
docs/audits/HEI_H5_COMPARE_V1_COMPLETION_2026-07-08.md
docs/audits/HEI_D750_MILESTONE_COMPLETION_2026-07-10.md
docs/audits/HEI_L1_JAPANESE_PILOT_ROUTE_ACTIVATION_COMPLETION_2026-07-10.md
docs/audits/HEI_D1000_MILESTONE_COMPLETION_2026-08-09.md
docs/audits/HEI_AI_ERA_FINITE_PASS_CLOSEOUT_2026-08-16.md
```

The frozen v1 baseline remains historical evidence. Current reviewed counts may grow without changing its baseline SHA, route contract, schema contract, or safety boundaries.

## 6. Parallel lanes

### Lane A — Data and quality

```text
candidate discovery
normalize / dedupe
reviewed additions
record strengthening
status / lifecycle updates
quality repair
archive / evidence improvement
D-1000 Reviewed Entity Milestone       COMPLETE
post-D-1000 growth continues under the same quality rules
AI-era lifecycle follow-up continues through normal reviewed Lane A
```

### Lane B — Product and localization

```text
Phase H — Compare v1                   COMPLETE
L-1 Japanese Pilot                     COMPLETE / PUBLIC
L-2 Localization Evaluation Gate       HOLD / EVIDENCE CAPTURE
Japanese staged expansion              ONLY AFTER GO
Language Selection Gate                AFTER L-2 EVIDENCE / DECISION
Phase I — Discovery Log Trial          AFTER LANGUAGE SELECTION GATE
Phase J — NL Filter Translator         DEFERRED / CONDITIONAL AFTER EVIDENCE
Phase K — API Expansion                CONDITIONAL
```

### Lane C — Operations

```text
monitoring
quality monitoring
review queues
reviewed Registry Updates
monthly reviewed snapshots
production verification
future lifecycle checkpoints from Issue #768
```

### Lane D — Machine use

```text
canonical JSON
record-level reviewed bundles
/stats.json
/stats-history.json
schema stability
version / manifest integrity
reviewed feeds
Explorer contract stability
Compare contract stability
static deterministic outputs before API infrastructure
API expansion only after demonstrated need
```

## 7. Fixed post-v1 priority sequence

```text
Phase H — Compare v1                   COMPLETE
        ↓
D-750 Reviewed Entity Milestone        COMPLETE
        ↓
L-1 Japanese Pilot                     COMPLETE / PUBLIC
        ↓
L-2 Localization Evaluation Gate       HOLD / EVIDENCE CAPTURE
        ↓
D-1000 Reviewed Entity Milestone       COMPLETE
        ↓
Language Selection Gate                BLOCKED ON L-2 EVIDENCE / DECISION
        ↓
Phase I — Discovery Log Trial
```

Canonical growth and quality work may continue while L-2 evidence is captured, but public rollout gates remain fixed. The completed AI-era B-H resilience track is orthogonal to this sequence and does not bypass L-2 or Language Selection gates.

## 8. Phase H — Compare v1

State: `COMPLETE`

Authority:

```text
docs/HEI_PRODUCT_SURFACES_SPEC.md
docs/HEI_COMPARE_V1_SPEC.md
config/compare-v1-contract.json
docs/audits/HEI_H5_COMPARE_V1_COMPLETION_2026-07-08.md
docs/HEI_AI_ERA_COMPARE_EXTENSION_SPEC.md
```

Compare remains reviewed-facts-only and must not introduce synthetic risk scores, investment rankings, unreviewed candidates, or AI-generated factual claims. The AI-era extension adds reviewed provenance/verification fields without changing the 2–4 entity selection contract.

## 9. D-750 Reviewed Entity Milestone

State: `COMPLETE`

```text
Entities: 750
Events:   1004
Evidence: 3219
```

Authority:

```text
docs/HEI_DATA_GROWTH_MILESTONES_SPEC.md
docs/audits/HEI_D750_MILESTONE_COMPLETION_2026-07-10.md
```

## 10. L-1 Japanese Pilot

State: `COMPLETE / PUBLIC`

The pilot preserves a broad Japanese UI shell, localized major controls, English fallback, canonical facts single-source, all reviewed Japanese dossier routes, and locale-safe metadata and sitemap coverage.

Authority:

```text
docs/HEI_LOCALIZATION_STRATEGY_AND_FOUNDATION_SPEC.md
docs/HEI_L1_JAPANESE_PILOT_IMPLEMENTATION_PLAN.md
docs/audits/HEI_L1_JAPANESE_PILOT_ROUTE_ACTIVATION_COMPLETION_2026-07-10.md
```

## 11. L-2 Localization Evaluation Gate

State: `HOLD / EVIDENCE CAPTURE`

Decision semantics:

```text
GO    -> staged Japanese expansion may continue; Language Selection becomes eligible for execution
HOLD  -> keep Pilot stable; continue evidence capture and core/data-quality work
PIVOT -> retain useful Pilot work; do not expand aggressively; repair or reduce scope before Language Selection
```

L-2 does not authorize a third language. D-1000 is complete, but until the observation and required external metrics are complete and the decision is reproducible from real evidence, HOLD remains correct and Language Selection remains blocked.

Authority:

```text
docs/HEI_L2_LOCALIZATION_EVALUATION_PLAN.md
config/l2-localization-evaluation-contract.json
data-evaluation/l2-localization-evidence.json
```

## 12. D-1000 Reviewed Entity Milestone

State: `COMPLETE`

```text
Target:   reviewed public entities >= 1000
Entities: 1000
Events:   1025
Evidence: 3781
Remaining: 0 reviewed entities
```

Completion authority:

```text
docs/HEI_DATA_GROWTH_MILESTONES_SPEC.md
docs/audits/HEI_D1000_MILESTONE_COMPLETION_2026-08-09.md
```

The milestone was completed on reviewed `main` after BX50 with record overlap, duplicate, ID-collision, count-semantics, machine/public, URL-safety, localization, and public-output validation passing.

Post-D-1000 data growth remains allowed and should continue to use the same reviewed PR, evidence, dedupe, and manual-merge boundaries.

## 13. Language Selection Gate

State: `BLOCKED ON L-2 EVIDENCE / DECISION`

Prerequisites:

```text
D-1000 COMPLETE                         SATISFIED
Japanese Pilot evidence exists          INCOMPLETE
L-2 decision reproducible from evidence INCOMPLETE
```

No third language is preselected.

Decision:

```text
NO LAUNCH
  keep en + ja only

PILOT ONE LANGUAGE
  select exactly one evidence-supported third language
```

Do not run this gate from language preference or chat memory alone. It must use HEI-specific evidence and the L-2 decision record.

## 14. Phase I — Discovery Log Trial

```text
monitoring/research finding
        ↓
manual review
        ↓
structured research note
        ↓
public Discovery Log trial
```

Automatic publication of raw monitoring findings remains prohibited.

## 15. Conditional later phases

### Phase J — NL Filter Translator

Current decision: `DEFER`.

Authority:

```text
docs/audits/HEI_AI_ERA_NATURAL_LANGUAGE_FILTER_EVALUATION_2026-08-16.md
```

Re-open only when evidence demonstrates real user/consumer need. Any future implementation must compile to the deterministic Explorer query contract, expose the resulting structured query, fail closed on unsupported concepts, remain optional, and never invent canonical facts or records.

### Phase K — API Expansion

Activate only after real external consumer need that static files cannot satisfy. Record-level bundles and deterministic Stats JSON remain the default machine-use path while sufficient.

## 16. AI-era resilience track

State: `COMPLETE` for the finite 2026-08 implementation pass.

Authority:

```text
docs/HEI_AI_ERA_REGISTRY_SPEC.md
docs/HEI_AI_ERA_EXECUTION_SCHEDULE.md
docs/audits/HEI_AI_ERA_PROVENANCE_LIFECYCLE_AUDIT_2026-08-15.md
docs/audits/HEI_AI_ERA_LIFECYCLE_FOLLOWUP_PASS_2026-08-16.md
docs/audits/HEI_AI_ERA_NATURAL_LANGUAGE_FILTER_EVALUATION_2026-08-16.md
docs/audits/HEI_AI_ERA_FINITE_PASS_CLOSEOUT_2026-08-16.md
```

Implemented direction:

```text
reviewed record-level machine-readable bundles       COMPLETE
Explorer provenance / verification strengthening    COMPLETE
Compare deterministic provenance extension           COMPLETE
Stats deterministic machine-readable outputs         COMPLETE
current-date lifecycle follow-up                      COMPLETE
natural-language translator evaluation                COMPLETE / DEFER
```

Stage A ordinary reviewed operations continue by design. Future lifecycle checkpoints remain normal Lane A / monitoring work and are tracked in Issue #768.

## 17. Immediate execution order

```text
1. Continue L-2 evidence capture under HOLD                CURRENT
2. Continue reviewed data/quality/lifecycle work in Lane A
3. Populate required external and operator-burden metrics
4. Reproduce the L-2 GO / HOLD / PIVOT decision
5. Run the Language Selection Gate
6. Phase I — Discovery Log Trial
7. Phase J only if later evidence justifies reopening
8. Phase K only if justified
```

## 18. Recovery

Primary runbook:

```text
docs/operations/HEI_MAINTAINER_RECOVERY_RUNBOOK.md
```

Recovery must determine repository identity, current main SHA, open PRs, deployment policy, roadmap checkpoint, AI-era registry/schedule state, active specifications, reviewed counts under build semantics, production/baseline verification state, required validation commands, and the first incomplete roadmap item.

At the 2026-08-16 checkpoint, recovery should resolve at minimum:

```text
Phase H COMPLETE
D-750 COMPLETE
L-1 COMPLETE / PUBLIC
L-2 HOLD / EVIDENCE CAPTURE
D-1000 COMPLETE
AI-era finite resilience pass COMPLETE
Entities: 1034
Events: 1039
Evidence: 3871
Language Selection BLOCKED ON L-2 EVIDENCE / DECISION
```

Dynamic main SHA, counts after later reviewed growth, and open PR state must still be read from current GitHub state.

## 19. Change control

Update this roadmap together with relevant specifications before changing:

- Compare position or contract behavior;
- 750 as the Japanese Pilot gate;
- L-1 scope;
- L-2 decision semantics;
- 1000 as the Language Selection Gate prerequisite;
- third-language selection rules;
- Discovery Log order;
- conditional activation of Phase J or K;
- AI-era provenance, lifecycle, machine-readable, deterministic-search, Compare, Stats, or AI-assisted retrieval boundaries.

Fixed localization priority remains:

```text
Compare -> 750 -> Japanese Pilot/evaluation -> 1000 -> language selection
```

The completed AI-era finite pass remains a mandatory cross-cutting product constraint rather than a replacement for that localization order.

## 2026-10-30 Binance incident canonical delta (review pending)

The reviewed-build aggregation for this proposed Binance incident update reports **1075 entities**, **1145 events**, and **4121 evidence** in the PR branch. Relative to the immediately preceding reviewed corpus, this is +0 entity, +2 events, and +4 evidence. The global Binance entity is provisionally `limited` as of the official October 30 announcement; it must be rechecked for resumed deposits/withdrawals before an active restoration. These numbers are branch observations, not production-parity claims. The active L-2 HOLD / evidence-capture gate and Lane A growth priorities remain unchanged.

## 2026-10-31 Binance screenshot provenance follow-through (review pending)

Existing Binance exchange `hei_ex_000003` reviewed bundle delta: **+0 entities / +5 events / +10 evidence**. These items are separately dated May 2019 theft, April 2022 Dutch registration enforcement, May 2024 Canadian registration/reporting enforcement, June 2024 Indian AML enforcement, and the October 30 2026 corporate loss-coverage allocation *claimed by Binance*; they are **not** all October 2026 hack losses. The branch reviewed count target is **1075 entities, 1150 events, 4131 evidence**. Any actual reimbursement, reserve proof, full withdrawal reopening, or actor identification requires a later evidence-backed event. The existing Lane A growth priority and L-2 HOLD gate remain unchanged.

## 2026-11-28 Mt. Gox civil rehabilitation filing record (review pending)

New reviewed bundle for existing exchange `hei_ex_000001`: **+0 entities / +1 event / +2 evidence**. The bundle records the February 28, 2014 application for commencement of civil rehabilitation proceedings (minji saisei) at the Tokyo District Court, which the entity record already references as its death-date marker but which had no event or evidence backing. The event is supported by MtGox Co., Ltd.'s first-party announcement of the application and by the bankruptcy trustee's July 23, 2014 report to the Tokyo District Court, and is kept distinct from the April 24, 2014 commencement of bankruptcy proceedings already recorded in the canonical base events. The branch reviewed count target is **1075 entities, 1151 events, 4133 evidence**. The existing Lane A growth priority and L-2 HOLD gate remain unchanged.

## 2026-11-28 GOPAX incident follow-up (review pending)

Existing GOPAX `hei_ex_000753`: +0 entities / +4 events / +9 evidence. The proposed reviewed-build count target is **1075 entities, 1155 events, 4142 evidence**, derived from the preceding checkpoint (1075 entities, 1151 events, 4133 evidence) and subject to branch validation. The 2026-11-06 transfer/trading suspensions are documented with indexed first-party guidance and independent reporting; the 2026-11-09 continued suspension is separately supported. No later service resumption was confirmed in the 2026-11-18 review. Two later developments are recorded in the same bundle: the 2026-09-08 intrusion at operator Streami, whose confirmed personal-information leak scope grew from an initially disclosed 9 people to 2,009 in Financial Supervisory Service figures reported on 2026-11-18/19, kept as a separate event from the November suspension; and Streami's failure to present a financial restructuring plan by the 2026-11-20 VASP re-filing deadline, reported on 2026-11-22 and recorded as a regulatory follow-up. The proposed `limited` status is the last evidence-supported disposition, not a live availability assertion. The L-2 HOLD gate and Lane A priorities are unchanged. This branch projection is not a production-parity claim. Successor to PR #1026, rebased onto current main.

## 2026-11-30 Blast L2 wind-down impacts (review pending)

Existing BladeSwap `hei_ex_000400`, BlasterSwap `hei_ex_000401`, and Blitz Exchange `hei_ex_000596` reviewed bundles: **+0 entities / +3 events / +6 evidence**. The proposed reviewed-build count target is **1075 entities, 1158 events, 4148 evidence**, derived from the preceding checkpoint (1075 entities, 1155 events, 4142 evidence) and subject to branch validation. The events record the 2026-10-02 Blast L2 wind-down announcement as a `chain_shutdown_impact` for the three Blast-native or Blast-hosted records, supported by The Block and Decrypt coverage of the announcement, the withdrawal timetable, and the post-October-26 L1 bridge-contract exit path. No death date is inferred for BladeSwap or BlasterSwap from the announcement alone, and Blitz Exchange retains its existing inactive classification; the multichain and already-inactive records reviewed in the accompanying audit note were not reclassified. The L-2 HOLD gate and Lane A priorities are unchanged. This branch projection is not a production-parity claim. Successor to PR #1011 and its duplicate PR #1007, rebased onto current main.

## 2026-11-30 MEXC FinCEN order record (review pending)

Existing MEXC `hei_ex_000015` reviewed bundle: **+0 entities / +1 event / +4 evidence**. The proposed reviewed-build count target is **1075 entities, 1159 events, 4152 evidence**, derived from the preceding checkpoint (1075 entities, 1158 events, 4148 evidence) and subject to branch validation. The event records the November 6, 2026 FinCEN special-measure order restricting certain funds transfers involving MEXC Global, published in the Federal Register on November 10 and effective December 10, 2026, with MEXC's November 7 response that the platform continued operating and had begun an independent review of AML and sanctions controls. The four evidence items are the FinCEN news release, the U.S. Treasury press release, the Federal Register publication, and MEXC's official statement; the FinCEN release is integrated from PR #1027, whose remaining IDs collide with the merged GOPAX bundle. The order is jurisdiction- and institution-specific and does not establish a global exchange shutdown or customer asset losses. The L-2 HOLD gate and Lane A priorities are unchanged. This branch projection is not a production-parity claim. Successor to PR #1029 and PR #1027, rebased onto current main.

## 2026-11-30 MEXC regional wind-downs and Binance transfer restrictions (review pending)

Existing MEXC `hei_ex_000015` and Binance `hei_ex_000003` reviewed bundles: **+0 entities / +5 events / +10 evidence**. The proposed reviewed-build count target is **1075 entities, 1164 events, 4162 evidence**, derived from the preceding checkpoint (1075 entities, 1159 events, 4152 evidence) and subject to branch validation. The events record MEXC's phased Netherlands and France service wind-down announcements (September 29 and October 28, 2026), the November 4 Netherlands remaining-asset custody arrangements with Kraken, and the November 10 Binance transfer restrictions involving designated MEXC entities, recorded on both the MEXC and Binance bundles. MEXC's operating status changes from active to limited based on the documented regional offboarding, not a global shutdown. The FinCEN special-measure event from PR #1028 is excluded here because it was already recorded by PR #1034 (event `hei_ev_261118` with four evidence items). The Decrypt evidence URL is recorded without the stray trailing encoded asterisk present in PR #1028. Scheduled dates and company claims are distinguished from completed events. The L-2 HOLD gate and Lane A priorities are unchanged. This branch projection is not a production-parity claim. Successor to PR #1028, rebased onto current main.

## 2026-12-02 Bybit February 2025 hack primary-source enrichment (review pending)

Existing Bybit `hei_ex_000011` canonical event `hei_ev_000400`: **+0 entities / +0 events / +2 evidence**. The proposed reviewed-build count target is **1075 entities, 1164 events, 4164 evidence**, derived from the preceding checkpoint (1075 entities, 1164 events, 4162 evidence) and subject to branch validation. The February 21, 2025 Ethereum multisig cold-wallet hack was already recorded as `hei_ev_000400`; the duplicate event `hei_ev_261038` proposed by PR #1024 was not added. Instead the two primary sources from PR #1024 were attached to the existing event: Bybit's first-party timeline (401,347 ETH, 90,375 stETH, 15,000 cmETH, 8,000 mETH, approximately USD 1.46 billion on the incident date) and the FBI attribution to North Korean TraderTraitor actors (PSA I-022625-PSA, February 26, 2025). Both URLs were opened and verified on 2026-12-02. The event description now carries the incident-date asset breakdown, and the linked evidence count (4) matches the recorded source_count. The L-2 HOLD gate and Lane A priorities are unchanged. This branch projection is not a production-parity claim. Successor to PR #1024, rebased onto current main.

## 2026-12-16 Binance October 29 postmortem and France MiCA wind-down (review pending)

Existing Binance exchange `hei_ex_000003` reviewed bundle: **+0 entities / +4 events / +11 evidence**. The proposed reviewed-build count target is **1077 entities, 1180 events, 4200 evidence**, derived from the preceding checkpoint (1077 entities, 1176 events, 4189 evidence) and subject to branch validation. The events record the November 1 phased withdrawal restoration, the November 3 initial technical findings on the October 29 multi-chain wallet compromise (including the FBI October 31 DPRK TraderTraitor attribution), the July 2 automatic expiry of Binance France SAS's DASP registration at the end of the MiCA transition, and the November 6 customer notices of December 31 account closures for affected EU accounts. The November 3 disclosure is recorded as a material disclosure about the already-recorded October 29 incident, not a second loss event. The France items are a regional MiCA wind-down, not a global shutdown. The existing Lane A growth priority and L-2 HOLD gate remain unchanged. This branch projection is not a production-parity claim. Successor to PR #1025, rebased onto current main.

## 2026-12-23 CoinEx platform cessation confirmed (review pending)

Existing CoinEx exchange `hei_ex_000418` reviewed bundle: **+0 entities / +1 event / +2 evidence**. The proposed reviewed-build count target is **1077 entities, 1194 events, 4235 evidence**, derived from the preceding checkpoint (1077 entities, 1193 events, 4233 evidence) and subject to branch validation. CoinEx's September 15, 2026 announcement set December 22, 2026 as the end of withdrawals and the cessation of the exchange platform, and kept the status limited with `death_date` null until terminal cessation was confirmed. On December 23, 2026, coinex.com was observed replaced site-wide by a cessation notice stating that platform operations ceased on December 22, 2026, against a December 21, 2026 pre-deadline snapshot of the operating site; the entity is therefore recorded as dead with `death_date` 2026-12-22 and `death_reason` voluntary_shutdown. The notice also published the claim procedure left open by the announcement: unwithdrawn USDT moved to independent custody, claims through support@coinex.com, a 5% monthly custody fee, and an August 22, 2028 claim deadline. That claim channel is recorded as a route for creditors, not as a working exchange. The September 22 and September 29 intermediate milestones are not recorded as separately verified events. CoinEx Wallet and CoinEx Vault remain outside the exchange wind-down. The L-2 HOLD gate and Lane A priorities are unchanged. This branch projection is not a production-parity claim.


### Existing exchange lifecycle and regulatory review (2026-12-24)

Lane A reviewed operations: existing BitradeX, CryptoPanda, BTCC, CoinChief and MEXC bundles add **+0 entities / +11 events / +12 evidence**. The proposed reviewed-build target is **1077 entities, 1205 events, 4247 evidence**, derived from the preceding checkpoint (1077 entities, 1194 events, 4235 evidence). The BitradeX-to-BeyonBank and CoinChief-to-OmniX announcements are recorded under the existing identities rather than duplicated. CryptoPanda has a September 15, 2026 service-end date in the preserved first-party notice; customer recovery and independent transaction outcomes remain unverified. Jurisdiction-specific regulatory warnings are separate historical events rather than a conclusion of global cessation. The already-recorded MEXC FinCEN extension is not duplicated. The L-2 HOLD gate and Lane A priorities remain unchanged. This branch projection is not a production-parity claim.
