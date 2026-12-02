// Protect the public app-update manifest from drifting away from the verified v45 APK metadata.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('version.json identifies the verified v45 installer and integrity metadata', async () => {
  const version = JSON.parse(await readFile(new URL('../version.json', import.meta.url), 'utf8'));

  assert.equal(version.versionCode, 45);
  assert.equal(version.versionName, '1.4.5');
  assert.equal(version.apkUrl, 'https://github.com/officialmrlyco/BingwaFlashApp/releases/download/v45/BingwaFlash_v1.4.5.apk?build=51ac00ef74202509');
  assert.equal(version.apkSha256, '51ac00ef742025096f5d1d6169ca01d1d7aaf6ebad71a3e3caea981914c966d8');
  assert.equal(version.apkSizeBytes, 18381878);
});
