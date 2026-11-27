import Button from './Button';
import Icon from './Icon';

const bars = [8,14,22,12,28,18,10,24,30,16,12,26,20,8,18,28,14,22,10,16];

export default function PlayerBar({ song, playing, onToggle, onNext, onPrev, onClose }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-10 p-3">
      <div className="glass mx-auto max-w-xl rounded-3xl bg-[#2a1012]/80! p-4 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate font-medium">{song.title}</p>
            <p className="truncate text-xs text-gray-500">
              {playing ? 'Now playing' : 'Paused'} · {song.artist}
            </p>
          </div>
          <Button variant="secondary" aria-label="Close player" onClick={onClose}>✕</Button>
        </div>
        <div aria-hidden="true" className="my-2 flex h-8 items-center justify-between">
  {bars.map((h, i) => (
    <span key={i} className="w-1 rounded-full bg-rose-400"
      style={{
        height: h,
        animation: 'wave 0.8s ease-in-out infinite',
        animationDelay: `-${(i % 7) * 0.12}s`,
        animationPlayState: playing ? 'running' : 'paused',
      }} />
  ))}
</div>
        <div className="flex items-center justify-center gap-4">
          <Button variant="secondary" aria-label="Previous" onClick={onPrev}><Icon name="prev" /></Button>
          <Button onClick={onToggle}>{playing ? 'Pause' : 'Play'}</Button>
          <Button variant="secondary" aria-label="Next" onClick={onNext}><Icon name="next" /></Button>
        </div>
      </div>
    </div>
  );
}