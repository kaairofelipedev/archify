import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '..', '..', '..');
const read = (p) => fs.readFileSync(path.join(repoRoot, p), 'utf8');
const manifest = JSON.parse(read('integrations/claude/manifest.json'));

test('manifest lists every source and each artifact exists', () => {
  assert.equal(manifest.quality_profile, 'showcase');
  const onDisk = fs.readdirSync(path.join(repoRoot, 'integrations/claude/sources')).filter((f) => f.endsWith('.json')).sort();
  const listed = manifest.maps.map((m) => path.basename(m.source)).sort();
  assert.deepEqual(listed, onDisk);
  for (const map of manifest.maps) {
    assert.equal(fs.existsSync(path.join(repoRoot, map.artifact)), true, map.artifact);
    const src = JSON.parse(read(map.source));
    assert.equal(src.diagram_type, map.type, map.source);
    assert.equal(src.meta.quality_profile, 'showcase', map.source);
    assert.equal(src.meta.output, map.artifact, map.source);
    assert.ok(src.meta.views.length >= 2, `${map.source} needs views`);
  }
});

test('maps keep forbidden terms, prices and account data out', () => {
  const forbidden = /notion|nuvemshop|@gmail|desconto|astroquat|R\$\s?\d/i;
  for (const map of manifest.maps) {
    assert.equal(forbidden.test(read(map.source)), false, `${map.source} has a forbidden term`);
  }
});

test('storage map keeps the backup rules', () => {
  const text = read('integrations/claude/sources/armazenamento.dataflow.json');
  for (const needle of ['Backups Unificados', 'Backups - D', 'Nada é apagado', 'nunca dentro de D:\\\\Projects']) {
    assert.equal(text.includes(needle), true, needle);
  }
});

test('boundary and delivery maps keep their gates', () => {
  const boundary = read('integrations/claude/sources/fronteira-ferramentas.architecture.json');
  assert.equal(boundary.includes('Regra 19'), true);
  const delivery = JSON.parse(read('integrations/claude/sources/entrega.workflow.json'));
  const edges = delivery.edges.map((e) => `${e.from}->${e.to}`);
  assert.equal(edges.includes('validar->pr'), true);
  assert.equal(edges.includes('validar->critico'), true);
  const plugin = JSON.parse(read('integrations/claude/sources/plugin-regra24.workflow.json'));
  assert.equal(plugin.edges.some((e) => e.from === 'check' && e.to === 'naoentregue'), true);
});

test('site map leaves the shop open and bans deploy from copies', () => {
  const site = read('integrations/claude/sources/site-oficial.architecture.json');
  assert.equal(site.includes('Instagram e WhatsApp'), true);
  assert.equal(site.includes('nunca origem'), true);
});

test('templates exist, stay in Portuguese and keep the safety rules', () => {
  const dir = path.join(repoRoot, 'integrations/claude/modelos');
  const files = ['README.md', 'handoff-sessao.md', 'pedido-ao-kairo.md', 'pr-rascunho.md', 'registro-de-tarefa.md', 'nota-de-memoria.md', 'padrao-de-caminhos.md'];
  for (const f of files) assert.equal(fs.existsSync(path.join(dir, f)), true, f);
  const forbidden = /notion|nuvemshop|@gmail|desconto|astroquat|R\$\s?\d/i;
  for (const f of files) assert.equal(forbidden.test(fs.readFileSync(path.join(dir, f), 'utf8')), false, `${f} has a forbidden term`);
  const paths = fs.readFileSync(path.join(dir, 'padrao-de-caminhos.md'), 'utf8');
  for (const needle of ['Backups Unificados', 'Backups - D', 'Regra 17', 'Regra 22', 'Regra 19']) assert.equal(paths.includes(needle), true, needle);
});

test('local execution map keeps the stop gate and the plugin proof', () => {
  const local = JSON.parse(read('integrations/claude/sources/execucoes-locais.workflow.json'));
  const edges = local.edges.map((e) => `${e.from}->${e.to}`);
  assert.equal(edges.includes('backup->arquivar'), true);
  assert.equal(edges.includes('backup->parar'), true);
  assert.equal(edges.includes('arquivar->plugin'), true);
});
