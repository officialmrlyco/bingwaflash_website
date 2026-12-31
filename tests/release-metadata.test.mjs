// Protect the public app-update manifest from drifting away from the verified v49 APK metadata.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('version.json identifies the verified v49 installer and integrity metadata', async () => {
  const version = JSON.parse(await readFile(new URL('../version.json', import.meta.url), 'utf8'));

  assert.equal(version.versionCode, 49);
  assert.equal(version.versionName, '1.4.9');
  assert.equal(version.apkUrl, 'https://github.com/officialmrlyco/BingwaFlashApp/releases/download/v49/BingwaFlash_v1.4.9.apk?build=48aedd27b9278721');
  assert.equal(version.apkSha256, '48aedd27b927872176f3c0b8263af7d5bb8c08d8efc4bd21242be3decfd4add5');
  assert.equal(version.apkSizeBytes, 11785262);
});
