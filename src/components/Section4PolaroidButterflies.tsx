import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';
import { MEDIA, getImageAt } from '../utils/media';

interface PolaroidItem {
  caption: string;
  tilt: number;
  offsetY: number;
}

const POLAROID_CARDS: PolaroidItem[] = [
  { caption: 'Cutie 😊', tilt: -4.5, offsetY: 0 },
  { caption: 'Baddie 😎', tilt: 3.5, offsetY: 16 },
  { caption: 'Always You 🥺', tilt: -2.8, offsetY: 4 },
  { caption: 'My Love ❤️', tilt: 4.8, offsetY: 18 },
  { caption: 'Beautiful 🌸', tilt: 3.2, offsetY: 10 },
  { caption: 'Dream Girl ✨', tilt: -4.2, offsetY: -4 },
  { caption: 'Queen 👑', tilt: 2.6, offsetY: 14 },
  { caption: 'Sunshine ☀️', tilt: -3.6, offsetY: 2 },
];

interface ButterflySpec {
  id: number;
  top: string;
  left: string;
  wingColor: string;
  accentColor: string;
  pathX: number[];
  pathY: number[];
  duration: number;
  scale: number;
}

const BUTTERFLIES: ButterflySpec[] = [
  {
    id: 1,
    top: '18%',
    left: '10%',
    wingColor: '#D8B672',
    accentColor: '#6B0F1A',
    pathX: [0, 140, 290, 180, 40, 0],
    pathY: [0, -45, 25, 85, 30, 0],
    duration: 14,
    scale: 1,
  },
  {
    id: 2,
    top: '36%',
    left: '74%',
    wingColor: '#B8334A',
    accentColor: '#F4E3BD',
    pathX: [0, -160, -260, -120, -30, 0],
    pathY: [0, -55, 20, 75, -15, 0],
    duration: 16,
    scale: 0.92,
  },
  {
    id: 3,
    top: '68%',
    left: '18%',
    wingColor: '#E8C58E',
    accentColor: '#5B0A16',
    pathX: [0, 190, 320, 200, 60, 0],
    pathY: [0, -60, -20, 45, 10, 0],
    duration: 15,
    scale: 0.88,
  },
  {
    id: 4,
    top: '56%',
    left: '54%',
    wingColor: '#C9A45C',
    accentColor: '#3A060E',
    pathX: [0, -110, 80, 170, -40, 0],
    pathY: [0, -70, -30, 50, 25, 0],
    duration: 17,
    scale: 0.96,
  },
];

function AnimatedButterfly({
  spec,
  paused,
  onCatch,
}: {
  spec: ButterflySpec;
  paused: boolean;
  onCatch: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onCatch}
      aria-label="Catch flying butterfly for a secret note"
      style={{ top: spec.top, left: spec.left }}
      animate={
        paused
          ? undefined
          : {
              x: spec.pathX,
              y: spec.pathY,
              rotate: [0, 12, -10, 16, -8, 0],
            }
      }
      transition={{
        duration: spec.duration,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      whileHover={{ scale: spec.scale * 1.2 }}
      className="group absolute z-30 cursor-pointer rounded-full p-2 focus:outline-none"
    >
      <div
        style={{ transform: `scale(${spec.scale})` }}
        className="relative drop-shadow-[0_6px_12px_rgba(28,28,28,0.22)]"
      >
        <svg width="54" height="44" viewBox="0 0 64 52" className="overflow-visible">
          {/* Left Wings */}
          <motion.g
            style={{ originX: '32px', originY: '26px' }}
            animate={paused ? { scaleX: 0.9 } : { scaleX: [1, 0.25, 1] }}
            transition={{ duration: 0.34, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              d="M31 24 C18 4, 2 8, 6 24 C8 32, 22 30, 31 26 Z"
              fill={spec.wingColor}
              stroke={spec.accentColor}
              strokeWidth="1.2"
            />
            <path
              d="M31 27 C20 29, 10 38, 16 46 C22 50, 29 41, 31 30 Z"
              fill={spec.wingColor}
              fillOpacity="0.9"
              stroke={spec.accentColor}
              strokeWidth="1.2"
            />
            <circle cx="17" cy="19" r="2.2" fill={spec.accentColor} fillOpacity="0.65" />
          </motion.g>

          {/* Right Wings */}
          <motion.g
            style={{ originX: '32px', originY: '26px' }}
            animate={paused ? { scaleX: 0.9 } : { scaleX: [1, 0.25, 1] }}
            transition={{ duration: 0.34, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              d="M33 24 C46 4, 62 8, 58 24 C56 32, 42 30, 33 26 Z"
              fill={spec.wingColor}
              stroke={spec.accentColor}
              strokeWidth="1.2"
            />
            <path
              d="M33 27 C44 29, 54 38, 48 46 C42 50, 35 41, 33 30 Z"
              fill={spec.wingColor}
              fillOpacity="0.9"
              stroke={spec.accentColor}
              strokeWidth="1.2"
            />
            <circle cx="47" cy="19" r="2.2" fill={spec.accentColor} fillOpacity="0.65" />
          </motion.g>

          {/* Body & Antennae */}
          <ellipse cx="32" cy="28" rx="2.1" ry="9.5" fill="#2A1C16" />
          <path d="M31 19 Q27 12 24 11" fill="none" stroke="#2A1C16" strokeWidth="1" />
          <path d="M33 19 Q37 12 40 11" fill="none" stroke="#2A1C16" strokeWidth="1" />
        </svg>

        <span className="pointer-events-none absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#1C1C1C]/80 px-2 py-0.5 text-[9px] uppercase tracking-widest text-[#F4E3BD] opacity-0 transition group-hover:opacity-100">
          Catch me
        </span>
      </div>
    </motion.button>
  );
}

export function Section4PolaroidButterflies() {
  const [noteOpen, setNoteOpen] = useState(false);

  return (
    <section
      id="section-4"
      className="editorial-paper relative overflow-hidden bg-[#FAF7F2] px-6 py-24 text-[#1C1C1C] sm:py-32"
    >
      {/* Flying Butterflies */}
      {BUTTERFLIES.map((spec) => (
        <AnimatedButterfly
          key={spec.id}
          spec={spec}
          paused={noteOpen}
          onCatch={() => setNoteOpen(true)}
        />
      ))}

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#8E6A2C]">
            Pinned Memories &amp; Butterflies
          </span>
          <h2 className="font-playfair mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Every Version of{' '}
            <span className="italic text-[#8F192B]">You</span>
          </h2>
          <p className="mt-3 text-sm text-[#5A5046] sm:text-base">
            Eight cherished snapshots pinned on the wall — and keep an eye out for the fluttering
            butterflies; try clicking one.
          </p>
        </motion.div>

        {/* 8 Pinned Polaroid Cards */}
        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {POLAROID_CARDS.map((card, idx) => {
            const imgSrc = getImageAt(MEDIA.polaroids, idx, `/images/polaroids/${idx + 1}.jpg`);
            return (
              <motion.div
                key={card.caption}
                initial={{ opacity: 0, y: 34, rotate: card.tilt * 1.4 }}
                whileInView={{ opacity: 1, y: card.offsetY, rotate: card.tilt }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{
                  rotate: 0,
                  y: card.offsetY - 12,
                  scale: 1.05,
                  zIndex: 25,
                }}
                transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                className="relative mx-auto w-full max-w-[260px] cursor-pointer"
              >
                {/* Red Heart Pushpin */}
                <div className="pointer-events-none absolute -top-3.5 left-1/2 z-20 -translate-x-1/2 drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)]">
                  <svg width="28" height="28" viewBox="0 0 24 24">
                    <path
                      d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                      fill="#A8182C"
                      stroke="#F4E3BD"
                      strokeWidth="0.9"
                    />
                    <circle cx="8.5" cy="7.5" r="1.4" fill="#FFFFFF" fillOpacity="0.45" />
                  </svg>
                </div>

                {/* Polaroid Frame */}
                <div className="rounded-sm border border-[#E5DDD0] bg-[#FFFDF9] p-3.5 pb-5 shadow-[0_14px_34px_rgba(28,24,20,0.13)] transition-shadow duration-300 hover:shadow-[0_24px_48px_rgba(28,24,20,0.22)]">
                  <div className="aspect-[4/5] w-full overflow-hidden bg-[#EFE8DC]">
                    <img
                      src={imgSrc}
                      alt={card.caption}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <p className="font-handwriting mt-4 text-center text-2xl font-semibold text-[#2A231E]">
                    {card.caption}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Sleek Dark Glassmorphism Butterfly Secret Note Modal */}
      <AnimatePresence>
        {noteOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setNoteOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-6 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.92, y: 12, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-3xl border border-[#C9A45C]/40 bg-[#171213]/90 p-8 text-center text-[#FAF7F2] shadow-[0_28px_80px_rgba(0,0,0,0.65)] backdrop-blur-2xl"
            >
              <button
                type="button"
                onClick={() => setNoteOpen(false)}
                aria-label="Close romantic note"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#FAF7F2]/80 transition hover:bg-white/15 hover:text-[#E8D5A7]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#C9A45C]/40 bg-[#5B0A16]/70 text-[#E8D5A7]">
                <Sparkles className="h-5 w-5" />
              </div>

              <p className="text-[10px] uppercase tracking-[0.3em] text-[#C9A45C]">
                You Caught A Butterfly
              </p>

              <p className="font-cormorant mt-4 text-2xl italic leading-relaxed text-[#FAF7F2]">
                &ldquo;Looks like you&apos;re really good at catching butterflies... no wonder you
                caught my heart so effortlessly. ❤️&rdquo;
              </p>

              <button
                type="button"
                onClick={() => setNoteOpen(false)}
                className="mt-7 rounded-full border border-[#C9A45C]/45 bg-[#C9A45C]/20 px-6 py-2 text-xs uppercase tracking-[0.22em] text-[#F4E3BD] transition hover:bg-[#C9A45C]/35"
              >
                Release Butterfly
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
