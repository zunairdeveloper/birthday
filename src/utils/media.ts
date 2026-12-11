import mediaManifest from 'virtual:media-manifest';

export function withBase(path: string): string {
  if (!path) return '';
  if (/^https?:\/\//.test(path)) return path;
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${path.replace(/^\/+/, '')}`;
}

export const MEDIA = {
  heroReveal: mediaManifest.heroReveal.map(withBase),
  reel: mediaManifest.reel.map(withBase),
  polaroids: mediaManifest.polaroids.map(withBase),
  magazine: mediaManifest.magazine.map(withBase),
  idCard: mediaManifest.idCard.map(withBase),
  audioTracks: mediaManifest.audioTracks.map(withBase),
};

export function getImageAt(list: string[], index: number, fallback = ''): string {
  if (!list || list.length === 0) return withBase(fallback);
  return list[index % list.length];
}
