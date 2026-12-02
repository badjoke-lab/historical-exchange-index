# HEI record-bundle workflow

This workflow separates the editing source of truth from the generated site data.

## Goal

HEI can keep the existing public data files:

- `data/entities.json`
- `data/events.json`
- `data/evidence.json`

But new exchange records should be authored as one bundle per exchange:

- `records/exchanges/<slug>.json`

The bundle format is easier to review, easier to create through GitHub, and avoids editing three large JSON arrays by hand for every new exchange.

## Bundle shape

Each bundle must contain exactly one exchange entity, its events, and its evidence.

```json
{
  "entity": {},
  "events": [],
  "evidence": []
}
```

The filename must match `entity.slug`:

```text
records/exchanges/txbit.json
```

## Required checks

Run:

```bash
npm run records:validate
```

The validator checks:

- bundle JSON is valid
- `entity`, `events`, and `evidence` are present
- required fields exist
- filename matches `entity.slug`
- ids use HEI prefixes
- event `exchange_id` matches the bundle entity
- evidence `exchange_id` matches the bundle entity
- evidence `event_id` points to an event in the same bundle or is `null`
- event `source_count` equals the number of matching evidence rows
- ids are unique across record bundles

## Build generated data

Run:

```bash
npm run records:build
```

This merges all bundle files into the existing generated files:

- `data/entities.json`
- `data/events.json`
- `data/evidence.json`

The build script refuses to overwrite existing ids already present in the generated data files.

## Identity resolution during build

`records:build` applies the same reviewed identity resolution as the public
aggregation layer (`buildBundleEntityIdMap`). A bundle whose entity resolves
to an existing canonical entity (for example, the same official domain under
a different slug) is a repair bundle for that entity:

- the bundle entity is **not** added as a new entity;
- its events and evidence are merged with `exchange_id` normalized to the
  resolved canonical entity id.

A repair bundle therefore increases the event and evidence counts only,
never the entity count. A bundle with no identity match is a genuinely new
entity and increases all three counts.

## Updating the recovery contract counts

`records:build` verifies the built counts against `reviewed_counts` in
`config/maintainer-recovery-contract.json` **before writing anything**. On a
mismatch it stops with an error that reports the built counts, and the
existing `data/*.json` files are left untouched.

When a reviewed data addition legitimately changes the totals, update the
contract in the same PR, in this order:

1. Add or edit the bundle(s) under `records/exchanges/` and run
   `npm run records:validate`.
2. Run `npm run records:build`. If the totals changed, the build stops
   without writing and reports the built counts.
3. Review the reported delta and confirm it matches the intended addition
   exactly (remember: repair bundles add no entity).
4. Update `reviewed_counts` in `config/maintainer-recovery-contract.json`
   to the reported built counts.
5. Re-run `npm run records:build`; it now writes the updated data files.
6. Run `npm run records:build-test` and `npm run recovery:validate` to
   confirm the build, the contract, and the reviewed data agree.

Never force a match by adjusting the contract to an unreviewed delta, and
never delete records to make the totals fit: a mismatch means the addition
and the contract disagree, and the correct response is to reconcile the
two before anything is written.

## Current migration stance

This PR does not migrate all existing records.

Current rule:

- Existing `data/*.json` remains the public generated data.
- New additions may be authored as record bundles.
- After validation, `records:build` can generate updated `data/*.json`.
- Existing legacy records can be migrated gradually later.

## Why this exists

The old append workflow requires editing three large JSON files for each exchange. That is workable at small scale, but it becomes risky when HEI grows to hundreds or thousands of records.

The bundle workflow makes each new record reviewable as a single file while preserving the current public data format.
