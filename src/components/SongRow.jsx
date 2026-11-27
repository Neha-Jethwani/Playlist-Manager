import Button from './Button.jsx'
import Icon from './Icon.jsx'
import { formatDuration } from '../utils/format.js'

export default function SongRow({ song, isCurrent, isPlaying, onPlay, draggable, dragProps, actions }) {
  return (
    <li
      draggable={draggable}
      {...dragProps}
      className={`flex items-center gap-2 rounded-2xl px-2 py-2 transition-colors sm:gap-3 sm:px-3 ${isCurrent ? 'bg-accent-tint' : 'hover:bg-paper'} ${draggable ? 'cursor-grab active:cursor-grabbing' : ''}`}
    >
      {draggable && <span className="hidden text-ink-mute sm:block"><Icon name="grip" className="h-4 w-4" /></span>}
      <button onClick={onPlay} aria-label={`${isCurrent && isPlaying ? 'Pause' : 'Play'} ${song.title}`}
        className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${isCurrent ? 'bg-accent text-white' : 'bg-paper-line text-ink-soft hover:bg-accent-tint'}`}>
        {isCurrent && isPlaying ? (
          <span className="flex h-4 items-end gap-0.5" aria-hidden="true">
            {[0, 0.3, 0.6].map((d) => <i key={d} className="eq-bar block h-4 w-1 rounded bg-white" style={{ animationDelay: `${d}s` }} />)}
          </span>
        ) : <Icon name="play" className="h-4 w-4" />}
      </button>
      <div className="min-w-0 flex-1">
        <p className={`truncate text-sm font-medium ${isCurrent ? 'text-accent-dark' : ''}`}>{song.title}</p>
        <p className="truncate text-xs text-ink-mute">{song.artist}</p>
      </div>
      <span className="hidden shrink-0 rounded-full bg-paper-line px-2.5 py-0.5 text-xs text-ink-soft md:inline">{song.genre}</span>
      <span className="w-10 shrink-0 text-right text-sm tabular-nums text-ink-soft">{formatDuration(song.duration)}</span>
      <div className="flex shrink-0 items-center">{actions}</div>
    </li>
  )
}
export { Button }
