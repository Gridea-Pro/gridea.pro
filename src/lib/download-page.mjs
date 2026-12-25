import { detectPlatform, recommendDownload } from './download-recommendation.mjs';

const card = document.querySelector('#download-recommendation');
const choices = card?.querySelector('[data-recommend-links]');
const title = card?.querySelector('[data-recommend-title]');
const note = card?.querySelector('[data-recommend-note]');
const links = new Map(Array.from(document.querySelectorAll('a[data-download-key]'), link => [link.dataset.downloadKey, link]));
const platformNames = { macos: 'macOS', windows: 'Windows', linux: 'Linux' };

async function showRecommendation() {
  if (!card || !choices || !title || !note) return;
  const { userAgent, platform, maxTouchPoints, userAgentData } = navigator;
  let hints;
  if (userAgentData) {
    hints = { platform: userAgentData.platform, mobile: userAgentData.mobile };
    try {
      // Hints can be withheld; the ordinary static download list works regardless.
      if (typeof userAgentData.getHighEntropyValues === 'function') {
        const high = await userAgentData.getHighEntropyValues(['architecture', 'bitness', 'wow64']);
        hints = { ...hints, ...high };
      }
    } catch { /* optional browser hints */ }
  }
  const device = detectPlatform({ userAgent, platform, maxTouchPoints, hints });
  if (!device.os) return;
  const result = recommendDownload(device, new Set(links.keys()));
  if (result.key) {
    title.textContent = '推荐下载';
    const asset = links.get(result.key);
    const download = document.createElement('a');
    download.className = 'recommended-download';
    download.href = asset.href;
    download.rel = 'noopener';
    download.textContent = asset.getAttribute('aria-label');
    const size = asset.closest('.file-row')?.querySelector('.file-size')?.textContent;
    if (size) download.append(' · ' + size);
    choices.replaceChildren(download);
    note.textContent = device.os === 'linux'
      ? '根据浏览器判断为 Linux x86_64。AppImage 需 WebKit2GTK 4.1；也可在下方选择发行版安装包。'
      : '根据浏览器提供的系统与架构推荐。如为其他设备下载，请选择下方对应版本。';
  } else if (result.choices.length) {
    title.textContent = `检测到 ${platformNames[device.os]}`;
    note.textContent = device.arch
      ? '请根据 Linux 发行版选择对应安装包。'
      : '浏览器未提供足够的架构信息，请确认处理器后选择。';
    choices.replaceChildren(...result.choices.map(key => {
      const asset = links.get(key);
      const download = document.createElement('a');
      download.href = asset.href;
      download.rel = 'noopener';
      download.textContent = asset.getAttribute('aria-label');
      return download;
    }));
  } else {
    title.textContent = `检测到 ${platformNames[device.os]}`;
    note.textContent = '本版本没有找到与浏览器所报告架构匹配的安装包，请核实系统要求及下方发行资产。';
  }
  card.hidden = false;
}
void showRecommendation();
