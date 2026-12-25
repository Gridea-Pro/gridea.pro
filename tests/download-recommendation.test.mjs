import test from 'node:test';
import assert from 'node:assert/strict';
import { detectPlatform, recommendDownload } from '../src/lib/download-recommendation.mjs';

const all = new Set(['mac-arm64','mac-amd64','win-x64-setup','win-x64-portable','win-arm64-setup','win-arm64-portable','linux-appimage','linux-deb','linux-rpm']);
const scenarios = [
  ['Apple Silicon', { hints: { platform: 'macOS', architecture: 'arm', bitness: '64' } }, 'macos', 'mac-arm64'],
  ['Intel Mac', { hints: { platform: 'macOS', architecture: 'x86', bitness: '64' } }, 'macos', 'mac-amd64'],
  ['Mac Safari ambiguous', { userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Version/26.0 Safari/605.1.15', platform: 'MacIntel' }, 'macos', null],
  ['iPad desktop UA', { userAgent: 'Macintosh; Intel Mac OS X', platform: 'MacIntel', maxTouchPoints: 5 }, null, null],
  ['iPhone', { userAgent: 'iPhone; CPU iPhone OS 18 like Mac OS X' }, null, null],
  ['Android', { userAgent: 'Linux; Android 15', hints: { platform: 'Android', mobile: true } }, null, null],
  ['Android desktop mode', {userAgent:'X11; Linux x86_64', maxTouchPoints:5, hints:{platform:'Linux',mobile:false,architecture:'x86',bitness:'64'}}, null, null],
  ['Linux touch ambiguity', {userAgent:'X11; Linux x86_64', maxTouchPoints:2}, null, null],
  ['ChromeOS', { userAgent: 'X11; CrOS x86_64' }, null, null],
  ['Windows x64', { hints: { platform: 'Windows', architecture: 'x86', bitness: '64' } }, 'windows', 'win-x64-setup'],
  ['Windows ARM', { hints: { platform: 'Windows', architecture: 'arm', bitness: '64' } }, 'windows', 'win-arm64-setup'],
  ['Windows WOW64', { hints: { platform: 'Windows', architecture: 'x86', bitness: '32', wow64: true } }, 'windows', 'win-x64-setup'],
  ['Windows Firefox legacy / ARM spoof', { userAgent: 'Windows NT 10.0; Win64; x64; Firefox/143.0' }, 'windows', null],
  ['Windows Chrome hints withheld', { userAgent: 'Windows NT 10.0; Win64; x64 Chrome/143.0', hints: { platform: 'Windows' } }, 'windows', null],
  ['Linux x64', { hints: { platform: 'Linux', architecture: 'x86', bitness: '64' } }, 'linux', 'linux-appimage'],
  ['Linux ARM', { hints: { platform: 'Linux', architecture: 'arm', bitness: '64' } }, 'linux', null],
  ['Linux 32-bit', { hints: { platform: 'Linux', architecture: 'x86', bitness: '32' } }, 'linux', null],
  ['Linux Firefox legacy / ARM spoof', { userAgent: 'X11; Linux x86_64; Firefox/143.0' }, 'linux', null],
  ['Unknown OS', { userAgent: 'Unknown client' }, null, null],
];
for (const [name, signals, os, key] of scenarios) {
  test(name, () => {
    const device = detectPlatform(signals);
    assert.equal(device.os, os);
    assert.equal(recommendDownload(device, all).key, key);
  });
}
test('unknown Mac CPU exposes both correct options', () => {
  assert.deepEqual(recommendDownload({os:'macos',arch:null},all).choices,['mac-arm64','mac-amd64']);
});
test('Linux ARM and unsupported CPUs never select an x86_64 asset',()=>{
  assert.deepEqual(recommendDownload({os:'linux',arch:'arm64'},all).choices,[]);
  assert.deepEqual(recommendDownload({os:'windows',arch:'unsupported'},all).choices,[]);
});
test('missing native installer selects only an existing compatible alternate',()=>{
  assert.deepEqual(recommendDownload({os:'windows',arch:'arm64'},new Set(['win-x64-setup','win-arm64-portable'])),{key:'win-arm64-portable',choices:['win-arm64-portable']});
  assert.deepEqual(recommendDownload({os:'macos',arch:'arm64'},new Set(['mac-amd64'])),{key:null,choices:[]});
});

test('missing AppImage does not guess Linux distribution',()=>{
  assert.deepEqual(recommendDownload({os:'linux',arch:'x64'},new Set(['linux-deb','linux-rpm'])),{key:null,choices:['linux-deb','linux-rpm']});
});
