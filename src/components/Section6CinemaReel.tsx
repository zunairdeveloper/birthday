import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Film } from 'lucide-react';
import { MEDIA, getImageAt, withBase } from '../utils/media';

function FilmFrameCard({ src, index }: { src: string; index: number }) {
  return (
    <div className="relative w-[220px] shrink-0 rounded-md bg-[#121010] px-2.5 py-3 shadow-[0_14px_30px_rgba(0,0,0,0.45)] ring-1 ring-[#C9A45C]/25 sm:w-[270px]">
      {/* Top & Bottom Horizontal Sprockets */}
      <div className="film-sprockets mb-2 h-2 w-full opacity-75" />
      <div className="aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#221D1D]">
        <img
          src={src}
          alt={`Cinema reel ${index + 1}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>
      <div className="film-sprockets mt-2 h-2 w-full opacity-75" />
      <div className="mt-1.5 flex items-center justify-between font-mono text-[9px] tracking-[0.22em] text-[#C9A45C]/80">
        <span>MUTEBA · REEL</span>
        <span>#{String(index + 1).padStart(2, '0')}</span>
      </div>
    </div>
  );
}

export function Section6CinemaReel() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Hero frame zooms out from full-bleed into framed reel showcase
  const heroScale = useTransform(scrollYProgress, [0.05, 0.36], [1.14, 0.86]);
  const heroRadius = useTransform(scrollYProgress, [0.05, 0.36], [0, 28]);

  // Multi-row parallax horizontal shifts
  const row1X = useTransform(scrollYProgress, [0.15, 0.95], ['4%', '-26%']);
  const row2X = useTransform(scrollYProgress, [0.15, 0.95], ['-24%', '6%']);

  const reelImages = MEDIA.reel.length > 0 ? MEDIA.reel : [withBase('/images/hero-reveal/1.jpg')];
  const midpoint = Math.ceil(reelImages.length / 2);
  const row1 = [...reelImages.slice(0, midpoint), ...reelImages.slice(0, midpoint)];
  const row2 = [...reelImages.slice(midpoint), ...reelImages.slice(midpoint)];
  const heroReelSrc = getImageAt(reelImages, 0, '/images/hero-reveal/1.jpg');

  return (
    <section
      id="section-6"
      ref={containerRef}
      className="relative overflow-hidden bg-[#100D0E] py-24 text-[#FAF7F2] sm:py-32"
    >
      {/* Header */}
      <div className="mx-auto max-w-6xl px-6 text-center">
        <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.34em] text-[#C9A45C]">
          <Film className="h-3.5 w-3.5" />
          <span>Cinema Reel Showcase</span>
        </div>
        <h2 className="font-playfair mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          Frames in <span className="italic text-[#E8D5A7]">Motion</span>
        </h2>
      </div>

      {/* Full-Bleed Hero Frame that smoothly zooms out on scroll */}
      <div className="mt-12 w-full overflow-hidden px-0 sm:px-6">
        <motion.div
          style={{ scale: heroScale, borderRadius: heroRadius }}
          className="relative mx-auto aspect-[16/9] max-h-[540px] w-full max-w-6xl overflow-hidden border border-[#C9A45C]/30 shadow-[0_30px_90px_rgba(0,0,0,0.65)]"
        >
          <img
            src={heroReelSrc}
            alt="Cinema showcase feature frame"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />
          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#E8D5A7]">
                35mm Archive · All {reelImages.length} Frames
              </p>
              <p className="font-playfair mt-1 text-2xl italic sm:text-3xl">
                Starring Muteba — December 12
              </p>
            </div>
            <span className="rounded-full border border-[#E8D5A7]/40 bg-black/50 px-3.5 py-1 font-mono text-[10px] tracking-widest text-[#E8D5A7] backdrop-blur-md">
              24 FPS · WIDE
            </span>
          </div>
        </motion.div>
      </div>

      {/* Multi-Row Horizontal Parallax Filmstrips */}
      <div className="mt-14 space-y-6 overflow-hidden">
        <motion.div style={{ x: row1X }} className="flex gap-5 px-4 will-change-transform">
          {row1.map((src, i) => (
            <FilmFrameCard key={`r1-${i}`} src={src} index={i % midpoint} />
          ))}
        </motion.div>

        <motion.div style={{ x: row2X }} className="flex gap-5 px-4 will-change-transform">
          {row2.map((src, i) => (
            <FilmFrameCard
              key={`r2-${i}`}
              src={src}
              index={midpoint + (i % Math.max(1, reelImages.length - midpoint))}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
