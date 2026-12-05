import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '..', '..', '..');
const read = (p) => fs.readFileSync(path.join(repoRoot, p), 'utf8');
const manifest = JSON.parse(read('integrations/claude/manifest.json'));

test('manifest points to existing sources and artifacts', () => {
  assert.equal(manifest.quality_profile, 'showcase');
  for (const map of manifest.maps) {
    assert.equal(fs.existsSync(path.join(repoRoot, map.source)), true, map.source);
    assert.equal(fs.existsSync(path.join(repoRoot, map.artifact)), true, map.artifact);
  }
});

test('maps keep the forbidden terms and volatile data out', () => {
  const forbidden = /notion|nuvemshop|@gmail|\.env\b.*token|R\$\s?\d/i;
  for (const map of manifest.maps) {
    const text = read(map.source).replace(/sem \.env, chaves/g, '');
    assert.equal(forbidden.test(text), false, `${map.source} has a forbidden term`);
  }
});

test('backup rules stay in the storage map', () => {
  const text = read('integrations/claude/sources/armazenamento.dataflow.json');
  for (const needle of ['Backups Unificados', 'Backups - D', 'Nada é apagado', 'nunca dentro de D:\\\\Projects']) {
    assert.equal(text.includes(needle), true, needle);
  }
});
