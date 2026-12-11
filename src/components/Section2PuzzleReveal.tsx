import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import { MEDIA, getImageAt } from '../utils/media';

interface Section2PuzzleRevealProps {
  isEntered: boolean;
}

const GRID_COLS = 4;
const GRID_ROWS = 4;

interface PuzzlePiece {
  id: number;
  row: number;
  col: number;
  startX: number;
  startY: number;
  startRotZ: number;
  startRotX: number;
  startRotY: number;
  delay: number;
}

interface BalloonSpec {
  id: number;
  left: string;
  size: number;
  colorFrom: string;
  colorTo: string;
  duration: number;
  delay: number;
  sway: number;
}

const BALLOONS: BalloonSpec[] = [
  { id: 1, left: '6%', size: 54, colorFrom: '#E8D5A7', colorTo: '#B08438', duration: 11, delay: 0.2, sway: 22 },
  { id: 2, left: '14%', size: 42, colorFrom: '#9E1B32', colorTo: '#4A0810', duration: 13, delay: 1.4, sway: -18 },
  { id: 3, left: '23%', size: 48, colorFrom: '#F5E6D3', colorTo: '#D9BEA0', duration: 12, delay: 0.8, sway: 16 },
  { id: 4, left: '76%', size: 50, colorFrom: '#D49A6A', colorTo: '#8C4E27', duration: 11.5, delay: 0.5, sway: -20 },
  { id: 5, left: '84%', size: 58, colorFrom: '#C12945', colorTo: '#5B0A16', duration: 13.5, delay: 1.8, sway: 24 },
  { id: 6, left: '91%', size: 44, colorFrom: '#F3DFC1', colorTo: '#C9A45C', duration: 10.5, delay: 0.9, sway: -14 },
  { id: 7, left: '34%', size: 38, colorFrom: '#E4B7B2', colorTo: '#A55650', duration: 14, delay: 2.3, sway: 18 },
  { id: 8, left: '66%', size: 40, colorFrom: '#E8D5A7', colorTo: '#9F742A', duration: 12.8, delay: 2.0, sway: -16 },
];

export function Section2PuzzleReveal({ isEntered }: Section2PuzzleRevealProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: false, amount: 0.3 });
  const [displayCount, setDisplayCount] = useState(0);
  const [assembled, setAssembled] = useState(false);

  const heroImage = getImageAt(MEDIA.heroReveal, 0, '/images/hero-reveal/1.jpg');

  const pieces = useMemo<PuzzlePiece[]>(() => {
    const items: PuzzlePiece[] = [];
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const id = r * GRID_COLS + c;
        const angle = ((id * 137.5) % 360) * (Math.PI / 180);
        const dist = 120 + (id % 5) * 42;
        items.push({
          id,
          row: r,
          col: c,
          startX: Math.cos(angle) * dist,
          startY: Math.sin(angle) * dist - 30,
          startRotZ: ((id % 2 === 0 ? 1 : -1) * (18 + (id % 4) * 11)),
          startRotX: ((id % 3) - 1) * 42,
          startRotY: ((id % 4) - 1.5) * 38,
          delay: 0.22 + ((r + c) * 0.065),
        });
      }
    }
    return items;
  }, []);

  const shouldReveal = isEntered && inView;

  useEffect(() => {
    if (!shouldReveal) return;
    const obj = { val: 0 };
    const tween = gsap.to(obj, {
      val: 12,
      duration: 1.8,
      ease: 'power3.out',
      onUpdate: () => {
        setDisplayCount(Math.round(obj.val));
      },
    });
    const timer = window.setTimeout(() => setAssembled(true), 120);
    return () => {
      tween.kill();
      window.clearTimeout(timer);
    };
  }, [shouldReveal]);

  return (
    <section
      id="section-2"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#17070B] via-[#260910] to-[#1B0D0F] px-6 py-24 text-[#FAF7F2]"
    >
      {/* Parting Inner Stage Curtains on Section 2 */}
      <motion.div
        initial={false}
        animate={shouldReveal ? { x: '-100%' } : { x: '0%' }}
        transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
        className="velvet-curtain-left pointer-events-none absolute inset-y-0 left-0 z-30 w-1/2 opacity-90"
      />
      <motion.div
        initial={false}
        animate={shouldReveal ? { x: '100%' } : { x: '0%' }}
        transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
        className="velvet-curtain-right pointer-events-none absolute inset-y-0 right-0 z-30 w-1/2 opacity-90"
      />

      {/* Ambient warm spotlight */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(201,164,92,0.22) 0%, rgba(91,10,22,0.12) 45%, transparent 75%)',
        }}
      />

      {/* Floating Celebration Balloons */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {BALLOONS.map((b) => (
          <motion.div
            key={b.id}
            className="absolute -bottom-36"
            style={{ left: b.left }}
            initial={{ y: 40, opacity: 0 }}
            animate={
              shouldReveal
                ? {
                    y: ['0vh', '-125vh'],
                    x: [0, b.sway, -b.sway * 0.6, b.sway * 0.4],
                    opacity: [0, 0.92, 0.92, 0],
                  }
                : { y: 40, opacity: 0 }
            }
            transition={{
              duration: b.duration,
              delay: b.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <div className="flex flex-col items-center">
              <div
                className="relative rounded-[50%_50%_50%_50%/45%_45%_55%_55%] shadow-[inset_-8px_-10px_18px_rgba(0,0,0,0.35),0_10px_24px_rgba(0,0,0,0.25)]"
                style={{
                  width: b.size,
                  height: Math.round(b.size * 1.22),
                  background: `radial-gradient(circle at 32% 28%, ${b.colorFrom}, ${b.colorTo})`,
                }}
              >
                <div className="absolute left-[24%] top-[18%] h-3 w-2 rotate-[-25deg] rounded-full bg-white/55 blur-[0.5px]" />
              </div>
              <svg width="16" height="62" viewBox="0 0 16 62" className="opacity-55">
                <path
                  d="M8 0 Q14 16 7 31 T9 62"
                  fill="none"
                  stroke="#E8D5A7"
                  strokeWidth="1.2"
                />
              </svg>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Content Container */}
      <div className="relative z-20 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left: Rolling Number Counter to 12 */}
        <div className="flex flex-col items-center text-center lg:col-span-5 lg:items-start lg:text-left">
          <span className="text-xs font-medium uppercase tracking-[0.32em] text-[#C9A45C]">
            The Date Written In Gold
          </span>

          <div className="mt-4 flex items-baseline gap-4">
            <span className="font-playfair bg-gradient-to-b from-[#FFF3D6] via-[#D8B672] to-[#9B6B24] bg-clip-text text-[7.5rem] font-bold leading-none tracking-tight text-transparent drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)] sm:text-[10rem]">
              {String(displayCount).padStart(2, '0')}
            </span>
            <div className="flex flex-col text-left">
              <span className="font-playfair text-2xl italic text-[#F4E3BD] sm:text-3xl">
                December
              </span>
              <span className="text-xs uppercase tracking-[0.28em] text-[#FAF7F2]/65">
                Muteba&apos;s Day
              </span>
            </div>
          </div>

          <p className="font-cormorant mt-6 max-w-md text-xl leading-relaxed text-[#FAF7F2]/85 sm:text-2xl">
            Every piece falls into place on the twelfth day of December — a day made warmer, brighter,
            and infinitely more beautiful simply because you exist.
          </p>

          <button
            type="button"
            onClick={() => {
              setAssembled(false);
              window.setTimeout(() => setAssembled(true), 80);
            }}
            className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#C9A45C]/40 bg-white/5 px-5 py-2 text-[11px] uppercase tracking-[0.22em] text-[#E8D5A7] transition hover:border-[#E8D5A7] hover:bg-[#C9A45C]/20"
          >
            Replay Puzzle Reveal
          </button>
        </div>

        {/* Right: 3D Jigsaw Puzzle Photo Reveal (hero-reveal/1.jpg) */}
        <div className="flex justify-center lg:col-span-7">
          <div className="perspective-1600 relative w-full max-w-[440px]">
            {/* Golden editorial frame behind puzzle */}
            <div className="relative aspect-[4/5] w-full rounded-3xl border border-[#C9A45C]/35 bg-[#11080A]/70 p-3 shadow-[0_30px_80px_rgba(0,0,0,0.65)]">
              <div className="preserve-3d relative h-full w-full overflow-visible rounded-2xl">
                {pieces.map((piece) => {
                  const posX = (piece.col / (GRID_COLS - 1)) * 100;
                  const posY = (piece.row / (GRID_ROWS - 1)) * 100;

                  return (
                    <motion.div
                      key={piece.id}
                      initial={{
                        x: piece.startX,
                        y: piece.startY,
                        rotateZ: piece.startRotZ,
                        rotateX: piece.startRotX,
                        rotateY: piece.startRotY,
                        scale: 0.72,
                        opacity: 0,
                      }}
                      animate={
                        assembled
                          ? {
                              x: 0,
                              y: 0,
                              rotateZ: 0,
                              rotateX: 0,
                              rotateY: 0,
                              scale: 1,
                              opacity: 1,
                            }
                          : {
                              x: piece.startX,
                              y: piece.startY,
                              rotateZ: piece.startRotZ,
                              rotateX: piece.startRotX,
                              rotateY: piece.startRotY,
                              scale: 0.72,
                              opacity: 0,
                            }
                      }
                      transition={{
                        duration: 1.15,
                        delay: piece.delay,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      style={{
                        position: 'absolute',
                        width: `${100 / GRID_COLS}%`,
                        height: `${100 / GRID_ROWS}%`,
                        left: `${(piece.col * 100) / GRID_COLS}%`,
                        top: `${(piece.row * 100) / GRID_ROWS}%`,
                        backgroundImage: `url("${heroImage}")`,
                        backgroundSize: `${GRID_COLS * 100}% ${GRID_ROWS * 100}%`,
                        backgroundPosition: `${posX}% ${posY}%`,
                        boxShadow: assembled
                          ? 'inset 0 0 0 0.5px rgba(232,213,167,0.12)'
                          : '0 14px 28px rgba(0,0,0,0.55), inset 0 0 0 1px rgba(232,213,167,0.45)',
                      }}
                      className="rounded-[3px]"
                    >
                      {/* Interlocking jigsaw tab highlights on inner edges */}
                      {piece.col < GRID_COLS - 1 && (
                        <span
                          className="pointer-events-none absolute -right-1.5 top-1/2 z-10 h-3 w-3 -translate-y-1/2 rounded-full border border-[#E8D5A7]/25"
                          style={{
                            backgroundImage: `url("${heroImage}")`,
                            backgroundSize: `${GRID_COLS * 400}% ${GRID_ROWS * 400}%`,
                            backgroundPosition: `${Math.min(100, posX + 8)}% ${posY}%`,
                          }}
                        />
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* Subtle gold plate caption */}
              <div className="mt-3 flex items-center justify-between px-2 text-[11px] uppercase tracking-[0.24em] text-[#E8D5A7]/80">
                <span>Muteba</span>
                <span>12 · 12</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
