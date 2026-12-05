import test from 'node:test';
import assert from 'node:assert/strict';
import { getBasePath, githubPagesBase } from '../scripts/base-path.mjs';

test('Deployment paths support domain root and repository subpaths', () => {
  assert.equal(getBasePath(), '/');
  assert.equal(getBasePath('/'), '/');
  assert.equal(getBasePath('revision-aot5121'), '/revision-aot5121/');
  assert.equal(getBasePath('/revisions/uqam/'), '/revisions/uqam/');
  for (const invalid of ['https://example.com/', '/../', '/x/../y/', '/x?q=1', '/x#frag', '/bad name/']) {
    assert.throws(() => getBasePath(invalid));
  }
});

test('GitHub Pages handles a project repository and an owner site', () => {
  assert.equal(githubPagesBase('ugo/revision-aot5121'), '/revision-aot5121/');
  assert.equal(githubPagesBase('ugo/ugo.github.io'), '/');
  assert.equal(githubPagesBase('Ugo/ugo.github.io'), '/');
  assert.throws(() => githubPagesBase(''));
  assert.throws(() => githubPagesBase('owner/repo/extra'));
});
