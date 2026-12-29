import { publicationDigest } from '../data/publication';
import { getReleases } from '../data/releases';
import { getThemes } from '../data/themes';

export async function GET() {
  const [themes, releases] = await Promise.all([getThemes(), getReleases()]);
  return Response.json({
    build: new Date().toISOString(),
    digest: publicationDigest(themes, releases),
  });
}
