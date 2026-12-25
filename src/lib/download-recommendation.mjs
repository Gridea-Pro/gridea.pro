/** Best-effort local browser detection; never assume that OS implies CPU architecture. */
export function detectPlatform({ userAgent = '', platform = '', maxTouchPoints = 0, hints } = {}) {
  const ua = userAgent.toLowerCase();
  const legacy = platform.toLowerCase();
  const reported = hints?.platform?.toLowerCase() ?? '';
  const mobile = hints?.mobile || /android|iphone|ipad|ipod|mobile|cros|visionos/.test(ua)
    || /android|ios|ipados|chrome os|chromium os/.test(reported)
    || (/mac/.test(ua + legacy + reported) && maxTouchPoints > 1);
  if (mobile) return { os: null, arch: null, mobile: true };

  const signal = reported || ua || legacy;
  const os = /macintosh|macos|mac os/.test(signal) || /^mac/.test(signal) ? 'macos'
    : /windows|^win/.test(signal) ? 'windows'
    : /linux/.test(signal) ? 'linux' : null;
  if (!os) return { os, arch: null, mobile: false };
  // Android desktop mode can report Linux/x86_64 in both UA and Client Hints.
  if (os === 'linux' && maxTouchPoints > 1) return { os: null, arch: null, mobile: true };

  let arch = null;
  const architecture = hints?.architecture?.toLowerCase();
  const bitness = hints?.bitness;
  if (architecture && bitness) {
    if (bitness === '64' && architecture === 'arm') arch = 'arm64';
    else if ((bitness === '64' || (os === 'windows' && hints.wow64 === true)) && architecture === 'x86') arch = 'x64';
    else arch = 'unsupported';
  } else if (!hints) {
    // Apple's legacy "Intel Mac" is shared by both CPU families.
    // Legacy x64 tokens are deliberately generic in Chromium and Firefox;
    // they cannot reliably distinguish the native CPU from emulation.
    if (/\b(?:arm64|aarch64)\b/.test(ua + ' ' + legacy)) arch = 'arm64';
    else if (/\b(?:i[3-6]86|armv[5-8]l)\b/.test(ua + ' ' + legacy)) arch = 'unsupported';
  }
  return { os, arch, mobile: false };
}

/** Select an existing asset, or leave the relevant platform choices available. */
export function recommendDownload(device, availableKeys) {
  const { os, arch } = device;
  if (!os) return { key: null, choices: [] };
  const keys = os === 'macos'
    ? (arch === 'arm64' ? ['mac-arm64'] : arch === 'x64' ? ['mac-amd64'] : ['mac-arm64', 'mac-amd64'])
    : os === 'windows'
      ? (arch === 'arm64' ? ['win-arm64-setup', 'win-arm64-portable'] : arch === 'x64' ? ['win-x64-setup', 'win-x64-portable'] : ['win-x64-setup', 'win-arm64-setup', 'win-x64-portable', 'win-arm64-portable'])
      : arch === 'arm64' ? [] : ['linux-appimage', 'linux-deb', 'linux-rpm'];
  const choices = arch === 'unsupported' ? [] : keys.filter(key => availableKeys.has(key));
  const key = arch && arch !== 'unsupported'
    ? (os === 'linux' ? (choices.includes('linux-appimage') ? 'linux-appimage' : null) : choices[0] ?? null)
    : null;
  return { key, choices };
}
