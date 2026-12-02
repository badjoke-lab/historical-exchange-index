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

  // Safety gate: a contract mismatch must fail the build before any write.
  writeJson(path.join(fixtureRoot, 'config', 'maintainer-recovery-contract.json'), {
    reviewed_counts: { entities: 99, events: 2, evidence: 1 },
  });
  const third = runBuild(fixtureRoot);
  check('build fails when built counts diverge from reviewed_counts', third.status !== 0);
  for (const [filePath, content] of snapshot) {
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
