import Button from './Button.jsx'
import Icon from './Icon.jsx'
import { formatDuration } from '../utils/format.js'

export default function PlayerBar({ song, playing, elapsed, onToggle, onNext, onPrev }) {
  const pct = song ? Math.min(100, (elapsed / song.duration) * 100) : 0
  return (
    <footer className="fixed inset-x-0 bottom-0 z-40 bg-paper-card text-ink shadow-[0_-2px_12px_rgb(0_0_0_/_0.08)]" aria-label="Now playing">
      <div className="h-1 bg-paper-line" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin="0" aria-valuemax="100">
        <div className="h-full bg-accent transition-[width] duration-1000 ease-linear" style={{ width: `${pct}%` }} />
      </div>
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent"><Icon name="music" /></span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold">{song ? song.title : 'Nothing playing'}</p>
          <p className="truncate text-xs text-ink-soft">
            {song ? `${song.artist} · ${formatDuration(elapsed)} / ${formatDuration(song.duration)}` : 'Pick a song to start'}
          </p>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" icon="prev" onClick={onPrev} disabled={!song} aria-label="Previous" />
          <Button size="icon" className="!h-11 !w-11" icon={playing ? 'pause' : 'play'} onClick={onToggle} disabled={!song} aria-label={playing ? 'Pause' : 'Play'} />
          <Button variant="ghost" size="icon" icon="next" onClick={onNext} disabled={!song} aria-label="Next" />
        </div>
      </div>
    </footer>
  )
}
