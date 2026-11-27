import { useState } from 'react';
import Button from './Button';
import Input from './Input';
import Modal from './Modal';
import PlaylistCard from './PlaylistCard';

export default function Playlists({ playlists, setPlaylists, selectedId, onSelect }) {
  const [modal, setModal] = useState(null);
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const open = (type, playlist) => {
    setModal({ type, playlist });
    setName(playlist?.name ?? '');
    setError('');
  };
  const close = () => setModal(null);

  const save = (e) => {
    e.preventDefault();
    const clean = name.trim();
    const id = modal.playlist?.id;
    if (!clean) return setError('Name is required.');
    if (playlists.some((p) => p.id !== id && p.name.toLowerCase() === clean.toLowerCase()))
      return setError('Name already exists.');
    setPlaylists(
      id
        ? playlists.map((p) => (p.id === id ? { ...p, name: clean } : p))
        : [...playlists, { id: Date.now(), name: clean, songIds: [] }]
    );
    close();
  };

  const remove = () => {
    setPlaylists(playlists.filter((p) => p.id !== modal.playlist.id));
    close();
  };

  return (
    <section className="mb-6">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-bold">Playlists</h2>
        <Button onClick={() => open('save')}>New playlist</Button>
      </div>
      {playlists.length === 0 && <p className="text-gray-500">No playlists yet.</p>}
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {playlists.map((p) => (
          <PlaylistCard key={p.id} playlist={p}
            active={p.id === selectedId}
            onOpen={() => onSelect(p.id)}
            onRename={() => open('save', p)}
            onDelete={() => open('delete', p)} />
        ))}
      </ul>

      {modal?.type === 'save' && (
        <Modal title={modal.playlist ? 'Rename playlist' : 'New playlist'} onClose={close}>
          <form onSubmit={save}>
            <Input autoFocus aria-label="Playlist name" placeholder="Playlist name"
              value={name} onChange={(e) => setName(e.target.value)} />
            {error && <p className="mt-2 text-sm text-rose-300">{error}</p>}
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="secondary" onClick={close}>Cancel</Button>
              <Button type="submit">Save</Button>
            </div>
          </form>
        </Modal>
      )}

      {modal?.type === 'delete' && (
        <Modal title="Delete playlist?" onClose={close}>
          <p>"{modal.playlist.name}" will be removed.</p>
          <div className="mt-4 flex justify-end gap-2">
            <Button variant="secondary" onClick={close}>Cancel</Button>
            <Button onClick={remove}>Delete</Button>
          </div>
        </Modal>
      )}
    </section>
  );
}