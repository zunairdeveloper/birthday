/// <reference types="vite/client" />

declare module 'virtual:media-manifest' {
  export interface MediaManifest {
    heroReveal: string[];
    reel: string[];
    polaroids: string[];
    magazine: string[];
    idCard: string[];
    audioTracks: string[];
  }
  const manifest: MediaManifest;
  export default manifest;
}
