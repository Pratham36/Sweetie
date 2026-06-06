import { useEffect, useRef, useState } from "react";
import { Music, VolumeX } from "lucide-react";

// Note frequencies (Hz) for the key of G Major
const FREQS: Record<string, number> = {
  // Octave 3
  C3: 130.81, D3: 146.83, E3: 164.81, Fs3: 185.00, G3: 196.00, A3: 220.00, B3: 246.94,
  // Octave 4
  C4: 261.63, D4: 293.66, E4: 329.63, Fs4: 369.99, G4: 392.00, A4: 440.00, B4: 493.88,
  // Octave 5
  C5: 523.25, D5: 587.33, E5: 659.25, Fs5: 739.99, G5: 783.99, A5: 880.00, B5: 987.77
};

// 96-step sequence (each step = 1 eighth note = 200ms at ~75 BPM)
// Arpeggios (accompaniment): repeating 12-step patterns (12/8 time signature)
const CHORDS_SEQ: string[] = [
  // G major (0-11)
  "G3", "D4", "G4", "B4", "G4", "D4", "G3", "D4", "G4", "B4", "G4", "D4",
  // Em (12-23)
  "E3", "B3", "E4", "G4", "E4", "B3", "E3", "B3", "E4", "G4", "E4", "B3",
  // C major (24-35)
  "C3", "G3", "C4", "E4", "C4", "G3", "C3", "G3", "C4", "E4", "C4", "G3",
  // D major (36-47)
  "D3", "A3", "D4", "Fs4", "D4", "A3", "D3", "A3", "D4", "Fs4", "D4", "A3",
  
  // G major (48-59)
  "G3", "D4", "G4", "B4", "G4", "D4", "G3", "D4", "G4", "B4", "G4", "D4",
  // Em (60-71)
  "E3", "B3", "E4", "G4", "E4", "B3", "E3", "B3", "E4", "G4", "E4", "B3",
  // C major (72-83)
  "C3", "G3", "C4", "E4", "C4", "G3", "C3", "G3", "C4", "E4", "C4", "G3",
  // D major (84-95)
  "D3", "A3", "D4", "Fs4", "D4", "A3", "D3", "A3", "D4", "Fs4", "D4", "A3"
];

// Melody sequence (null means no note starts at this step)
const MELODY_SEQ: (string | null)[] = Array(96).fill(null);
// "I found a love for me..."
MELODY_SEQ[6]  = "D4";
MELODY_SEQ[8]  = "D4";
MELODY_SEQ[10] = "D4";
MELODY_SEQ[12] = "G4";
MELODY_SEQ[18] = "G4";
MELODY_SEQ[21] = "G4";
// "Darling just dive right in..."
MELODY_SEQ[25] = "Fs4";
MELODY_SEQ[26] = "G4";
MELODY_SEQ[27] = "A4";
MELODY_SEQ[29] = "G4";
MELODY_SEQ[31] = "Fs4";
MELODY_SEQ[33] = "E4";
// "and follow my lead..."
MELODY_SEQ[37] = "D4";
MELODY_SEQ[39] = "E4";
MELODY_SEQ[41] = "Fs4";
MELODY_SEQ[43] = "G4";
MELODY_SEQ[45] = "A4";

// "Well I found a girl..."
MELODY_SEQ[53] = "D4";
MELODY_SEQ[55] = "D4";
MELODY_SEQ[57] = "D4";
MELODY_SEQ[59] = "G4";
MELODY_SEQ[65] = "G4";
MELODY_SEQ[68] = "G4";
// "beautiful and sweet..."
MELODY_SEQ[71] = "Fs4";
MELODY_SEQ[72] = "G4";
MELODY_SEQ[73] = "A4";
MELODY_SEQ[75] = "G4";
MELODY_SEQ[77] = "Fs4";
MELODY_SEQ[79] = "E4";
// "I never knew you were the someone..."
MELODY_SEQ[83] = "D4";
MELODY_SEQ[85] = "E4";
MELODY_SEQ[87] = "Fs4";
MELODY_SEQ[89] = "G4";
MELODY_SEQ[91] = "D4";

export function MusicToggle() {
  const [on, setOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const stepRef = useRef<number>(0);
  const nextNoteTimeRef = useRef<number>(0);
  const timerRef = useRef<any>(null);

  // Play a note using Web Audio API
  const playTone = (
    ctx: AudioContext,
    freq: number,
    startTime: number,
    duration: number,
    volume: number,
    type: OscillatorType = "sine",
    decayTime: number = 0.5
  ) => {
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gainNode.gain.setValueAtTime(0, startTime);
    // Soft bell-like attack
    gainNode.gain.linearRampToValueAtTime(volume, startTime + 0.015);
    // Decay and release
    gainNode.gain.setValueAtTime(volume, startTime + duration - 0.05);
    gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + duration + decayTime);

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + decayTime);
  };

  const scheduleNextNote = (time: number) => {
    // 1. Accompaniment arpeggio (Triangle wave for warmth)
    const chordNote = CHORDS_SEQ[stepRef.current];
    if (chordNote && FREQS[chordNote]) {
      playTone(ctxRef.current!, FREQS[chordNote], time, 0.22, 0.035, "triangle", 0.9);
    }

    // 2. Melody lead (Sine wave with crystal music-box high harmonic)
    const melodyNote = MELODY_SEQ[stepRef.current];
    if (melodyNote && FREQS[melodyNote]) {
      // Main melody note
      playTone(ctxRef.current!, FREQS[melodyNote], time, 0.45, 0.12, "sine", 0.7);
      
      // Quiet octave harmonic for "music box crystal bell" resonance
      const harmonicName = melodyNote.replace("4", "5");
      if (FREQS[harmonicName]) {
        playTone(ctxRef.current!, FREQS[harmonicName], time, 0.45, 0.02, "sine", 0.7);
      }
    }

    // Increment sequencer step
    stepRef.current = (stepRef.current + 1) % 96;
  };

  const scheduler = () => {
    if (!ctxRef.current) return;
    while (nextNoteTimeRef.current < ctxRef.current.currentTime + 0.1) {
      scheduleNextNote(nextNoteTimeRef.current);
      nextNoteTimeRef.current += 0.20; // 200ms per eighth-note step
    }
  };

  const start = async () => {
    const AC = window.AudioContext || (window as any).webkitAudioContext;
    const ctx = new AC();
    ctxRef.current = ctx;

    nextNoteTimeRef.current = ctx.currentTime + 0.05;
    stepRef.current = 0;

    // Tick scheduler every 25ms
    timerRef.current = setInterval(scheduler, 25);
  };

  const stop = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (ctxRef.current) {
      ctxRef.current.close();
      ctxRef.current = null;
    }
  };

  const toggle = async () => {
    if (on) {
      stop();
      setOn(false);
    } else {
      await start();
      setOn(true);
    }
  };

  useEffect(() => {
    return () => stop();
  }, []);

  return (
    <button
      onClick={toggle}
      aria-label="Toggle music"
      className="glass fixed bottom-5 right-5 z-[55] flex h-12 w-12 items-center justify-center rounded-full text-rose transition hover:scale-110"
    >
      {on ? <Music className="h-5 w-5 animate-pulse" /> : <VolumeX className="h-5 w-5" />}
    </button>
  );
}
