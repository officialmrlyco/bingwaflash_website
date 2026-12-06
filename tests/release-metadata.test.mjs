// Protect the public app-update manifest from drifting away from the verified v46 APK metadata.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('version.json identifies the verified v46 installer and integrity metadata', async () => {
  const version = JSON.parse(await readFile(new URL('../version.json', import.meta.url), 'utf8'));

  assert.equal(version.versionCode, 46);
  assert.equal(version.versionName, '1.4.6');
  assert.equal(version.apkUrl, 'https://github.com/officialmrlyco/BingwaFlashApp/releases/download/v46/BingwaFlash_v1.4.6.apk?build=493a67b95b849ca4');
  assert.equal(version.apkSha256, '493a67b95b849ca424f7773234391902eaf5f1f0dab3addfd42d6ed7feb57417');
  assert.equal(version.apkSizeBytes, 18480246);
});
