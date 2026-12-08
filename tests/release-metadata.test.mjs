// Protect the public app-update manifest from drifting away from the verified v47 APK metadata.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('version.json identifies the verified v47 installer and integrity metadata', async () => {
  const version = JSON.parse(await readFile(new URL('../version.json', import.meta.url), 'utf8'));

  assert.equal(version.versionCode, 47);
  assert.equal(version.versionName, '1.4.7');
  assert.equal(version.apkUrl, 'https://github.com/officialmrlyco/BingwaFlashApp/releases/download/v47/BingwaFlash_v1.4.7.apk?build=a211ede01980ed69');
  assert.equal(version.apkSha256, 'a211ede01980ed69586078b254e4b27098ffef4f17ac611f1bddfc23b76e75e6');
  assert.equal(version.apkSizeBytes, 11188157);
});
