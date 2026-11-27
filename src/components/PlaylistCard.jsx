import Button from './Button';

export default function PlaylistCard({ playlist, active, onOpen, onRename, onDelete }) {
  return (
    <li className={`glass min-w-0 rounded-3xl p-4 ${active ? 'ring-2 ring-rose-500' : ''}`}>
      <p className="truncate font-medium">{playlist.name}</p>
      <p className="mb-3 text-xs text-gray-500">Songs: {playlist.songIds.length}</p>
      <div className="flex flex-wrap gap-2">
        <Button onClick={onOpen}>Open</Button>
        <Button variant="secondary" onClick={onRename}>Rename</Button>
        <Button variant="danger" onClick={onDelete}>Delete</Button>
      </div>
    </li>
  );
}