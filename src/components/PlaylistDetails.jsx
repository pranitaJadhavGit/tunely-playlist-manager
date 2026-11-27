import Button from './Button';
import SongRow from './SongRow';

export default function PlaylistDetails({ playlist, songs, onPlay, onRemove, onReorder }) {
  const items = playlist.songIds.map((id) => songs.find((s) => s.id === id)).filter(Boolean);
  const minutes = Math.round(items.reduce((sum, s) => sum + s.duration, 0) / 60);

  const move = (i, step) => {
    const ids = items.map((s) => s.id);
    [ids[i], ids[i + step]] = [ids[i + step], ids[i]];
    onReorder(ids);
  };

  return (
    <section className="glass mb-6 rounded-3xl p-3 sm:p-5">
      <h2 className="truncate text-lg font-bold">{playlist.name}</h2>
      <p className="mb-4 text-sm text-gray-500">
        {items.length} {items.length === 1 ? 'song' : 'songs'} · {minutes} min
      </p>
      {items.length === 0 && (
        <p className="py-3 text-gray-500">This playlist is empty. Add songs below.</p>
      )}
      <ul className="space-y-3">
        {items.map((s, i) => (
          <SongRow key={s.id} song={s} onPlay={() => onPlay(s.id)}>
            <div className="flex w-full justify-end gap-2 sm:w-auto">
              <Button variant="secondary" aria-label="Move up" disabled={i === 0}
                onClick={() => move(i, -1)}>↑</Button>
              <Button variant="secondary" aria-label="Move down" disabled={i === items.length - 1}
                onClick={() => move(i, 1)}>↓</Button>
              <Button variant="danger" aria-label="Remove" onClick={() => onRemove(s.id)}>✕</Button>
            </div>
          </SongRow>
        ))}
      </ul>
    </section>
  );
}