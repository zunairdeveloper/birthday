import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ChevronDown, RotateCcw } from 'lucide-react';

interface Section1CurtainCountdownProps {
  isEntered: boolean;
  onEnter: () => void;
  onReplayCurtain: () => void;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isBirthdayToday: boolean;
}

function getTargetDecember12(now: Date): TimeRemaining {
  const year = now.getFullYear();
  const isDec12Today = now.getMonth() === 11 && now.getDate() === 12;
  if (isDec12Today) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isBirthdayToday: true };
  }

  let target = new Date(year, 11, 12, 0, 0, 0, 0);
  if (now.getTime() >= target.getTime()) {
    target = new Date(year + 1, 11, 12, 0, 0, 0, 0);
  }

  const diff = Math.max(0, target.getTime() - now.getTime());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isBirthdayToday: false };
}

function padTwo(val: number): string {
  return String(val).padStart(2, '0');
}

export function Section1CurtainCountdown({
  isEntered,
  onEnter,
  onReplayCurtain,
}: Section1CurtainCountdownProps) {
  const [time, setTime] = useState<TimeRemaining>(() => getTargetDecember12(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(getTargetDecember12(new Date()));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { label: 'Days', value: padTwo(time.days) },
    { label: 'Hours', value: padTwo(time.hours) },
    { label: 'Minutes', value: padTwo(time.minutes) },
    { label: 'Seconds', value: padTwo(time.seconds) },
  ];

  return (
    <section
      id="section-1"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#120407] text-[#FAF7F2]"
    >
      {/* Warm Stage Spotlight Backdrop */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 38%, rgba(201,164,92,0.22) 0%, rgba(91,10,22,0.28) 38%, rgba(14,4,6,0.98) 76%)',
        }}
      />

      {/* Subtle gold dust motes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-50">
        {Array.from({ length: 18 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-1 w-1 rounded-full bg-[#E8D5A7]"
            style={{
              left: `${(i * 19 + 7) % 100}%`,
              top: `${(i * 23 + 11) % 100}%`,
            }}
            animate={{
              y: [0, -24, 0],
              opacity: [0.15, 0.85, 0.15],
            }}
            transition={{
              duration: 4 + (i % 4),
              repeat: Infinity,
              delay: i * 0.25,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Left Velvet Stage Curtain */}
      <motion.div
        initial={false}
        animate={isEntered ? { x: '-84%', skewY: -1.2 } : { x: '0%', skewY: 0 }}
        transition={{ duration: 1.55, ease: [0.22, 1, 0.36, 1] }}
        className="velvet-curtain-left pointer-events-none absolute inset-y-0 left-0 z-20 w-[52%]"
      >
        <div className="absolute inset-y-0 right-0 w-3 bg-gradient-to-l from-[#C9A45C]/45 to-transparent" />
      </motion.div>

      {/* Right Velvet Stage Curtain */}
      <motion.div
        initial={false}
        animate={isEntered ? { x: '84%', skewY: 1.2 } : { x: '0%', skewY: 0 }}
        transition={{ duration: 1.55, ease: [0.22, 1, 0.36, 1] }}
        className="velvet-curtain-right pointer-events-none absolute inset-y-0 right-0 z-20 w-[52%]"
      >
        <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-[#C9A45C]/45 to-transparent" />
      </motion.div>

      {/* Top Velvet Theater Pelmet / Valance */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-30 h-14 border-b border-[#C9A45C]/35 shadow-[0_12px_30px_rgba(0,0,0,0.65)] sm:h-20"
        style={{
          background:
            'repeating-linear-gradient(90deg, #2a0309 0px, #5b0a16 40px, #7b1121 75px, #3f050d 110px)',
        }}
      >
        <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-[#E8D5A7]/70 to-transparent" />
      </div>

      {/* Center Stage Content */}
      <div className="relative z-30 mx-auto flex w-full max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#C9A45C]/40 bg-[#1C0B0F]/70 px-4 py-1.5 text-[10px] uppercase tracking-[0.24em] text-[#E8D5A7] backdrop-blur-md sm:text-[11px] sm:tracking-[0.28em]"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#C9A45C]" />
          <span>December 12 · Premiere</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25 }}
          className="font-playfair text-4xl font-semibold tracking-tight text-[#FAF7F2] drop-shadow-[0_4px_24px_rgba(0,0,0,0.75)] sm:text-7xl md:text-8xl"
        >
          Muteba&apos;s{' '}
          <span className="bg-gradient-to-r from-[#F4E3BD] via-[#D8B672] to-[#B08438] bg-clip-text italic text-transparent">
            Birthday
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="font-cormorant mt-4 max-w-xl text-lg italic tracking-wide text-[#FAF7F2]/85 sm:text-2xl"
        >
          {time.isBirthdayToday
            ? 'Today is December 12 — the celebration is officially here'
            : 'Something special is coming on December 12'}
        </motion.p>

        {/* Live Countdown Timer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.55 }}
          className="mt-9 grid w-full max-w-[340px] grid-cols-4 gap-2 sm:mt-10 sm:max-w-xl sm:gap-4"
        >
          {units.map((unit) => (
            <div
              key={unit.label}
              className="flex flex-col items-center rounded-2xl border border-[#C9A45C]/30 bg-[#14070A]/75 px-1.5 py-3 shadow-[0_12px_32px_rgba(0,0,0,0.5)] backdrop-blur-md sm:px-5 sm:py-5"
            >
              <span className="font-playfair text-2xl font-semibold tabular-nums tracking-wider text-[#F4E3BD] sm:text-5xl">
                {unit.value}
              </span>
              <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.16em] text-[#C9A45C]/85 sm:mt-1.5 sm:text-xs sm:tracking-[0.22em]">
                {unit.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Enter Celebration / Replay CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="mt-11 flex flex-col items-center gap-4"
        >
          {!isEntered ? (
            <button
              type="button"
              onClick={onEnter}
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-[#E8D5A7]/50 bg-gradient-to-r from-[#D8B672]/20 via-[#C9A45C]/30 to-[#D8B672]/20 px-8 py-3.5 text-xs font-medium uppercase tracking-[0.25em] text-[#FAF7F2] shadow-[0_10px_35px_rgba(201,164,92,0.22)] backdrop-blur-md transition duration-300 hover:border-[#E8D5A7] hover:bg-[#C9A45C]/35 hover:shadow-[0_12px_40px_rgba(201,164,92,0.38)]"
            >
              <span>Enter Celebration</span>
              <Sparkles className="h-3.5 w-3.5 text-[#E8D5A7] transition-transform duration-300 group-hover:rotate-12" />
            </button>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="#section-2"
                className="inline-flex items-center gap-2 rounded-full border border-[#E8D5A7]/50 bg-[#C9A45C]/25 px-6 py-3 text-xs font-medium uppercase tracking-[0.24em] text-[#FAF7F2] backdrop-blur-md transition hover:bg-[#C9A45C]/40"
              >
                <span>Scroll to Reveal</span>
                <ChevronDown className="h-4 w-4 animate-bounce" />
              </a>
              <button
                type="button"
                onClick={onReplayCurtain}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/35 px-4 py-3 text-[11px] uppercase tracking-[0.2em] text-[#FAF7F2]/75 backdrop-blur-md transition hover:border-[#C9A45C]/40 hover:text-[#E8D5A7]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Close Curtains</span>
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
