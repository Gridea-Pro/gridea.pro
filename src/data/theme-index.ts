export interface Theme {
  dir: string;
  name: string;
  engine: string;
  description: string;
  preview: string;
  url: string;
  builtIn: boolean;
}

const repo = 'Gridea-Pro/gridea-pro-themes';
const endpoint = `https://api.github.com/repos/${repo}/contents/themes.json?ref=main`;

export function parseIndex(input: unknown): Theme[] {
  if (!Array.isArray(input) || !input.length) throw new Error('主题索引为空');
  const seen = new Set<string>();
  return input.map((item, i) => {
    if (!item || typeof item !== 'object') throw new Error(`第 ${i + 1} 条主题无效`);
    const { dir, name, engine, description, preview, url, builtIn } = item;
    const prefix = `https://cdn.jsdelivr.net/gh/${repo}@main/themes/`;
    if (typeof dir !== 'string' || !/^[a-zA-Z0-9-]+$/.test(dir) || seen.has(dir)
      || typeof name !== 'string' || !name.trim() || typeof description !== 'string'
      || !['Jinja2', 'Go', 'EJS'].includes(engine) || typeof builtIn !== 'boolean'
      || url !== `https://github.com/${repo}/tree/main/themes/${dir}`
      || !['jpg', 'jpeg', 'webp', 'png'].some(ext => preview === `${prefix}${dir}/assets/media/preview.${ext}`)) {
      throw new Error(`第 ${i + 1} 条主题无效或目录重复`);
    }
    seen.add(dir);
    return { dir, name, engine: engine === 'Go' ? 'Go Templates' : engine, description, preview, url, builtIn };
  });
}

export async function fetchIndex(token?: string) {
  const response = await fetch(endpoint, {
    headers: {
      Accept: 'application/vnd.github.raw+json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data: unknown = await response.json();
  const themes = parseIndex(data);
  return { data, themes };
}
