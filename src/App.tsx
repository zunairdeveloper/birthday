import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { useBirthdayAudio } from './utils/musicEngine';
import { MusicPlayerBar } from './components/MusicPlayerBar';
import { Section1CurtainCountdown } from './components/Section1CurtainCountdown';
import { Section2PuzzleReveal } from './components/Section2PuzzleReveal';
import { Section3EditorialFilmstrip } from './components/Section3EditorialFilmstrip';
import { Section4PolaroidButterflies } from './components/Section4PolaroidButterflies';
import { Section5VogueFlipbook } from './components/Section5VogueFlipbook';
import { Section6CinemaReel } from './components/Section6CinemaReel';
import { Section7CursorReveal } from './components/Section7CursorReveal';
import { Section8LanyardIdCard } from './components/Section8LanyardIdCard';
import { Section9IPhoneFinale } from './components/Section9IPhoneFinale';

export function App() {
  const [isEntered, setIsEntered] = useState(false);
  const audio = useBirthdayAudio();

  // Keep full-screen theater curtain locked until entered
  useEffect(() => {
    if (!isEntered) {
      document.documentElement.style.overflow = 'hidden';
      window.scrollTo({ top: 0 });
    } else {
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [isEntered]);

  const handleEnterCelebration = () => {
    setIsEntered(true);
    audio.startPlay();
    window.setTimeout(() => {
      document.getElementById('section-2')?.scrollIntoView({ behavior: 'smooth' });
    }, 900);
  };

  const handleReplayCurtain = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(() => {
      setIsEntered(false);
    }, 350);
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative min-h-screen w-full bg-[#FAF7F2] text-[#1C1C1C]">
        {/* 1. Theater Curtain Countdown Screen */}
        <Section1CurtainCountdown
          isEntered={isEntered}
          onEnter={handleEnterCelebration}
          onReplayCurtain={handleReplayCurtain}
        />

        {/* 2. Curtain Opening, Number Counter & 3D Photo Puzzle Reveal */}
        <Section2PuzzleReveal isEntered={isEntered} />

        {/* 3. "Happy Birthday Muteba" & Curved Filmstrip Ribbon */}
        <Section3EditorialFilmstrip />

        {/* 4. Pinned Polaroid Memory Board + Interactive Flying Butterflies */}
        <Section4PolaroidButterflies />

        {/* 5. Interactive 3D Flipbook Magazine ("VOGUE — Birthday Special Edition") */}
        <Section5VogueFlipbook audio={audio} />

        {/* 6. Full-Width Cinema Reel Showcase */}
        <Section6CinemaReel />

        {/* 7. Interactive Cursor/Touch Photo Reveal */}
        <Section7CursorReveal />

        {/* 8. 3D Swinging Lanyard VIP Birthday ID Card */}
        <Section8LanyardIdCard />

        {/* 9. Finale: Dark-Mode iPhone Screen Birthday Message */}
        <Section9IPhoneFinale />

        {/* Persistent Floating Dark Glassmorphism Music Player Bar */}
        <MusicPlayerBar visible={isEntered} audio={audio} />
      </main>
    </MotionConfig>
  );
}

export default App;
