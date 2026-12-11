import { useEffect, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Disc3,
  Heart,
  Pause,
  Play,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { MEDIA, getImageAt } from '../utils/media';
import type { BirthdayAudioState } from '../utils/musicEngine';

interface Section5VogueFlipbookProps {
  audio: BirthdayAudioState;
}

// 11 coordinates arranged in a crisp symmetrical heart silhouette (%)
const HEART_POSITIONS: Array<{ left: string; top: string; rot: number }> = [
  { left: '29%', top: '16%', rot: -8 },
  { left: '71%', top: '16%', rot: 8 },
  { left: '14%', top: '30%', rot: -10 },
  { left: '50%', top: '28%', rot: 0 },
  { left: '86%', top: '30%', rot: 10 },
  { left: '18%', top: '50%', rot: -6 },
  { left: '50%', top: '49%', rot: 2 },
  { left: '82%', top: '50%', rot: 6 },
  { left: '32%', top: '69%', rot: -5 },
  { left: '68%', top: '69%', rot: 5 },
  { left: '50%', top: '86%', rot: 0 },
];

function BarcodeStrip({ code = '1212-MUTEBA-VIP' }: { code?: string }) {
  const widths = [2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 2, 3, 1];
  return (
    <div className="inline-flex flex-col items-end bg-white/90 px-2 py-1 text-[#1C1C1C] shadow-sm">
      <div className="flex h-6 items-stretch gap-[1.5px]">
        {widths.map((w, i) => (
          <span key={i} className="bg-[#1C1C1C]" style={{ width: `${w}px` }} />
        ))}
      </div>
      <span className="mt-0.5 font-mono text-[7px] tracking-widest">{code}</span>
    </div>
  );
}

interface SheetDef {
  front: ReactNode;
  back: ReactNode;
}

export function Section5VogueFlipbook({ audio }: Section5VogueFlipbookProps) {
  // currentSheet goes from 0 (Cover) to 8 (Back Cover) across 8 double-sided sheets (16 pages)
  const [currentSheet, setCurrentSheet] = useState(0);
  const [autoFlip, setAutoFlip] = useState(false);

  const img = (index: number) => getImageAt(MEDIA.magazine, index, '/images/magazine/1.jpg');

  useEffect(() => {
    if (!autoFlip) return;
    const id = window.setInterval(() => {
      setCurrentSheet((prev) => (prev >= 8 ? 0 : prev + 1));
    }, 3600);
    return () => window.clearInterval(id);
  }, [autoFlip]);

  const sheets: SheetDef[] = [
    // SHEET 0: Page 1 (Front Cover) & Page 2 (TOC Left)
    {
      front: (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#160B0D] p-5 text-[#FAF7F2]">
          <img
            src={img(0)}
            alt="Vogue Muteba Cover"
            className="absolute inset-0 h-full w-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/55" />

          <div className="relative z-10 text-center">
            <p className="text-[9px] uppercase tracking-[0.38em] text-[#E8D5A7]">
              Birthday Special Edition · Dec 12
            </p>
            <h3 className="font-playfair mt-1 text-5xl font-bold tracking-[0.14em] text-[#FAF7F2] sm:text-6xl">
              VOGUE
            </h3>
          </div>

          <div className="relative z-10 flex items-end justify-between gap-2">
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#E8D5A7]">
                The Cover Star
              </p>
              <p className="font-playfair text-3xl font-semibold italic tracking-wide text-white">
                MUTEBA
              </p>
              <p className="mt-1 text-[10px] tracking-wider text-white/80">
                Grace · Warmth · Timeless Radiance
              </p>
            </div>
            <BarcodeStrip />
          </div>
        </div>
      ),
      back: (
        <div className="flex h-full w-full flex-col justify-between bg-[#FAF7F2] p-6 text-[#1C1C1C]">
          <div>
            <div className="flex items-center justify-between border-b border-[#1C1C1C]/15 pb-2">
              <span className="font-playfair text-xs font-semibold tracking-[0.26em] text-[#8E6A2C]">
                VOGUE · DEC 12
              </span>
              <span className="text-[10px] font-mono text-[#1C1C1C]/60">02</span>
            </div>

            <h4 className="font-playfair mt-5 text-3xl font-semibold tracking-tight">
              Table of <span className="italic text-[#8F192B]">Contents</span>
            </h4>
            <p className="mt-1 text-xs text-[#6B5F52]">
              Inside Muteba&apos;s Birthday Collector&apos;s Issue
            </p>

            <ul className="mt-5 space-y-2.5 text-xs sm:text-sm">
              {[
                ['04', "WHO'S that girl? — Cover Story"],
                ['06', 'THINGS ABOUT MUTEBA — Editorial Notes'],
                ['08', '5 reasons you own my heart'],
                ['10', 'MY FAVOURITE Memory Of Us'],
                ['12', 'My only love — Heart Collage'],
                ['14', 'A Letter Forever Yours ❤️'],
              ].map(([num, title]) => (
                <li
                  key={num}
                  className="flex items-baseline justify-between border-b border-dotted border-[#C9A45C]/45 pb-1.5"
                >
                  <span className="font-medium text-[#2A231E]">{title}</span>
                  <span className="font-mono text-xs text-[#8E6A2C]">{num}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="font-cormorant border-t border-[#1C1C1C]/10 pt-3 text-sm italic text-[#5A5046]">
            &ldquo;Curated exclusively for the brightest soul in the room.&rdquo;
          </p>
        </div>
      ),
    },

    // SHEET 1: Page 3 (6-photo editorial grid) & Page 4 ("WHO'S that girl?" story)
    {
      front: (
        <div className="flex h-full w-full flex-col justify-between bg-[#FAF7F2] p-5 text-[#1C1C1C]">
          <div className="flex items-center justify-between border-b border-[#1C1C1C]/15 pb-2">
            <span className="text-[10px] uppercase tracking-[0.26em] text-[#8E6A2C]">
              Editorial Archive
            </span>
            <span className="text-[10px] font-mono text-[#1C1C1C]/60">03</span>
          </div>

          <div className="my-3 grid flex-1 grid-cols-2 grid-rows-3 gap-2">
            {[1, 2, 3, 4, 5, 6].map((idx) => (
              <div key={idx} className="overflow-hidden rounded-sm bg-[#EFE8DC]">
                <img
                  src={img(idx)}
                  alt={`Editorial gallery ${idx}`}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>

          <p className="text-center text-[10px] uppercase tracking-[0.24em] text-[#6B5F52]">
            Six Frames · One Muse
          </p>
        </div>
      ),
      back: (
        <div className="flex h-full w-full flex-col justify-between bg-[#FAF7F2] p-6 text-[#1C1C1C]">
          <div>
            <div className="flex items-center justify-between border-b border-[#1C1C1C]/15 pb-2">
              <span className="text-[10px] uppercase tracking-[0.26em] text-[#8E6A2C]">
                Feature Profile
              </span>
              <span className="text-[10px] font-mono text-[#1C1C1C]/60">04</span>
            </div>

            <h4 className="font-playfair mt-5 text-3xl font-semibold leading-tight">
              WHO&apos;S <span className="italic text-[#8F192B]">that girl?</span>
            </h4>

            <p className="font-cormorant mt-4 text-lg italic leading-snug text-[#4A4036]">
              Effortless elegance, magnetic warmth, and a smile that stops time in its tracks.
            </p>

            <p className="mt-4 text-xs leading-relaxed text-[#3D3732]/85 sm:text-[13px]">
              Ask anyone who knows Muteba what makes her unforgettable and they&apos;ll mention the
              quiet grace she carries into every room. She turns simple coffee runs into memories,
              ordinary evenings into celebrations, and every December 12 into a personal holiday.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#3D3732]/85 sm:text-[13px]">
              Equal parts softness and strength, she is the rare kind of person you meet once and
              treasure for a lifetime.
            </p>
          </div>

          <div className="border-t border-[#C9A45C]/35 pt-3 text-[10px] uppercase tracking-[0.24em] text-[#8E6A2C]">
            Muse of the Year · Muteba
          </div>
        </div>
      ),
    },

    // SHEET 2: Page 5 (Portrait for WHO'S that girl) & Page 6 (THINGS ABOUT MUTEBA list)
    {
      front: (
        <div className="relative flex h-full w-full flex-col justify-end overflow-hidden bg-[#1A1212] p-5 text-[#FAF7F2]">
          <img
            src={img(7)}
            alt="Muteba portrait"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />
          <span className="absolute right-4 top-3 font-mono text-[10px] text-white/80">05</span>
          <div className="relative z-10 border-l-2 border-[#E8D5A7] pl-3">
            <p className="font-playfair text-xl italic">Main Character Energy</p>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#E8D5A7]">
              Photographed in Golden Hour
            </p>
          </div>
        </div>
      ),
      back: (
        <div className="flex h-full w-full flex-col justify-between bg-[#FAF7F2] p-6 text-[#1C1C1C]">
          <div>
            <div className="flex items-center justify-between border-b border-[#1C1C1C]/15 pb-2">
              <span className="text-[10px] uppercase tracking-[0.26em] text-[#8E6A2C]">
                Collector&apos;s Notes
              </span>
              <span className="text-[10px] font-mono text-[#1C1C1C]/60">06</span>
            </div>

            <h4 className="font-playfair mt-4 text-2xl font-bold uppercase tracking-wide">
              THINGS ABOUT <span className="italic text-[#8F192B]">MUTEBA</span>
            </h4>

            <ol className="mt-4 space-y-2.5 text-xs leading-snug text-[#2D2620] sm:text-[13px]">
              <li>
                <span className="font-playfair mr-2 font-bold text-[#8E6A2C]">01.</span>
                Her laugh instantly makes any heavy day feel light again.
              </li>
              <li>
                <span className="font-playfair mr-2 font-bold text-[#8E6A2C]">02.</span>
                She notices the tiniest details others overlook.
              </li>
              <li>
                <span className="font-playfair mr-2 font-bold text-[#8E6A2C]">03.</span>
                Every outfit looks like a Parisian editorial shoot.
              </li>
              <li>
                <span className="font-playfair mr-2 font-bold text-[#8E6A2C]">04.</span>
                Her kindness is quiet, genuine, and endlessly warm.
              </li>
              <li>
                <span className="font-playfair mr-2 font-bold text-[#8E6A2C]">05.</span>
                December 12 wouldn&apos;t mean half as much without her.
              </li>
            </ol>
          </div>

          <span className="text-[10px] uppercase tracking-[0.24em] text-[#8E6A2C]">
            Vogue Editorial List
          </span>
        </div>
      ),
    },

    // SHEET 3: Page 7 (Collage for THINGS ABOUT MUTEBA) & Page 8 (5 reasons you own my heart)
    {
      front: (
        <div className="flex h-full w-full flex-col justify-between bg-[#FAF7F2] p-5 text-[#1C1C1C]">
          <div className="flex items-center justify-between border-b border-[#1C1C1C]/15 pb-2">
            <span className="text-[10px] uppercase tracking-[0.26em] text-[#8E6A2C]">
              Photo Collage
            </span>
            <span className="text-[10px] font-mono text-[#1C1C1C]/60">07</span>
          </div>

          <div className="my-3 grid flex-1 grid-cols-2 gap-2">
            <div className="row-span-2 overflow-hidden rounded-sm">
              <img src={img(8)} alt="Collage 1" className="h-full w-full object-cover" />
            </div>
            <div className="overflow-hidden rounded-sm">
              <img src={img(9)} alt="Collage 2" className="h-full w-full object-cover" />
            </div>
            <div className="overflow-hidden rounded-sm">
              <img src={img(10)} alt="Collage 3" className="h-full w-full object-cover" />
            </div>
          </div>

          <p className="font-cormorant text-center text-sm italic text-[#5A5046]">
            Candid radiance in every frame.
          </p>
        </div>
      ),
      back: (
        <div className="flex h-full w-full flex-col justify-between bg-[#1F0B0F] p-6 text-[#FAF7F2]">
          <div>
            <div className="flex items-center justify-between border-b border-[#C9A45C]/30 pb-2">
              <span className="text-[10px] uppercase tracking-[0.26em] text-[#E8D5A7]">
                Love Essay
              </span>
              <span className="text-[10px] font-mono text-[#E8D5A7]/70">08</span>
            </div>

            <h4 className="font-playfair mt-4 text-2xl font-semibold leading-tight text-[#F4E3BD]">
              5 reasons you own my heart
            </h4>

            <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#FAF7F2]/85 sm:text-[13px]">
              <li>
                <strong className="text-[#E8D5A7]">1. Your Peace:</strong> Being near you feels like
                finally exhaling.
              </li>
              <li>
                <strong className="text-[#E8D5A7]">2. Your Eyes:</strong> A whole universe of warmth
                every time you look my way.
              </li>
              <li>
                <strong className="text-[#E8D5A7]">3. Your Heart:</strong> Soft, loyal, and deeper
                than words can capture.
              </li>
              <li>
                <strong className="text-[#E8D5A7]">4. Your Joy:</strong> You turn ordinary days
                into favorite memories.
              </li>
              <li>
                <strong className="text-[#E8D5A7]">5. Simply You:</strong> Effortlessly irreplaceable.
              </li>
            </ul>
          </div>

          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#C9A45C]">
            <Heart className="h-3.5 w-3.5 fill-current" />
            <span>Chapter IV</span>
          </div>
        </div>
      ),
    },

    // SHEET 4: Page 9 (Framed portrait) & Page 10 (MY FAVOURITE Memory Of Us + Mini Music Card)
    {
      front: (
        <div className="flex h-full w-full flex-col items-center justify-between bg-[#FAF7F2] p-6 text-[#1C1C1C]">
          <div className="flex w-full items-center justify-between border-b border-[#1C1C1C]/15 pb-2">
            <span className="text-[10px] uppercase tracking-[0.26em] text-[#8E6A2C]">
              Framed Portrait
            </span>
            <span className="text-[10px] font-mono text-[#1C1C1C]/60">09</span>
          </div>

          <div className="my-3 w-full flex-1 overflow-hidden rounded-sm border-4 border-[#C9A45C]/45 p-2 shadow-inner">
            <img
              src={img(11)}
              alt="Framed portrait of Muteba"
              className="h-full w-full object-cover"
            />
          </div>

          <p className="font-playfair text-sm italic text-[#4A4036]">
            &ldquo;Always &amp; effortlessly yours.&rdquo;
          </p>
        </div>
      ),
      back: (
        <div className="flex h-full w-full flex-col justify-between bg-[#FAF7F2] p-6 text-[#1C1C1C]">
          <div>
            <div className="flex items-center justify-between border-b border-[#1C1C1C]/15 pb-2">
              <span className="text-[10px] uppercase tracking-[0.26em] text-[#8E6A2C]">
                Soundtrack
              </span>
              <span className="text-[10px] font-mono text-[#1C1C1C]/60">10</span>
            </div>

            <h4 className="font-playfair mt-4 text-2xl font-semibold leading-tight">
              MY FAVOURITE <span className="italic text-[#8F192B]">Memory Of Us</span>
            </h4>

            <p className="mt-3 text-xs leading-relaxed text-[#4A4036]">
              Every time this melody plays, I&apos;m right back in the moments where time slowed
              down and it felt like the world belonged only to us.
            </p>
          </div>

          {/* Aesthetic Mini Music-Player Card */}
          <div className="my-3 rounded-2xl border border-[#C9A45C]/40 bg-[#181214] p-4 text-[#FAF7F2] shadow-lg">
            <div className="flex items-center gap-3">
              <img
                src={img(12)}
                alt="Album art"
                className="h-12 w-12 rounded-lg object-cover ring-1 ring-[#C9A45C]/50"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-[#F4E3BD]">
                  Birthday Song — Muteba&apos;s Special
                </p>
                <p className="text-[10px] text-[#FAF7F2]/65">December 12 · Replay Forever</p>
              </div>
              <button
                type="button"
                onClick={audio.togglePlay}
                aria-label="Toggle birthday song from magazine"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#C9A45C] text-[#1C1C1C] transition hover:scale-105"
              >
                {audio.isPlaying ? (
                  <Pause className="h-4 w-4 fill-current" />
                ) : (
                  <Play className="ml-0.5 h-4 w-4 fill-current" />
                )}
              </button>
            </div>
            <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/15">
              <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#E8D5A7] to-[#C9A45C]" />
            </div>
          </div>

          <span className="text-[10px] uppercase tracking-[0.24em] text-[#8E6A2C]">
            Press Play To Listen
          </span>
        </div>
      ),
    },

    // SHEET 5: Page 11 (4-photo grid) & Page 12 ("My only love" Heart Title)
    {
      front: (
        <div className="flex h-full w-full flex-col justify-between bg-[#FAF7F2] p-5 text-[#1C1C1C]">
          <div className="flex items-center justify-between border-b border-[#1C1C1C]/15 pb-2">
            <span className="text-[10px] uppercase tracking-[0.26em] text-[#8E6A2C]">
              Moments Quartet
            </span>
            <span className="text-[10px] font-mono text-[#1C1C1C]/60">11</span>
          </div>

          <div className="my-3 grid flex-1 grid-cols-2 grid-rows-2 gap-2.5">
            {[13, 14, 15, 16].map((idx) => (
              <div key={idx} className="overflow-hidden rounded-sm shadow-sm">
                <img
                  src={img(idx)}
                  alt={`Favourite memory ${idx}`}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>

          <p className="text-center text-[10px] uppercase tracking-[0.24em] text-[#6B5F52]">
            Four Snapshots of Forever
          </p>
        </div>
      ),
      back: (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#FAF7F2] p-6 text-center text-[#1C1C1C]">
          <span className="absolute left-6 top-5 text-[10px] font-mono text-[#1C1C1C]/60">12</span>
          <Sparkles className="h-6 w-6 text-[#C9A45C]" />
          <p className="mt-3 text-[10px] uppercase tracking-[0.34em] text-[#8E6A2C]">
            Centerfold Tribute
          </p>
          <h4 className="font-playfair mt-3 text-4xl font-semibold italic leading-tight text-[#8F192B]">
            My only love
          </h4>
          <p className="font-cormorant mt-4 max-w-[230px] text-lg italic leading-relaxed text-[#4A4036]">
            Eleven portraits woven into the shape of everything you mean to me.
          </p>
          <div className="mt-6 h-px w-16 bg-[#C9A45C]" />
        </div>
      ),
    },

    // SHEET 6: Page 13 (11 photos arranged in a heart shape!) & Page 14 (Letter Left)
    {
      front: (
        <div className="relative flex h-full w-full flex-col justify-between bg-[#FAF7F2] p-4 text-[#1C1C1C]">
          <div className="flex items-center justify-between border-b border-[#1C1C1C]/15 pb-1.5">
            <span className="text-[10px] uppercase tracking-[0.26em] text-[#8F192B]">
              My Only Love · 11 Hearts
            </span>
            <span className="text-[10px] font-mono text-[#1C1C1C]/60">13</span>
          </div>

          <div className="relative my-2 flex-1">
            {HEART_POSITIONS.map((pos, i) => (
              <div
                key={i}
                style={{
                  left: pos.left,
                  top: pos.top,
                  transform: `translate(-50%, -50%) rotate(${pos.rot}deg)`,
                }}
                className="absolute h-[54px] w-[46px] overflow-hidden rounded-sm border-2 border-white bg-[#EFE8DC] shadow-md sm:h-[62px] sm:w-[52px]"
              >
                <img
                  src={img(i + 2)}
                  alt={`Heart collage ${i + 1}`}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>

          <p className="text-center font-handwriting text-lg text-[#8F192B]">
            All of me loves all of you ❤️
          </p>
        </div>
      ),
      back: (
        <div className="flex h-full w-full flex-col justify-between bg-[#FFFDF8] p-6 text-[#1C1C1C]">
          <div>
            <div className="flex items-center justify-between border-b border-[#C9A45C]/30 pb-2">
              <span className="text-[10px] uppercase tracking-[0.26em] text-[#8E6A2C]">
                The Birthday Letter
              </span>
              <span className="text-[10px] font-mono text-[#1C1C1C]/60">14</span>
            </div>

            <p className="font-handwriting mt-5 text-2xl text-[#8F192B]">Dearest Muteba,</p>

            <p className="mt-3 text-xs leading-relaxed text-[#38302A] sm:text-[13px]">
              Happy Birthday to the one who makes every day feel softer, brighter, and worth
              celebrating. Looking back at all these photographs, what moves me most isn&apos;t
              just how radiant you look — it&apos;s how deeply loved everyone around you feels when
              you&apos;re near.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#38302A] sm:text-[13px]">
              Thank you for every late-night laugh, every quiet glance, and every gentle moment
              we&apos;ve shared.
            </p>
          </div>

          <span className="text-[10px] uppercase tracking-[0.24em] text-[#8E6A2C]">
            Continued →
          </span>
        </div>
      ),
    },

    // SHEET 7: Page 15 (Letter Signed Forever Yours ❤️) & Page 16 (Back Cover)
    {
      front: (
        <div className="flex h-full w-full flex-col justify-between bg-[#FFFDF8] p-6 text-[#1C1C1C]">
          <div>
            <div className="flex items-center justify-between border-b border-[#C9A45C]/30 pb-2">
              <span className="text-[10px] uppercase tracking-[0.26em] text-[#8E6A2C]">
                The Birthday Letter
              </span>
              <span className="text-[10px] font-mono text-[#1C1C1C]/60">15</span>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-[#38302A] sm:text-[13px]">
              On this December 12, my only wish for you is that life returns to you tenfold all the
              beauty, tenderness, and light you effortlessly give away. May your dreams unfold
              without limits, may your heart always feel safe and cherished, and may we keep
              filling endless pages together.
            </p>

            <p className="mt-4 text-xs leading-relaxed text-[#38302A] sm:text-[13px]">
              No matter how many birthdays pass, you will always be my favorite chapter.
            </p>
          </div>

          <div className="border-t border-[#C9A45C]/30 pt-4 text-right">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#8E6A2C]">With all my heart</p>
            <p className="font-handwriting mt-1 text-3xl text-[#8F192B]">Forever Yours ❤️</p>
          </div>
        </div>
      ),
      back: (
        <div className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden bg-[#160B0D] p-6 text-center text-[#FAF7F2]">
          <img
            src={img(17)}
            alt="Back cover"
            className="absolute inset-0 h-full w-full object-cover opacity-35"
          />
          <div className="relative z-10 text-[10px] uppercase tracking-[0.34em] text-[#E8D5A7]">
            Collector&apos;s Edition · 16
          </div>

          <div className="relative z-10">
            <h4 className="font-playfair text-4xl font-bold tracking-[0.16em]">VOGUE</h4>
            <p className="font-cormorant mt-2 text-lg italic text-[#E8D5A7]">
              Muteba · December 12
            </p>
          </div>

          <div className="relative z-10">
            <BarcodeStrip code="1212-FOREVER" />
          </div>
        </div>
      ),
    },
  ];

  // Page indicator string matching `1 - 2 / 16` style
  const pageIndicator =
    currentSheet === 0
      ? '1 / 16'
      : currentSheet === 8
        ? '16 / 16'
        : `${currentSheet * 2} - ${currentSheet * 2 + 1} / 16`;

  return (
    <section
      id="section-5"
      className="relative overflow-hidden bg-[#181012] px-4 py-24 text-[#FAF7F2] sm:px-6 sm:py-32"
    >
      {/* Subtle warm radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(201,164,92,0.16) 0%, rgba(91,10,22,0.12) 48%, transparent 78%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="text-[11px] uppercase tracking-[0.34em] text-[#C9A45C]">
            Collector&apos;s Issue · 16 Pages
          </span>
          <h2 className="font-playfair mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            VOGUE — <span className="italic text-[#E8D5A7]">Birthday Special Edition</span>
          </h2>
          <p className="mt-2 text-sm text-[#FAF7F2]/70">
            Click pages or use the controls below to turn each spread in 3D.
          </p>
        </motion.div>

        {/* Desktop 3D Flipbook Spread (md+) */}
        <div className="mt-12 hidden justify-center md:flex">
          <div className="perspective-2200 relative h-[480px] w-[720px] lg:h-[530px] lg:w-[800px]">
            {/* Closed book spine ambient shadow */}
            <div className="pointer-events-none absolute inset-x-10 -bottom-6 h-8 rounded-full bg-black/55 blur-xl" />

            {/* Left Base Backing when open */}
            <div className="absolute left-0 top-0 h-full w-1/2 rounded-l-lg border border-[#C9A45C]/20 bg-[#1E1416]/50" />

            {sheets.map((sheet, idx) => {
              const isFlipped = idx < currentSheet;
              const zIndex = isFlipped ? idx + 1 : sheets.length - idx + 1;

              return (
                <motion.div
                  key={idx}
                  style={{
                    zIndex,
                    transformOrigin: 'left center',
                  }}
                  animate={{
                    rotateY: isFlipped ? -180 : 0,
                  }}
                  transition={{
                    duration: 0.9,
                    ease: [0.645, 0.045, 0.355, 1],
                  }}
                  className="preserve-3d absolute right-0 top-0 h-full w-1/2 cursor-pointer"
                  onClick={() => {
                    if (isFlipped) {
                      setCurrentSheet(idx);
                    } else {
                      setCurrentSheet(idx + 1);
                    }
                  }}
                >
                  {/* Front Side (Right page when unflipped) */}
                  <div className="backface-hidden absolute inset-0 overflow-hidden rounded-r-lg border border-[#C9A45C]/30 shadow-[0_14px_38px_rgba(0,0,0,0.45)]">
                    {/* Spine crease shadow */}
                    <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-6 bg-gradient-to-r from-black/25 to-transparent" />
                    {sheet.front}
                  </div>

                  {/* Back Side (Left page when flipped) */}
                  <div
                    className="backface-hidden absolute inset-0 overflow-hidden rounded-l-lg border border-[#C9A45C]/30 shadow-[0_14px_38px_rgba(0,0,0,0.45)]"
                    style={{ transform: 'rotateY(180deg)' }}
                  >
                    <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-6 bg-gradient-to-l from-black/25 to-transparent" />
                    {sheet.back}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile Responsive Single/Spread Flipbook View (< md) */}
        <div className="mt-10 flex flex-col items-center md:hidden">
          <div className="perspective-1600 w-full max-w-[360px]">
            <motion.div
              key={currentSheet}
              initial={{ rotateY: 28, opacity: 0.5, scale: 0.97 }}
              animate={{ rotateY: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="space-y-4"
            >
              {currentSheet === 0 && (
                <div className="aspect-[3/4] w-full overflow-hidden rounded-xl border border-[#C9A45C]/35 shadow-2xl">
                  {sheets[0].front}
                </div>
              )}
              {currentSheet > 0 && currentSheet < 8 && (
                <>
                  <div className="aspect-[3/4] w-full overflow-hidden rounded-xl border border-[#C9A45C]/35 shadow-2xl">
                    {sheets[currentSheet - 1].back}
                  </div>
                  <div className="aspect-[3/4] w-full overflow-hidden rounded-xl border border-[#C9A45C]/35 shadow-2xl">
                    {sheets[currentSheet].front}
                  </div>
                </>
              )}
              {currentSheet === 8 && (
                <div className="aspect-[3/4] w-full overflow-hidden rounded-xl border border-[#C9A45C]/35 shadow-2xl">
                  {sheets[7].back}
                </div>
              )}
            </motion.div>
          </div>
        </div>

        {/* Bottom Flipbook Controls & Page Indicator */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            disabled={currentSheet === 0}
            onClick={() => setCurrentSheet((s) => Math.max(0, s - 1))}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A45C]/35 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-[#FAF7F2] transition hover:bg-[#C9A45C]/20 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>PREV</span>
          </button>

          <div className="rounded-full border border-[#C9A45C]/30 bg-[#120B0D] px-4 py-2 font-mono text-xs tracking-widest text-[#E8D5A7]">
            {pageIndicator}
          </div>

          <button
            type="button"
            disabled={currentSheet === 8}
            onClick={() => setCurrentSheet((s) => Math.min(8, s + 1))}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A45C]/35 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-[#FAF7F2] transition hover:bg-[#C9A45C]/20 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <span>NEXT</span>
            <ChevronRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={audio.togglePlay}
            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] transition ${
              audio.isPlaying
                ? 'border-[#E8D5A7] bg-[#C9A45C] text-[#1C1C1C]'
                : 'border-[#C9A45C]/35 bg-white/5 text-[#E8D5A7] hover:bg-[#C9A45C]/20'
            }`}
          >
            <Volume2 className="h-3.5 w-3.5" />
            <span>{audio.isPlaying ? 'PAUSE AUDIO' : 'PLAY AUDIO'}</span>
          </button>

          <button
            type="button"
            onClick={() => setAutoFlip((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] transition ${
              autoFlip
                ? 'border-[#E8D5A7] bg-[#8F192B] text-[#FAF7F2]'
                : 'border-[#C9A45C]/35 bg-white/5 text-[#FAF7F2]/85 hover:bg-[#C9A45C]/20'
            }`}
          >
            <Disc3 className={`h-3.5 w-3.5 ${autoFlip ? 'animate-spin' : ''}`} />
            <span>AUTO</span>
          </button>
        </div>
      </div>
    </section>
  );
}
