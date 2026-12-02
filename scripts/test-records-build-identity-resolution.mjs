import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

// Regression test for BJL-B1: records:build must apply the reviewed identity
// resolution (buildBundleEntityIdMap) so a repair bundle whose entity resolves
// to an existing canonical entity is folded into it instead of being
// materialized as a duplicate entity, and it must refuse to write data files
// when the built counts diverge from the recovery contract reviewed_counts.
// It also covers the legitimate growth path: a genuinely new bundle is
// blocked (without writes) while reviewed_counts still holds the old totals,
// and builds normally once the contract is updated through the documented
// procedure in docs/data-record-workflow.md.
//
// Black-box: runs scripts/build-data-from-records.mjs against a temporary
// fixture tree and inspects the resulting data files.

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const buildScript = path.join(repoRoot, 'scripts', 'build-data-from-records.mjs');

let failures = 0;
function check(label, condition) {
  if (condition) {
    console.log(`ok - ${label}`);
  } else {
    failures += 1;
    console.error(`FAIL - ${label}`);
  }
}

function writeJson(filePath, value) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
}

function runBuild(cwd) {
  return spawnSync(process.execPath, [buildScript], { cwd, encoding: 'utf8' });
}

const fixtureRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'hei-records-build-test-'));

try {
  const canonicalEntity = {
    id: 'hei_ex_000001',
    slug: 'acme-global',
    canonical_name: 'Acme Global',
    official_domain_original: 'acme.example',
    official_url_original: 'https://acme.example',
    aliases: [],
  };
  // Repair bundle: different id and slug, same official domain as canonical.
  const repairBundle = {
    entity: {
      id: 'hei_ex_000002',
      slug: 'acme',
      canonical_name: 'Acme',
      official_domain_original: 'acme.example',
      official_url_original: 'https://acme.example',
      aliases: [],
    },
    events: [{ id: 'hei_ev_000001', exchange_id: 'hei_ex_000002' }],
    evidence: [{ id: 'hei_src_000001', exchange_id: 'hei_ex_000002' }],
  };
  // Genuinely new entity bundle: no identity key shared with canonical data.
  const newBundle = {
    entity: {
      id: 'hei_ex_000003',
      slug: 'newco',
      canonical_name: 'NewCo',
      official_domain_original: 'newco.example',
      official_url_original: 'https://newco.example',
      aliases: [],
    },
    events: [{ id: 'hei_ev_000002', exchange_id: 'hei_ex_000003' }],
    evidence: [],
  };

  writeJson(path.join(fixtureRoot, 'data', 'entities.json'), [canonicalEntity]);
  writeJson(path.join(fixtureRoot, 'data', 'events.json'), []);
  writeJson(path.join(fixtureRoot, 'data', 'evidence.json'), []);
  writeJson(path.join(fixtureRoot, 'records', 'exchanges', 'acme-repair.json'), repairBundle);
  writeJson(path.join(fixtureRoot, 'records', 'exchanges', 'newco.json'), newBundle);
  writeJson(path.join(fixtureRoot, 'config', 'maintainer-recovery-contract.json'), {
    reviewed_counts: { entities: 2, events: 2, evidence: 1 },
  });

  const first = runBuild(fixtureRoot);
  check('build exits 0 when counts match the contract', first.status === 0);
  if (first.status !== 0) console.error(first.stderr || first.stdout);

  const entitiesPath = path.join(fixtureRoot, 'data', 'entities.json');
  const eventsPath = path.join(fixtureRoot, 'data', 'events.json');
  const evidencePath = path.join(fixtureRoot, 'data', 'evidence.json');
  const entities = JSON.parse(fs.readFileSync(entitiesPath, 'utf8'));
  const events = JSON.parse(fs.readFileSync(eventsPath, 'utf8'));
  const evidence = JSON.parse(fs.readFileSync(evidencePath, 'utf8'));

  check(
    'repair bundle entity is folded, not materialized as a duplicate',
    JSON.stringify(entities.map((entity) => entity.id)) === JSON.stringify(['hei_ex_000001', 'hei_ex_000003']),
  );
  check(
    'repair bundle event exchange_id is normalized to the canonical id',
    events.find((event) => event.id === 'hei_ev_000001')?.exchange_id === 'hei_ex_000001',
  );
  check(
    'repair bundle evidence exchange_id is normalized to the canonical id',
    evidence.find((source) => source.id === 'hei_src_000001')?.exchange_id === 'hei_ex_000001',
  );
  check(
    'new entity bundle event keeps its own exchange_id',
    events.find((event) => event.id === 'hei_ev_000002')?.exchange_id === 'hei_ex_000003',
  );

  const snapshot = new Map(
    [entitiesPath, eventsPath, evidencePath].map((filePath) => [filePath, fs.readFileSync(filePath, 'utf8')]),
  );

  const second = runBuild(fixtureRoot);
  check('second build exits 0 (idempotent rerun)', second.status === 0);
  for (const [filePath, content] of snapshot) {
    check(`second build leaves ${path.basename(filePath)} byte-identical`, fs.readFileSync(filePath, 'utf8') === content);
  }

  // Legitimate growth path: a genuinely new bundle (new entity, event and
  // evidence) must be blocked — without touching the data files — while the
  // contract still holds the old totals, and must build normally once
  // reviewed_counts is updated through the documented procedure.
  const growthBundle = {
    entity: {
      id: 'hei_ex_000004',
      slug: 'growthco',
      canonical_name: 'GrowthCo',
      official_domain_original: 'growthco.example',
      official_url_original: 'https://growthco.example',
      aliases: [],
    },
    events: [{ id: 'hei_ev_000003', exchange_id: 'hei_ex_000004' }],
    evidence: [{ id: 'hei_src_000002', exchange_id: 'hei_ex_000004' }],
  };
  writeJson(path.join(fixtureRoot, 'records', 'exchanges', 'growthco.json'), growthBundle);

  const blockedGrowth = runBuild(fixtureRoot);
  check('build fails when a new bundle is added before reviewed_counts is updated', blockedGrowth.status !== 0);
  for (const [filePath, content] of snapshot) {
    check(`blocked growth build leaves ${path.basename(filePath)} untouched`, fs.readFileSync(filePath, 'utf8') === content);
  }

  writeJson(path.join(fixtureRoot, 'config', 'maintainer-recovery-contract.json'), {
    reviewed_counts: { entities: 3, events: 3, evidence: 2 },
  });
  const growth = runBuild(fixtureRoot);
  check('build exits 0 for a legitimate new bundle after reviewed_counts is updated', growth.status === 0);
  if (growth.status !== 0) console.error(growth.stderr || growth.stdout);

  const grownEntities = JSON.parse(fs.readFileSync(entitiesPath, 'utf8'));
  const grownEvents = JSON.parse(fs.readFileSync(eventsPath, 'utf8'));
  const grownEvidence = JSON.parse(fs.readFileSync(evidencePath, 'utf8'));
  check(
    'new entity is materialized alongside the canonical and first new entities',
    JSON.stringify(grownEntities.map((entity) => entity.id)) === JSON.stringify(['hei_ex_000001', 'hei_ex_000003', 'hei_ex_000004']),
  );
  check(
    'new bundle event keeps its own exchange_id',
    grownEvents.find((event) => event.id === 'hei_ev_000003')?.exchange_id === 'hei_ex_000004',
  );
  check(
    'new bundle evidence keeps its own exchange_id',
    grownEvidence.find((source) => source.id === 'hei_src_000002')?.exchange_id === 'hei_ex_000004',
  );

  const grownSnapshot = new Map(
    [entitiesPath, eventsPath, evidencePath].map((filePath) => [filePath, fs.readFileSync(filePath, 'utf8')]),
  );
  const growthRerun = runBuild(fixtureRoot);
  check('post-growth rerun exits 0 (idempotent)', growthRerun.status === 0);
  for (const [filePath, content] of grownSnapshot) {
    check(`post-growth rerun leaves ${path.basename(filePath)} byte-identical`, fs.readFileSync(filePath, 'utf8') === content);
  }

  // Safety gate: a contract mismatch must fail the build before any write.
  writeJson(path.join(fixtureRoot, 'config', 'maintainer-recovery-contract.json'), {
    reviewed_counts: { entities: 99, events: 3, evidence: 2 },
  });
  const third = runBuild(fixtureRoot);
  check('build fails when built counts diverge from reviewed_counts', third.status !== 0);
  for (const [filePath, content] of grownSnapshot) {
    check(`failed build leaves ${path.basename(filePath)} untouched`, fs.readFileSync(filePath, 'utf8') === content);
  }
} finally {
  fs.rmSync(fixtureRoot, { recursive: true, force: true });
}

if (failures > 0) {
  console.error(`records build identity resolution test failed: ${failures} check(s)`);
  process.exit(1);
}
console.log('records build identity resolution test passed');
