import fs from 'node:fs';
import path from 'node:path';
import { applyReviewedEntityCorrections } from './lib/entity-corrections.mjs';
import { buildBundleEntityIdMap } from './lib/reviewed-bundle-aggregation.mjs';

const ROOT = process.cwd();
const RECORD_DIR = path.join(ROOT, 'records', 'exchanges');
const DATA_DIR = path.join(ROOT, 'data');
const CONTRACT_PATH = path.join(ROOT, 'config', 'maintainer-recovery-contract.json');

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function writeJson(filePath, value) {
  fs.writeFileSync(filePath, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
}

function listRecordFiles() {
  if (!fs.existsSync(RECORD_DIR)) return [];
  return fs
    .readdirSync(RECORD_DIR)
    .filter((name) => name.endsWith('.json'))
    .sort()
    .map((name) => path.join(RECORD_DIR, name));
}

function idNumber(id) {
  const match = String(id).match(/_(\d+)$/);
  return match ? Number(match[1]) : Number.MAX_SAFE_INTEGER;
}

function stableStringify(value) {
  if (Array.isArray(value)) {
    return `[${value.map((item) => stableStringify(item)).join(',')}]`;
  }

  if (value && typeof value === 'object') {
    return `{${Object.keys(value)
      .sort()
      .map((key) => `${JSON.stringify(key)}:${stableStringify(value[key])}`)
      .join(',')}}`;
  }

  return JSON.stringify(value);
}

function addOrVerify(map, item, filePath, label) {
  const existing = map.get(item.id);
  if (!existing) {
    map.set(item.id, item);
    return 'added';
  }

  if (stableStringify(existing) !== stableStringify(item)) {
    throw new Error(`${filePath}: ${label} id already exists with different content: ${item.id}`);
  }

  return 'unchanged';
}

const entityPath = path.join(DATA_DIR, 'entities.json');
const eventPath = path.join(DATA_DIR, 'events.json');
const evidencePath = path.join(DATA_DIR, 'evidence.json');

const entities = readJson(entityPath);
const events = readJson(eventPath);
const evidence = readJson(evidencePath);
const recordEntries = listRecordFiles().map((filePath) => ({
  fileName: path.basename(filePath),
  filePath,
  bundle: readJson(filePath),
}));
const correctedEntities = applyReviewedEntityCorrections(entities, recordEntries);
const correctedEntityById = new Map(correctedEntities.map((entity) => [entity.id, entity]));

// Apply the same reviewed identity resolution used by the aggregation layer
// (buildBundleEntityIdMap): a bundle whose entity resolves to an existing
// canonical entity is a repair bundle for that entity, not a new entity.
const entityIdMap = buildBundleEntityIdMap(entities, recordEntries);
const foldedBundles = [];
for (const { fileName, bundle } of recordEntries) {
  if (bundle.entity_correction || !bundle.entity) continue;
  const resolvedId = entityIdMap.get(bundle.entity.id);
  if (resolvedId && resolvedId !== bundle.entity.id) {
    foldedBundles.push({ fileName, sourceId: bundle.entity.id, resolvedId });
  }
}
const foldedSourceIds = new Set(foldedBundles.map((folded) => folded.sourceId));

function normalizeExchangeId(record) {
  const resolvedId = entityIdMap.get(record.exchange_id) ?? record.exchange_id;
  return resolvedId === record.exchange_id ? record : { ...record, exchange_id: resolvedId };
}

const entityById = new Map(entities.map((entity) => [entity.id, entity]));
const eventById = new Map(events.map((event) => [event.id, event]));
const evidenceById = new Map(evidence.map((source) => [source.id, source]));

let bundleCount = 0;
let addedEntities = 0;
let addedEvents = 0;
let addedEvidence = 0;
let correctionBundles = 0;
let unchangedEntries = 0;

for (const { filePath, bundle } of recordEntries) {
  bundleCount += 1;

  if (!bundle.entity || !Array.isArray(bundle.events) || !Array.isArray(bundle.evidence)) {
    throw new Error(`${filePath}: expected { entity, events, evidence }`);
  }

  if (bundle.entity_correction) {
    const corrected = correctedEntityById.get(bundle.entity.id);
    if (!corrected || stableStringify(corrected) !== stableStringify(bundle.entity)) {
      throw new Error(`${filePath}: correction bundle entity does not match guarded correction result`);
    }
    correctionBundles += 1;
  } else if (foldedSourceIds.has(bundle.entity.id)) {
    // Repair bundle for an existing canonical entity: do not materialize a
    // duplicate entity. Its events/evidence are folded in below with their
    // exchange_id normalized to the resolved canonical id.
  } else if (addOrVerify(entityById, bundle.entity, filePath, 'entity') === 'added') {
    addedEntities += 1;
  } else {
    unchangedEntries += 1;
  }

  for (const event of bundle.events) {
    if (addOrVerify(eventById, normalizeExchangeId(event), filePath, 'event') === 'added') {
      addedEvents += 1;
    } else {
      unchangedEntries += 1;
    }
  }

  for (const source of bundle.evidence) {
    if (addOrVerify(evidenceById, normalizeExchangeId(source), filePath, 'evidence') === 'added') {
      addedEvidence += 1;
    } else {
      unchangedEntries += 1;
    }
  }
}

const nextEntities = [...entityById.values()].sort((a, b) => idNumber(a.id) - idNumber(b.id));
const nextEvents = [...eventById.values()].sort((a, b) => idNumber(a.id) - idNumber(b.id));
const nextEvidence = [...evidenceById.values()].sort((a, b) => idNumber(a.id) - idNumber(b.id));

// Safety gate: verify the materialized counts against the maintainer
// recovery contract before writing anything, so a build that diverges from
// the reviewed counts never leaves the data files in a broken state.
const contract = readJson(CONTRACT_PATH);
const reviewedCounts = contract.reviewed_counts;
if (!reviewedCounts) {
  throw new Error(`${CONTRACT_PATH}: reviewed_counts is missing; refusing to write data files`);
}
const actualCounts = {
  entities: nextEntities.length,
  events: nextEvents.length,
  evidence: nextEvidence.length,
};
const countMismatches = Object.entries(reviewedCounts)
  .filter(([key, expected]) => actualCounts[key] !== expected)
  .map(([key, expected]) => `${key}: contract ${expected}, built ${actualCounts[key]}`);
if (countMismatches.length > 0) {
  const foldedNote = foldedBundles.length > 0
    ? ` identity-resolved bundle(s): ${foldedBundles.map((folded) => `${folded.fileName} (${folded.sourceId} -> ${folded.resolvedId})`).join(', ')}.`
    : '';
  throw new Error(
    `built counts do not match reviewed_counts in config/maintainer-recovery-contract.json (${countMismatches.join('; ')}).`
    + `${foldedNote} No data files were written.`,
  );
}

writeJson(entityPath, nextEntities);
writeJson(eventPath, nextEvents);
writeJson(evidencePath, nextEvidence);

console.log(`built data from ${bundleCount} record bundle(s)`);
console.log(`entities: ${entities.length} -> ${nextEntities.length} (+${addedEntities}; ${correctionBundles} correction bundle(s) retained)`);
console.log(`events: ${events.length} -> ${nextEvents.length} (+${addedEvents})`);
console.log(`evidence: ${evidence.length} -> ${nextEvidence.length} (+${addedEvidence})`);
for (const folded of foldedBundles) {
  console.log(`identity-resolved bundle folded into canonical entity: ${folded.fileName} (${folded.sourceId} -> ${folded.resolvedId})`);
}
console.log(`unchanged existing bundle entries: ${unchangedEntries}`);
