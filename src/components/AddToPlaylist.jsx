import Button from './Button';
import Modal from './Modal';

export default function AddToPlaylist({ song, playlists, onAdd, onClose }) {
  return (
    <Modal title="Add to playlist" onClose={onClose}>
      <p className="mb-3 text-sm text-gray-500">{song.title} · {song.artist}</p>
      {playlists.length === 0 && <p>Create a playlist first.</p>}
      <ul className="space-y-2">
        {playlists.map((p) => {
          const added = p.songIds.includes(song.id);
          return (
            <li key={p.id} className="glass flex items-center justify-between gap-3 rounded-full py-2 pr-2 pl-4">
              <span className="truncate">{p.name}</span>
              <Button disabled={added} onClick={() => onAdd(p.id)}>
                {added ? 'Added' : 'Add'}
              </Button>
            </li>
          );
        })}
      </ul>
    </Modal>
  );
}