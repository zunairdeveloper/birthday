import { motion, AnimatePresence } from 'framer-motion';
import { Disc3, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import type { BirthdayAudioState } from '../utils/musicEngine';

interface MusicPlayerBarProps {
  visible: boolean;
  audio: BirthdayAudioState;
}

export function MusicPlayerBar({ visible, audio }: MusicPlayerBarProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2"
        >
          <div className="flex items-center justify-between gap-3 rounded-full border border-[#C9A45C]/30 bg-[#141111]/85 px-4 py-2.5 text-[#FAF7F2] shadow-[0_14px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl">
            <div className="flex min-w-0 items-center gap-3">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C9A45C]/40 bg-gradient-to-br from-[#5B0A16] to-[#1C1C1C] text-[#E8D5A7] ${
                  audio.isPlaying ? 'animate-spin' : ''
                }`}
                style={{ animationDuration: '5s' }}
              >
                <Disc3 className="h-4 w-4" />
              </div>

              <div className="min-w-0">
                <p className="truncate text-xs font-medium tracking-wide text-[#FAF7F2] sm:text-sm">
                  {audio.trackLabel}
                </p>
                <div className="mt-0.5 flex items-center gap-1.5">
                  <div className="flex h-2.5 items-end gap-0.5">
                    {[0.4, 0.9, 0.6, 1].map((h, idx) => (
                      <motion.span
                        key={idx}
                        className="w-0.5 rounded-full bg-[#C9A45C]"
                        animate={
                          audio.isPlaying
                            ? { height: ['3px', `${Math.round(h * 10)}px`, '4px'] }
                            : { height: '3px' }
                        }
                        transition={{
                          repeat: Infinity,
                          duration: 0.7 + idx * 0.14,
                          ease: 'easeInOut',
                        }}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#C9A45C]/90">
                    {audio.isPlaying ? 'Now Playing' : 'Paused'}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={audio.toggleMute}
                aria-label={audio.isMuted ? 'Unmute music' : 'Mute music'}
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#FAF7F2]/75 transition hover:bg-white/10 hover:text-[#E8D5A7]"
              >
                {audio.isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>

              <button
                type="button"
                onClick={audio.togglePlay}
                aria-label={audio.isPlaying ? 'Pause music' : 'Play music'}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#D8B672] to-[#B08438] text-[#1C1C1C] shadow-md transition hover:scale-105 active:scale-95"
              >
                {audio.isPlaying ? (
                  <Pause className="h-4 w-4 fill-current" />
                ) : (
                  <Play className="ml-0.5 h-4 w-4 fill-current" />
                )}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
