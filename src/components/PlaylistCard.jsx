import Button from './Button.jsx'
import { playlistSummary } from '../utils/format.js'

export default function PlaylistCard({ playlist, songs, active, onSelect, onRename, onDelete }) {
  return (
    <div className={`flex items-center gap-1 rounded-2xl border p-2 transition-colors ${active ? 'border-accent bg-accent-tint' : 'border-paper-line bg-paper-card hover:border-accent/40'}`}>
      <button onClick={onSelect} aria-pressed={active} className="min-w-0 flex-1 rounded-xl px-2 py-1 text-left">
        <p className="truncate font-bold">{playlist.name}</p>
        <p className="text-xs text-ink-soft">{playlistSummary(songs)}</p>
      </button>
      <Button variant="ghost" size="icon" icon="edit" onClick={onRename} aria-label={`Rename ${playlist.name}`} />
      <Button variant="ghost" size="icon" icon="trash" onClick={onDelete} aria-label={`Delete ${playlist.name}`} />
    </div>
  )
}
