import { useState } from 'react';
import useSongs from './hooks/useSongs';
import useLocalStorage from './hooks/useLocalStorage';
import Button from './components/Button';
import Input from './components/Input';
import SongRow from './components/SongRow';
import Playlists from './components/Playlists';
import PlaylistDetails from './components/PlaylistDetails';
import PlayerBar from './components/PlayerBar';
import AddToPlaylist from './components/AddToPlaylist';
import useTone from './hooks/useTone';

export default function App() {
  const { songs, loading, error } = useSongs();
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('All');
  const [playlists, setPlaylists] = useLocalStorage('tunely-playlists', []);
  const [selectedId, setSelectedId] = useState(null);
  const [songToAdd, setSongToAdd] = useState(null);
  const [now, setNow] = useState(null);
  const [playing, setPlaying] = useState(false);
  useTone(now?.songId, playing);

  const selected = playlists.find((p) => p.id === selectedId);
  const updateSongs = (songIds) =>
    setPlaylists(playlists.map((p) => (p.id === selectedId ? { ...p, songIds } : p)));
  const removeSong = (id) =>
    updateSongs(selected.songIds.filter((x) => x !== id));

  const addSong = (playlistId) => {
    setPlaylists(playlists.map((p) =>
      p.id === playlistId && !p.songIds.includes(songToAdd.id)
        ? { ...p, songIds: [...p.songIds, songToAdd.id] }
        : p
    ));
    setSongToAdd(null);
  };

  const play = (songId, playlistId = null) => {
    setNow({ songId, playlistId });
    setPlaying(true);
  };
  const queue = now?.playlistId
    ? playlists.find((p) => p.id === now.playlistId)?.songIds ?? []
    : songs.map((s) => s.id);
  const current = songs.find((s) => s.id === now?.songId);
  const skip = (step) => {
    if (!queue.length) return;
    const i = queue.indexOf(now.songId);
    const next = i === -1 ? 0 : (i + step + queue.length) % queue.length;
    play(queue[next], now.playlistId);
  };
  const closePlayer = () => {
    setNow(null);
    setPlaying(false);
  };

  if (loading) return <p className="p-4">Loading songs...</p>;
  if (error) return <p className="p-4 text-rose-300">{error}</p>;

  const genres = ['All', ...new Set(songs.map((s) => s.genre))];
  const query = search.trim().toLowerCase();
  const filtered = songs.filter(
    (s) =>
      (genre === 'All' || s.genre === genre) &&
      `${s.title} ${s.artist}`.toLowerCase().includes(query)
  );

  return (
    <main className="mx-auto max-w-5xl p-4 pb-56">
      <header className="py-6 text-center">
        <h1 className="text-5xl font-extrabold tracking-wide [text-shadow:0_0_20px_#f43f5e,0_4px_8px_#000] sm:text-6xl">
          ♪ Tunely
        </h1>
        <p className="mt-2 text-sm tracking-widest text-gray-500 uppercase">Your music, your mood</p>
      </header>

      <Playlists playlists={playlists} setPlaylists={setPlaylists}
        selectedId={selectedId} onSelect={setSelectedId} />

      {selected && (
        <PlaylistDetails playlist={selected} songs={songs}
          onPlay={(id) => play(id, selected.id)}
          onRemove={removeSong} onReorder={updateSongs} />
      )}

      <h2 className="mb-3 text-lg font-bold">Song library</h2>
      <div className="mb-4 space-y-3">
        <Input aria-label="Search songs" placeholder="Search title or artist"
          value={search} onChange={(e) => setSearch(e.target.value)} />
        <div className="flex flex-wrap gap-2">
          {genres.map((g) => (
            <Button key={g} variant={genre === g ? 'primary' : 'secondary'}
              onClick={() => setGenre(g)}>{g}</Button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="py-8 text-center text-gray-500">No results found.</p>
      ) : (
        <ul className="space-y-3">
          {filtered.map((s) => (
            <SongRow key={s.id} song={s} onPlay={() => play(s.id)}>
              <Button onClick={() => setSongToAdd(s)}>Add</Button>
            </SongRow>
          ))}
        </ul>
      )}

      {songToAdd && (
        <AddToPlaylist song={songToAdd} playlists={playlists}
          onAdd={addSong} onClose={() => setSongToAdd(null)} />
      )}

      {current && (
        <PlayerBar song={current} playing={playing}
          onToggle={() => setPlaying(!playing)}
          onNext={() => skip(1)} onPrev={() => skip(-1)}
          onClose={closePlayer} />
      )}
    </main>
  );
}