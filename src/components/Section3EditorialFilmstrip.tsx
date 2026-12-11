import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { MEDIA, withBase } from '../utils/media';

export function Section3EditorialFilmstrip() {
  const reelImages = MEDIA.reel.length > 0 ? MEDIA.reel : [withBase('/images/hero-reveal/1.jpg')];
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const offsetRef = useRef(0);

  // Double the list for seamless infinite S-curve ribbon looping
  const stripItems = [...reelImages, ...reelImages];

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      offsetRef.current = (offsetRef.current + dt * 48) % (reelImages.length * 168);

      const totalHeight = reelImages.length * 168;
      cardsRef.current.forEach((el, idx) => {
        if (!el) return;
        let y = (idx * 168 - offsetRef.current) % (totalHeight * 2);
        if (y < -220) y += totalHeight * 2;
        const normalizedY = y / 185;
        const xOffset = Math.sin(normalizedY * 1.15) * 62;
        const rotY = Math.cos(normalizedY * 1.15) * 24;
        const rotZ = Math.cos(normalizedY * 1.15) * 6;
        const depth = Math.sin(normalizedY * 1.15 + Math.PI / 2) * 32;

        el.style.transform = `translate3d(${xOffset.toFixed(1)}px, ${y.toFixed(1)}px, ${depth.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg) rotateZ(${rotZ.toFixed(1)}deg)`;
      });

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [reelImages.length]);

  return (
    <section
      id="section-3"
      className="editorial-paper relative overflow-hidden border-y border-[#C9A45C]/20 bg-[#FAF7F2] px-6 py-24 text-[#1C1C1C] sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-12">
        {/* Left Editorial Typography */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 lg:pr-8"
        >
          <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.32em] text-[#8E6A2C]">
            <span className="h-px w-8 bg-[#C9A45C]" />
            <span>Editorial Dedication · Dec 12</span>
          </div>

          <h2 className="font-playfair mt-6 text-5xl font-semibold leading-[1.06] tracking-tight text-[#1C1C1C] sm:text-6xl md:text-7xl">
            Happy Birthday{' '}
            <span className="bg-gradient-to-r from-[#C88A36] via-[#D8B672] to-[#9E6B21] bg-clip-text italic text-transparent">
              Muteba
            </span>
          </h2>

          <p className="font-cormorant mt-7 text-2xl italic leading-relaxed text-[#4A4036] sm:text-[1.65rem]">
            To the woman whose presence turns ordinary moments into unforgettable cinema.
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#3D3732]/85 sm:text-[1.05rem]">
            May this new year wrap you in soft mornings, golden evenings, effortless laughter, and
            every dream your heart has quietly wished for. You deserve a celebration as radiant,
            timeless, and extraordinary as you are — today on December 12 and every single day
            after.
          </p>

          <div className="mt-9 flex items-center gap-6 border-t border-[#1C1C1C]/10 pt-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#8E6A2C]">Edition</p>
              <p className="font-playfair mt-0.5 text-lg font-medium">Winter Velvet · 12.12</p>
            </div>
            <div className="h-8 w-px bg-[#1C1C1C]/15" />
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#8E6A2C]">Reel Frames</p>
              <p className="font-playfair mt-0.5 text-lg font-medium">{reelImages.length} Memories</p>
            </div>
          </div>
        </motion.div>

        {/* Right: Continuous S-Curved Looping 3D Cinema Filmstrip Ribbon */}
        <div className="relative flex justify-center lg:col-span-6">
          <div className="perspective-1600 relative h-[520px] w-full max-w-[440px] overflow-hidden rounded-[2rem] border border-[#C9A45C]/30 bg-gradient-to-b from-[#EFE8DC] via-[#FAF7F2] to-[#EFE8DC] shadow-[inset_0_0_50px_rgba(201,164,92,0.16),0_24px_60px_rgba(28,28,28,0.08)] sm:h-[600px]">
            {/* Top & Bottom soft cream fade masks */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-20 bg-gradient-to-b from-[#FAF7F2] to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#FAF7F2] to-transparent" />

            {/* Subtle background curved guide track */}
            <svg
              viewBox="0 0 400 600"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
              preserveAspectRatio="none"
            >
              <path
                d="M 200 0 C 310 150, 90 300, 200 450 C 260 540, 170 580, 200 600"
                fill="none"
                stroke="#C9A45C"
                strokeWidth="1.5"
                strokeDasharray="6 8"
              />
            </svg>

            <div className="preserve-3d relative mx-auto h-full w-[220px] sm:w-[250px]">
              {stripItems.map((src, idx) => (
                <div
                  key={`${src}-${idx}`}
                  ref={(el) => {
                    cardsRef.current[idx] = el;
                  }}
                  className="preserve-3d absolute left-0 top-0 w-full will-change-transform"
                >
                  {/* Classic 35mm Film Frame */}
                  <div className="relative rounded-md bg-[#161414] px-5 py-2.5 shadow-[0_18px_35px_rgba(20,16,12,0.28)] ring-1 ring-[#C9A45C]/30">
                    {/* Left & Right vertical sprocket holes */}
                    <div className="pointer-events-none absolute inset-y-2 left-1.5 flex w-2 flex-col justify-between">
                      {Array.from({ length: 6 }).map((_, s) => (
                        <span key={s} className="h-2.5 w-1.5 rounded-[1px] bg-[#FAF7F2]/85" />
                      ))}
                    </div>
                    <div className="pointer-events-none absolute inset-y-2 right-1.5 flex w-2 flex-col justify-between">
                      {Array.from({ length: 6 }).map((_, s) => (
                        <span key={s} className="h-2.5 w-1.5 rounded-[1px] bg-[#FAF7F2]/85" />
                      ))}
                    </div>

                    <div className="aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-[#242020]">
                      <img
                        src={src}
                        alt={`Muteba reel moment ${(idx % reelImages.length) + 1}`}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="mt-1 flex items-center justify-between text-[8px] font-mono tracking-[0.24em] text-[#D8B672]/80">
                      <span>KODAK 400 · MUTEBA</span>
                      <span>{String((idx % reelImages.length) + 1).padStart(2, '0')}A</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
