import Icon from './Icon';
import formatDuration from '../utils/formatDuration';

export default function SongRow({ song, onPlay, children }) {
  return (
    <li className="glass flex flex-wrap items-center gap-2 rounded-3xl p-2 sm:rounded-full">
      <button type="button" onClick={onPlay} aria-label={`Play ${song.title}`}
        className="grad flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full">
        <Icon name="play" />
      </button>
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{song.title}</p>
        <p className="truncate text-xs text-gray-500">
          {formatDuration(song.duration)} · {song.artist} · {song.genre}
        </p>
      </div>
      {children}
    </li>
  );
}