// Protect the public app-update manifest from drifting away from the verified v45 APK metadata.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('version.json identifies the verified v45 installer and integrity metadata', async () => {
  const version = JSON.parse(await readFile(new URL('../version.json', import.meta.url), 'utf8'));

  assert.equal(version.versionCode, 45);
  assert.equal(version.versionName, '1.4.5');
  assert.equal(version.apkUrl, 'https://github.com/officialmrlyco/BingwaFlashApp/releases/download/v45/BingwaFlash_v1.4.5.apk?build=f5a0ce35d42cc2e3');
  assert.equal(version.apkSha256, 'f5a0ce35d42cc2e38e68603f64423bf80a0096bf7db566faaf5366f3c9f76978');
  assert.equal(version.apkSizeBytes, 18381878);
});
