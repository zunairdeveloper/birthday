import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif']);
const AUDIO_EXTENSIONS = new Set(['.mp3', '.wav', '.ogg', '.m4a', '.aac']);

function listSortedFiles(dirPath: string, urlPrefix: string, allowedExts: Set<string>): string[] {
  if (!fs.existsSync(dirPath)) return [];
  return fs
    .readdirSync(dirPath, { withFileTypes: true })
    .filter((entry) => entry.isFile() && allowedExts.has(path.extname(entry.name).toLowerCase()))
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map((name) => `${urlPrefix}/${encodeURIComponent(name)}`);
}

function mediaManifestPlugin(): Plugin {
  const virtualId = 'virtual:media-manifest';
  const resolvedId = '\0' + virtualId;

  const buildManifest = (root: string) => {
    const publicDir = path.join(root, 'public');
    return {
      heroReveal: listSortedFiles(path.join(publicDir, 'images/hero-reveal'), '/images/hero-reveal', IMAGE_EXTENSIONS),
      reel: listSortedFiles(path.join(publicDir, 'images/reel'), '/images/reel', IMAGE_EXTENSIONS),
      polaroids: listSortedFiles(path.join(publicDir, 'images/polaroids'), '/images/polaroids', IMAGE_EXTENSIONS),
      magazine: listSortedFiles(path.join(publicDir, 'images/magazine'), '/images/magazine', IMAGE_EXTENSIONS),
      idCard: listSortedFiles(path.join(publicDir, 'images/id-card'), '/images/id-card', IMAGE_EXTENSIONS),
      audioTracks: listSortedFiles(path.join(publicDir, 'audio'), '/audio', AUDIO_EXTENSIONS),
    };
  };

  let projectRoot = process.cwd();

  return {
    name: 'muteba-media-manifest',
    configResolved(config) {
      projectRoot = config.root;
    },
    resolveId(id) {
      if (id === virtualId) return resolvedId;
      return null;
    },
    load(id) {
      if (id === resolvedId) {
        const manifest = buildManifest(projectRoot);
        return `export default ${JSON.stringify(manifest)};`;
      }
      return null;
    },
    configureServer(server) {
      const watchDirs = [
        path.join(projectRoot, 'public/images'),
        path.join(projectRoot, 'public/audio'),
      ];
      watchDirs.forEach((dir) => {
        if (fs.existsSync(dir)) {
          server.watcher.add(dir);
        }
      });
      const reloadIfMedia = (file: string) => {
        const normalized = file.replace(/\\/g, '/');
        if (normalized.includes('/public/images/') || normalized.includes('/public/audio/')) {
          const mod = server.moduleGraph.getModuleById(resolvedId);
          if (mod) {
            server.moduleGraph.invalidateModule(mod);
          }
          server.ws.send({ type: 'full-reload' });
        }
      };
      server.watcher.on('add', reloadIfMedia);
      server.watcher.on('unlink', reloadIfMedia);
    },
  };
}

export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react(), tailwindcss(), mediaManifestPlugin()],
});
