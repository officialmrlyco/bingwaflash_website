// Protect the public app-update manifest from drifting away from the verified v48 APK metadata.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('version.json identifies the verified v48 installer and integrity metadata', async () => {
  const version = JSON.parse(await readFile(new URL('../version.json', import.meta.url), 'utf8'));

  assert.equal(version.versionCode, 48);
  assert.equal(version.versionName, '1.4.8');
  assert.equal(version.apkUrl, 'https://github.com/officialmrlyco/BingwaFlashApp/releases/download/v48/BingwaFlash_v1.4.8.apk?build=8c3f8c04c1c988d7');
  assert.equal(version.apkSha256, '8c3f8c04c1c988d72170b3e2da2be0af1e189c124a9a35aa599a0d23b984eebe');
  assert.equal(version.apkSizeBytes, 11647279);
});
