import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Battery, Heart, Phone, RotateCcw, Video, Wifi } from 'lucide-react';
import { MEDIA, getImageAt } from '../utils/media';

const MESSAGES = [
  'Happy Birthday, my love! 🎂✨',
  'December 12 will always be my favorite day because it brought you into this world.',
  'Thank you for being my peace, my happiness, and my favorite person every single day. May all your dreams come true this year and always. I love you endlessly! ❤️',
];

export function Section9IPhoneFinale() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.35 });
  const [visibleCount, setVisibleCount] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [runCycle, setRunCycle] = useState(0);

  const avatarSrc = getImageAt(
    MEDIA.idCard,
    0,
    getImageAt(MEDIA.heroReveal, 0, '/images/id-card/1.jpg')
  );

  useEffect(() => {
    if (!inView) return;
    setVisibleCount(0);
    setIsTyping(true);

    const timers: number[] = [];

    timers.push(
      window.setTimeout(() => {
        setVisibleCount(1);
        setIsTyping(true);
      }, 950)
    );

    timers.push(
      window.setTimeout(() => {
        setVisibleCount(2);
        setIsTyping(true);
      }, 2500)
    );

    timers.push(
      window.setTimeout(() => {
        setVisibleCount(3);
        setIsTyping(false);
      }, 4350)
    );

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [inView, runCycle]);

  return (
    <section
      id="section-9"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-24 text-[#FAF7F2] sm:px-6 sm:py-32"
      style={{
        background:
          'radial-gradient(circle at 20% 20%, rgba(217,124,84,0.48) 0%, transparent 50%), radial-gradient(circle at 82% 75%, rgba(44,82,130,0.55) 0%, transparent 55%), linear-gradient(145deg, #1E1624 0%, #101829 52%, #1C1116 100%)',
      }}
    >
      {/* Ambient blurred sunset/blue glow orbs */}
      <div className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-[#D98254]/25 blur-[110px]" />
      <div className="pointer-events-none absolute -right-24 bottom-16 h-96 w-96 rounded-full bg-[#3A6EA5]/30 blur-[120px]" />

      {/* Realistic iPhone 16 Pro Mockup */}
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-[360px]"
      >
        {/* Titanium Outer Bezel */}
        <div className="relative rounded-[52px] bg-gradient-to-b from-[#494542] via-[#282524] to-[#3B3734] p-[3.5px] shadow-[0_40px_100px_rgba(0,0,0,0.7)]">
          {/* Inner Black Glass Frame */}
          <div className="relative overflow-hidden rounded-[48px] bg-[#0B0B0D] px-4 pb-6 pt-3 ring-1 ring-white/10">
            {/* Status Bar + Dynamic Island */}
            <div className="flex items-center justify-between px-3 pb-3 pt-1 text-[11px] font-semibold text-white">
              <span>12:00</span>
              <div className="h-[26px] w-[98px] rounded-full bg-black ring-1 ring-white/10" />
              <div className="flex items-center gap-1.5 text-white/90">
                <Wifi className="h-3.5 w-3.5" />
                <Battery className="h-4 w-4" />
              </div>
            </div>

            {/* Contact Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 pt-1">
              <div className="flex items-center gap-2.5">
                <div className="relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-[#E8B954]/60">
                  <img
                    src={avatarSrc}
                    alt="Muteba avatar"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Muteba ❤️</p>
                  <p className="text-[11px] text-[#E8D5A7]/80">Always in my heart</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 text-[#E8B954]">
                <Video className="h-4 w-4 opacity-80" />
                <Phone className="h-4 w-4 opacity-80" />
              </div>
            </div>

            {/* Chat Screen Body */}
            <div className="flex min-h-[410px] flex-col justify-between pt-4">
              <div>
                <p className="mb-4 text-center text-[10px] font-medium uppercase tracking-[0.18em] text-white/45">
                  Today 12:00 AM
                </p>

                <div className="space-y-3">
                  {MESSAGES.slice(0, visibleCount).map((text, idx) => (
                    <motion.div
                      key={`${runCycle}-${idx}`}
                      initial={{ opacity: 0, y: 12, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="flex justify-end"
                    >
                      <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-gradient-to-br from-[#F2CA6B] via-[#E3B24C] to-[#C9912A] px-4 py-2.5 text-[13.5px] leading-relaxed font-medium text-[#1D1508] shadow-[0_6px_20px_rgba(227,178,76,0.22)]">
                        {text}
                      </div>
                    </motion.div>
                  ))}

                  {/* Animated Typing Indicator */}
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex justify-end"
                    >
                      <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-br-sm bg-[#E3B24C]/25 px-4 py-3 backdrop-blur-md">
                        {[0, 1, 2].map((dot) => (
                          <motion.span
                            key={dot}
                            className="h-1.5 w-1.5 rounded-full bg-[#F2CA6B]"
                            animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                            transition={{
                              duration: 0.75,
                              repeat: Infinity,
                              delay: dot * 0.16,
                            }}
                          />
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Bottom iMessage Input Bar Mockup */}
              <div className="mt-5 flex items-center gap-2">
                <div className="flex flex-1 items-center justify-between rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-white/45">
                  <span>iMessage · Dec 12</span>
                  <Heart className="h-3.5 w-3.5 fill-[#E8B954] text-[#E8B954]" />
                </div>
                <button
                  type="button"
                  onClick={() => setRunCycle((c) => c + 1)}
                  aria-label="Replay birthday messages"
                  title="Replay messages"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/70 transition hover:bg-white/15 hover:text-[#F2CA6B]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Home Indicator */}
            <div className="mx-auto mt-4 h-1 w-28 rounded-full bg-white/35" />
          </div>
        </div>
      </motion.div>

      {/* Bottom Footer Text */}
      <footer className="relative z-10 mt-12 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.38em] text-[#E8D5A7]/85">
          FOR MUTEBA · WITH ALL MY LOVE
        </p>
      </footer>
    </section>
  );
}
