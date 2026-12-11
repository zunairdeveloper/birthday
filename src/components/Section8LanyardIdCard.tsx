import { useState, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { RotateCw, Sparkles } from 'lucide-react';
import { MEDIA, getImageAt } from '../utils/media';

function MandalaEngraving({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none">
      <circle cx="100" cy="100" r="88" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 4" />
      <circle cx="100" cy="100" r="68" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="100" cy="100" r="44" stroke="currentColor" strokeWidth="0.7" />
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 30} 100 100)`}>
          <path
            d="M100 14 Q112 42 100 56 Q88 42 100 14 Z"
            stroke="currentColor"
            strokeWidth="0.8"
          />
          <path
            d="M100 56 Q108 74 100 88 Q92 74 100 56 Z"
            stroke="currentColor"
            strokeWidth="0.7"
          />
        </g>
      ))}
      <circle cx="100" cy="100" r="8" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function Section8LanyardIdCard() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const idPhoto = getImageAt(MEDIA.idCard, 0, '/images/id-card/1.jpg');

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -ny * 16,
      ry: nx * 20,
    });
  };

  return (
    <section
      id="section-8"
      className="relative overflow-hidden bg-gradient-to-b from-[#EFE7DA] via-[#FAF7F2] to-[#EFE7DA] px-6 py-24 text-[#1C1C1C] sm:py-32"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center">
        <div className="text-center">
          <span className="text-[11px] font-medium uppercase tracking-[0.34em] text-[#8E6A2C]">
            All-Access Celebration Pass
          </span>
          <h2 className="font-playfair mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            VIP Birthday <span className="italic text-[#8F192B]">ID Pass</span>
          </h2>
          <p className="mt-2 text-sm text-[#5A5046]">
            Hover to tilt in 3D · Click the pass to flip front &amp; back
          </p>
        </div>

        {/* Swinging Lanyard Assembly */}
        <motion.div
          animate={{ rotateZ: [-2.4, 2.4, -2.4] }}
          transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: 'top center' }}
          className="relative mt-6 flex flex-col items-center"
        >
          {/* Hanging Black Woven Lanyard Strap */}
          <div className="relative h-28 w-10 overflow-hidden rounded-b-sm bg-gradient-to-b from-[#111111] via-[#1E1E1E] to-[#121212] shadow-lg ring-1 ring-[#C9A45C]/30 sm:h-32">
            <div className="flex h-full flex-col items-center justify-around py-2 text-[7px] font-semibold uppercase tracking-[0.26em] text-[#D8B672]/85">
              <span className="[writing-mode:vertical-rl]">VIP · 12.12</span>
            </div>
          </div>

          {/* Brushed Gold Metal Swivel Clasp */}
          <div className="z-20 -mt-1 flex flex-col items-center">
            <div className="h-3 w-7 rounded-sm border border-[#B08438] bg-gradient-to-r from-[#C9A45C] via-[#F4E3BD] to-[#B08438] shadow" />
            <div className="h-4 w-3 rounded-b-full border-x-2 border-b-2 border-[#C9A45C] bg-[#241B12]" />
          </div>

          {/* 3D Interactive Card Container */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
            onClick={() => setIsFlipped((f) => !f)}
            className="perspective-1600 -mt-1.5 cursor-pointer select-none"
          >
            <motion.div
              animate={{
                rotateX: tilt.rx,
                rotateY: tilt.ry + (isFlipped ? 180 : 0),
              }}
              transition={{ type: 'spring', stiffness: 180, damping: 18 }}
              className="preserve-3d relative h-[450px] w-[300px] sm:h-[490px] sm:w-[330px]"
            >
              {/* FRONT FACE */}
              <div className="backface-hidden absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[26px] border border-[#C9A45C]/60 bg-gradient-to-br from-[#FFFDF9]/95 via-[#F7EFE0]/95 to-[#EBD8B5]/90 p-6 text-[#1C1C1C] shadow-[0_30px_70px_rgba(28,22,16,0.25)] backdrop-blur-xl">
                {/* Mandala Engraving Watermark */}
                <MandalaEngraving className="pointer-events-none absolute -right-14 -top-12 h-64 w-64 text-[#C9A45C]/30" />
                <MandalaEngraving className="pointer-events-none absolute -bottom-16 -left-14 h-64 w-64 text-[#C9A45C]/25" />

                {/* Card Punch Slot */}
                <div className="relative z-10 mx-auto h-2.5 w-14 rounded-full border border-[#C9A45C]/50 bg-[#1C1C1C]/15 shadow-inner" />

                {/* Header */}
                <div className="relative z-10 mt-2 text-center">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.34em] text-[#8E6A2C]">
                    VIP BIRTHDAY PASS — DEC 12
                  </p>
                  <h3 className="font-playfair mt-1 text-xl font-bold tracking-wide text-[#5B0A16]">
                    HAPPY BIRTHDAY MUTEBA
                  </h3>
                </div>

                {/* Portrait */}
                <div className="relative z-10 mx-auto my-2 h-52 w-44 overflow-hidden rounded-2xl border-2 border-[#C9A45C]/70 bg-[#EFE8DC] p-1 shadow-md sm:h-56 sm:w-48">
                  <img
                    src={idPhoto}
                    alt="Muteba VIP Portrait"
                    className="h-full w-full rounded-xl object-cover"
                  />
                </div>

                {/* Footer Details */}
                <div className="relative z-10 border-t border-[#C9A45C]/40 pt-3">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#5A5046]">
                    <span>Holder</span>
                    <span>Guest of Honor</span>
                  </div>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="font-playfair text-lg font-semibold">Muteba</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#5B0A16] px-2.5 py-0.5 text-[9px] uppercase tracking-[0.2em] text-[#F4E3BD]">
                      <Sparkles className="h-2.5 w-2.5" />
                      VIP 12·12
                    </span>
                  </div>
                </div>
              </div>

              {/* BACK FACE */}
              <div
                style={{ transform: 'rotateY(180deg)' }}
                className="backface-hidden absolute inset-0 flex flex-col items-center justify-between overflow-hidden rounded-[26px] border border-[#C9A45C]/65 bg-gradient-to-br from-[#231014] via-[#190C0F] to-[#12080A] p-7 text-center text-[#FAF7F2] shadow-[0_30px_70px_rgba(28,22,16,0.3)]"
              >
                <MandalaEngraving className="pointer-events-none absolute inset-0 m-auto h-72 w-72 text-[#C9A45C]/25" />

                <div className="relative z-10 mx-auto h-2.5 w-14 rounded-full border border-[#C9A45C]/50 bg-black/50" />

                <div className="relative z-10 space-y-3">
                  <p className="text-[10px] uppercase tracking-[0.34em] text-[#C9A45C]">
                    VIP BIRTHDAY PASS — DEC 12
                  </p>
                  <h3 className="font-playfair text-2xl italic text-[#F4E3BD]">
                    Happy Birthday Muteba
                  </h3>
                  <p className="font-cormorant mx-auto max-w-[230px] text-base italic leading-relaxed text-[#FAF7F2]/80">
                    Valid for unlimited laughter, warm hugs, midnight wishes, and every adventure
                    waiting in the year ahead.
                  </p>
                </div>

                <div className="relative z-10 w-full border-t border-[#C9A45C]/30 pt-4 text-[10px] uppercase tracking-[0.26em] text-[#E8D5A7]/85">
                  <p>Serial · 1212-MUTEBA-VIP</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        <button
          type="button"
          onClick={() => setIsFlipped((f) => !f)}
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#C9A45C]/50 bg-[#FFFDF9] px-5 py-2 text-xs font-medium uppercase tracking-[0.22em] text-[#1C1C1C] shadow-sm transition hover:bg-[#C9A45C]/20"
        >
          <RotateCw className="h-3.5 w-3.5 text-[#8E6A2C]" />
          <span>{isFlipped ? 'Show Front Pass' : 'Flip To Back'}</span>
        </button>
      </div>
    </section>
  );
}
