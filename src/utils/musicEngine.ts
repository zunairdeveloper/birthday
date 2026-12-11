import { useCallback, useEffect, useRef, useState } from 'react';
import { MEDIA } from './media';

interface NoteStep {
  freq: number;
  beats: number;
  chord?: number[];
}

// Happy Birthday in F Major (warm, gentle music-box / celesta + pad)
const BIRTHDAY_MELODY: NoteStep[] = [
  { freq: 261.63, beats: 0.75, chord: [174.61, 220.0, 261.63] }, // C4
  { freq: 261.63, beats: 0.25 },
  { freq: 293.66, beats: 1.0, chord: [174.61, 220.0, 293.66] }, // D4
  { freq: 261.63, beats: 1.0, chord: [174.61, 220.0, 261.63] }, // C4
  { freq: 349.23, beats: 1.0, chord: [174.61, 220.0, 349.23] }, // F4
  { freq: 329.63, beats: 2.0, chord: [130.81, 196.0, 261.63] }, // E4

  { freq: 261.63, beats: 0.75, chord: [130.81, 196.0, 261.63] }, // C4
  { freq: 261.63, beats: 0.25 },
  { freq: 293.66, beats: 1.0, chord: [196.0, 233.08, 293.66] }, // D4
  { freq: 261.63, beats: 1.0, chord: [130.81, 196.0, 261.63] }, // C4
  { freq: 392.0, beats: 1.0, chord: [130.81, 196.0, 261.63] }, // G4
  { freq: 349.23, beats: 2.0, chord: [174.61, 220.0, 261.63] }, // F4

  { freq: 261.63, beats: 0.75, chord: [174.61, 220.0, 261.63] }, // C4
  { freq: 261.63, beats: 0.25 },
  { freq: 523.25, beats: 1.0, chord: [174.61, 220.0, 349.23] }, // C5
  { freq: 440.0, beats: 1.0, chord: [174.61, 220.0, 349.23] }, // A4
  { freq: 349.23, beats: 1.0, chord: [116.54, 174.61, 293.66] }, // F4
  { freq: 329.63, beats: 1.0, chord: [130.81, 196.0, 261.63] }, // E4
  { freq: 293.66, beats: 2.0, chord: [116.54, 174.61, 293.66] }, // D4

  { freq: 466.16, beats: 0.75, chord: [116.54, 174.61, 293.66] }, // Bb4
  { freq: 466.16, beats: 0.25 },
  { freq: 440.0, beats: 1.0, chord: [174.61, 220.0, 261.63] }, // A4
  { freq: 349.23, beats: 1.0, chord: [174.61, 220.0, 261.63] }, // F4
  { freq: 392.0, beats: 1.0, chord: [130.81, 196.0, 261.63] }, // G4
  { freq: 349.23, beats: 2.5, chord: [174.61, 220.0, 261.63] }, // F4
];

export interface BirthdayAudioState {
  isPlaying: boolean;
  isMuted: boolean;
  hasMp3: boolean;
  trackLabel: string;
  togglePlay: () => void;
  startPlay: () => void;
  pausePlay: () => void;
  toggleMute: () => void;
}

class MusicBoxEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private stepIndex = 0;
  private running = false;
  private muted = false;

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.32;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  private playTone(freq: number, duration: number, type: OscillatorType, volume: number) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + duration + 0.04);
  }

  private scheduleNext = () => {
    if (!this.running) return;
    const step = BIRTHDAY_MELODY[this.stepIndex % BIRTHDAY_MELODY.length];
    const beatMs = 460;
    const durationSec = (step.beats * beatMs) / 1000;

    // Warm celesta melody
    this.playTone(step.freq, Math.max(0.35, durationSec * 1.15), 'sine', 0.35);
    this.playTone(step.freq * 2, Math.max(0.2, durationSec * 0.7), 'triangle', 0.08);

    // Gentle accompaniment pad
    if (step.chord) {
      step.chord.forEach((chordFreq) => {
        this.playTone(chordFreq, Math.max(0.7, durationSec * 1.3), 'sine', 0.09);
      });
    }

    this.stepIndex = (this.stepIndex + 1) % BIRTHDAY_MELODY.length;
    this.timerId = window.setTimeout(this.scheduleNext, step.beats * beatMs);
  };

  start() {
    if (this.running) return;
    this.ensureContext();
    this.running = true;
    this.scheduleNext();
  }

  pause() {
    this.running = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  setMuted(mute: boolean) {
    this.muted = mute;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(mute ? 0 : 0.32, this.ctx.currentTime, 0.05);
    }
  }
}

const synthEngine = new MusicBoxEngine();

export function useBirthdayAudio(): BirthdayAudioState {
  const mp3Url = MEDIA.audioTracks[0] ?? null;
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [mp3Failed, setMp3Failed] = useState(false);

  const hasMp3 = Boolean(mp3Url) && !mp3Failed;

  useEffect(() => {
    if (!mp3Url) return;
    const audio = new Audio(mp3Url);
    audio.loop = true;
    audio.volume = 0.6;
    audio.addEventListener('error', () => {
      setMp3Failed(true);
    });
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, [mp3Url]);

  useEffect(() => {
    return () => {
      synthEngine.pause();
    };
  }, []);

  const startPlay = useCallback(() => {
    if (hasMp3 && audioRef.current) {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          // Fallback cleanly to Web Audio API music box
          synthEngine.start();
          setIsPlaying(true);
        });
    } else {
      synthEngine.start();
      setIsPlaying(true);
    }
  }, [hasMp3]);

  const pausePlay = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    synthEngine.pause();
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pausePlay();
    } else {
      startPlay();
    }
  }, [isPlaying, pausePlay, startPlay]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (audioRef.current) {
        audioRef.current.muted = next;
      }
      synthEngine.setMuted(next);
      return next;
    });
  }, []);

  return {
    isPlaying,
    isMuted,
    hasMp3,
    trackLabel: "Birthday Song — Muteba's Special",
    togglePlay,
    startPlay,
    pausePlay,
    toggleMute,
  };
}
