import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '..', '..', '..');

function read(relativePath) {
  return fs.readFileSync(path.join(repoRoot, relativePath), 'utf8');
}

const manifest = JSON.parse(read('integrations/kalainne/manifest.json'));

test('manifest lists three showcase maps with existing files', () => {
  assert.equal(manifest.quality_profile, 'showcase');
  assert.equal(manifest.maps.length, 3);
  for (const map of manifest.maps) {
    assert.equal(fs.existsSync(path.join(repoRoot, map.source)), true, map.source);
    assert.equal(fs.existsSync(path.join(repoRoot, map.artifact)), true, map.artifact);
  }
});

test('routing workflow keeps the Kalainne proof gates', () => {
  const workflow = JSON.parse(read('integrations/kalainne/sources/roteamento.workflow.json'));
  assert.equal(workflow.schema_version, 2);
  assert.deepEqual(workflow.semanticChecks.allowedRoots, ['pedido']);
  assert.deepEqual(workflow.semanticChecks.allowedTerminals, ['registro', 'rascunho']);
  const edges = workflow.semanticChecks.requiredEdges.map((edge) => `${edge.from}->${edge.to}`);
  assert.deepEqual(edges, ['leitura->mapa', 'mapa->entrega', 'entrega->guardian']);
});

test('architecture keeps Hermes out of the operational path', () => {
  const architecture = JSON.parse(read('integrations/kalainne/sources/ecossistema.architecture.json'));
  assert.equal(architecture.components.some((component) => component.id === 'hermes'), false);
  assert.equal(architecture.connections.some((connection) => connection.from === 'hermes' || connection.to === 'hermes'), false);
  const specNote = architecture.cards.some((card) => card.items.some((item) => /Hermes/.test(item) && /modo spec/.test(item)));
  assert.equal(specNote, true);
});

test('30/11 maps record applied personas and open Kairo decisions', () => {
  const architecture = JSON.parse(read('integrations/kalainne/sources/ecossistema.architecture.json'));
  const workflow = JSON.parse(read('integrations/kalainne/sources/roteamento.workflow.json'));
  const readme = read('integrations/kalainne/README.md');
  const central = architecture.components.find((component) => component.id === 'central');
  const equipe = architecture.meta.views.find((view) => view.id === 'equipe');
  assert.equal(central.label, 'Kalainne Central');
  assert.match(central.tag, /v3\.1/);
  assert.doesNotMatch(central.tag, /não aplicado/);
  assert.match(equipe.note, /v3\.1/);
  assert.match(equipe.note, /não foram arquivados/);
  const authored = `${JSON.stringify(architecture)}\n${JSON.stringify(workflow)}\n${readme}`;
  assert.doesNotMatch(authored, /ainda não foram aplicados|ainda Grok Bot Primary|renomeação real no app ainda não/);
  for (const name of ['Kalainne Central', 'Guardiã da Marca', 'Operações', 'Studio Visual', 'Marketing', 'Vendas B2B', 'Atendimento', 'Engenharia']) {
    assert.match(readme, new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  }
  const mapText = JSON.stringify(architecture);
  for (const fact of ['PR #29', 'congelado como legado', 'kalainne-salao-inteligente-app', 'Instagram e WhatsApp', 'Git tem precedência para marca e produto', 'o hub é o painel de estado e do PMO']) {
    assert.match(mapText, new RegExp(fact.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    assert.match(readme, new RegExp(fact.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  }
});

test('delivered HTML contains the authored titles', () => {
  const expected = [
    ['integrations/kalainne/artifacts/ecossistema.architecture.html', 'Ecossistema Kalainne 30/11/2026'],
    ['integrations/kalainne/artifacts/roteamento.workflow.html', 'Roteamento Kalainne 30/11/2026'],
    ['integrations/kalainne/artifacts/conhecimento.dataflow.html', 'Conhecimento Kalainne 30/11/2026'],
  ];
  for (const [relativePath, title] of expected) {
    assert.match(read(relativePath), new RegExp(`<h1>${title}</h1>`));
  }
});

test('committed HTML matches a fresh showcase deliver', () => {
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'kalainne-deliver-'));
  for (const map of manifest.maps) {
    const delivered = path.join(outDir, `${map.id}.html`);
    const result = spawnSync(process.execPath, [
      'archify/bin/archify.mjs',
      'deliver',
      map.type,
      map.source,
      delivered,
      '--quality',
      'showcase',
      '--json',
    ], { cwd: repoRoot, encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr || result.stdout);
    const fresh = fs.readFileSync(delivered);
    const committed = fs.readFileSync(path.join(repoRoot, map.artifact));
    assert.equal(fresh.equals(committed), true, map.artifact);
  }
});

test('showcase validation accepts every Kalainne map', () => {
  for (const map of manifest.maps) {
    const result = spawnSync(process.execPath, [
      'archify/bin/archify.mjs',
      'validate',
      map.type,
      map.source,
      '--quality',
      'showcase',
      '--json',
    ], { cwd: repoRoot, encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr || result.stdout);
    const receipt = JSON.parse(result.stdout);
    assert.equal(receipt.ok, true);
    assert.equal(receipt.checks.length, 9);
    assert.equal(receipt.composition.summary.errors, 0);
    assert.equal(receipt.composition.summary.warnings, 0);
  }
});
