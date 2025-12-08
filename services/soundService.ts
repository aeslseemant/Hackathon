
// Simple synth for retro terminal sounds using Web Audio API

let audioCtx: AudioContext | null = null;
let gainNode: GainNode | null = null;

export const initAudio = () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    gainNode = audioCtx.createGain();
    gainNode.connect(audioCtx.destination);
    gainNode.gain.value = 0.1; // Master volume
  }
  
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
};

type SoundType = 'keypress' | 'command' | 'success' | 'error' | 'hover';

export const playSound = (type: SoundType) => {
  if (!audioCtx || !gainNode) return;
  if (audioCtx.state === 'suspended') audioCtx.resume();

  const oscillator = audioCtx.createOscillator();
  const noteGain = audioCtx.createGain();
  
  oscillator.connect(noteGain);
  noteGain.connect(gainNode);

  const now = audioCtx.currentTime;

  switch (type) {
    case 'keypress':
      // Short high pitched blip
      oscillator.type = 'square';
      oscillator.frequency.setValueAtTime(800, now);
      oscillator.frequency.exponentialRampToValueAtTime(400, now + 0.05);
      noteGain.gain.setValueAtTime(0.05, now);
      noteGain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      oscillator.start(now);
      oscillator.stop(now + 0.05);
      break;

    case 'hover':
      // Very short quiet tick
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(1200, now);
      noteGain.gain.setValueAtTime(0.02, now);
      noteGain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
      oscillator.start(now);
      oscillator.stop(now + 0.03);
      break;

    case 'command':
      // Processing sound
      oscillator.type = 'sawtooth';
      oscillator.frequency.setValueAtTime(100, now);
      oscillator.frequency.linearRampToValueAtTime(600, now + 0.1);
      noteGain.gain.setValueAtTime(0.1, now);
      noteGain.gain.linearRampToValueAtTime(0.001, now + 0.1);
      oscillator.start(now);
      oscillator.stop(now + 0.1);
      break;

    case 'success':
      // Positive chime
      oscillator.type = 'square';
      oscillator.frequency.setValueAtTime(440, now);
      oscillator.frequency.setValueAtTime(880, now + 0.1);
      noteGain.gain.setValueAtTime(0.1, now);
      noteGain.gain.linearRampToValueAtTime(0.001, now + 0.4);
      oscillator.start(now);
      oscillator.stop(now + 0.4);
      break;

    case 'error':
      // Low buzz
      oscillator.type = 'sawtooth';
      oscillator.frequency.setValueAtTime(150, now);
      oscillator.frequency.linearRampToValueAtTime(100, now + 0.3);
      noteGain.gain.setValueAtTime(0.2, now);
      noteGain.gain.linearRampToValueAtTime(0.001, now + 0.3);
      oscillator.start(now);
      oscillator.stop(now + 0.3);
      break;
  }
};
