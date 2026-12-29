import { publicationDigest } from '../data/publication';
import { getReleases } from '../data/releases';
import { getThemes } from '../data/themes';

// 同一批数据被重新发布时，构建时间是确认部署已经切换的依据。
export async function GET() {
  const [themes, releases] = await Promise.all([getThemes(), getReleases()]);
  return Response.json({
    build: new Date().toISOString(),
    digest: publicationDigest(themes, releases),
  });
}
