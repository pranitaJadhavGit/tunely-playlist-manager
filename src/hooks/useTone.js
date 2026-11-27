import { useEffect, useRef } from 'react';

const notes = [261.63, 293.66, 329.63, 392, 440, 523.25];

export default function useTone(songId, playing) {
  const audioRef = useRef(null);

  useEffect(() => {
    if (!playing || !songId) return;

    audioRef.current ??= new AudioContext();
    const ctx = audioRef.current;
    ctx.resume();

    const volume = ctx.createGain();
    volume.gain.value = 0.15;
    volume.connect(ctx.destination);
    let step = 0;

    const playNote = () => {
      const osc = ctx.createOscillator();
      const fade = ctx.createGain();
      const t = ctx.currentTime;
      osc.type = 'triangle';
      osc.frequency.value = notes[(step * ((songId % 5) + 1) + songId) % notes.length];
      fade.gain.setValueAtTime(0.001, t);
      fade.gain.exponentialRampToValueAtTime(1, t + 0.02);
      fade.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      osc.connect(fade).connect(volume);
      osc.start(t);
      osc.stop(t + 0.35);
      step += 1;
    };

    playNote();
    const timer = setInterval(playNote, 300 + (songId % 4) * 80);

    return () => {
      clearInterval(timer);
      volume.disconnect();
    };
  }, [songId, playing]);
}