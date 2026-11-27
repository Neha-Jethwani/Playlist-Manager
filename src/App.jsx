import { useCallback, useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import useLocalStorage from './hooks/useLocalStorage.js'
import usePlayer from './hooks/usePlayer.js'
import { playlistSummary, uid } from './utils/format.js'
import Button from './components/Button.jsx'
import Input from './components/Input.jsx'
import Modal from './components/Modal.jsx'
import SongRow from './components/SongRow.jsx'
import PlaylistCard from './components/PlaylistCard.jsx'
import PlayerBar from './components/PlayerBar.jsx'
import EmptyState from './components/EmptyState.jsx'
import PlaylistFormModal from './components/PlaylistFormModal.jsx'

const Panel = ({ children, className = '' }) => (
  <section className={`rounded-3xl bg-paper-card p-4 shadow-sm sm:p-5 ${className}`}>{children}</section>
)

export default function App() {
  const [songs, setSongs] = useState([])
  const [status, setStatus] = useState('loading') // loading | error | ready
  const [theme, setTheme] = useLocalStorage('theme', 'light')
  const [playlists, setPlaylists] = useLocalStorage('playlists', [])
  const [activeId, setActiveId] = useLocalStorage('activePlaylistId', null)
  const [query, setQuery] = useState('')
  const [genre, setGenre] = useState('All')
  const [tab, setTab] = useState('library') // mobile/tablet only
  const [modal, setModal] = useState(null) // {type:'create'|'rename'|'delete', playlist?}
  const [dragFrom, setDragFrom] = useState(null)
  const player = usePlayer()

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const load = useCallback(() => {
    setStatus('loading')
    axios.get('/songs.json')
      .then((res) => { setSongs(res.data); setStatus('ready') })
      .catch(() => setStatus('error'))
  }, [])
  useEffect(load, [load])

  const byId = useMemo(() => Object.fromEntries(songs.map((s) => [s.id, s])), [songs])
  const songsOf = useCallback((p) => p.songIds.map((id) => byId[id]).filter(Boolean), [byId])
  const active = playlists.find((p) => p.id === activeId) ?? null
  const activeSongs = active ? songsOf(active) : []

  const genres = useMemo(() => ['All', ...new Set(songs.map((s) => s.genre))].sort((a, b) => (a === 'All' ? -1 : a.localeCompare(b))), [songs])
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return songs.filter((s) =>
      (genre === 'All' || s.genre === genre) &&
      (!q || s.title.toLowerCase().includes(q) || s.artist.toLowerCase().includes(q)))
  }, [songs, query, genre])

  // ---- playlist actions ----
  const update = (id, fn) => setPlaylists((all) => all.map((p) => (p.id === id ? fn(p) : p)))
  const createPlaylist = (name) => {
    const p = { id: uid(), name, songIds: [] }
    setPlaylists((all) => [...all, p]); setActiveId(p.id); setModal(null); setTab('playlists')
  }
  const renamePlaylist = (name) => { update(modal.playlist.id, (p) => ({ ...p, name })); setModal(null) }
  const deletePlaylist = () => {
    const id = modal.playlist.id
    setPlaylists((all) => all.filter((p) => p.id !== id))
    if (activeId === id) setActiveId(null)
    setModal(null)
  }
  const addSong = (song) => active && !active.songIds.includes(song.id) &&
    update(active.id, (p) => ({ ...p, songIds: [...p.songIds, song.id] }))
  const removeSong = (id) => update(active.id, (p) => ({ ...p, songIds: p.songIds.filter((s) => s !== id) }))
  const move = (from, to) => {
    if (to < 0 || to >= active.songIds.length || from === to) return
    update(active.id, (p) => {
      const ids = [...p.songIds]
      ids.splice(to, 0, ids.splice(from, 1)[0])
      return { ...p, songIds: ids }
    })
  }

  const isCurrent = (s) => player.current?.id === s.id
  const toggleOrPlay = (song, list) => (isCurrent(song) ? player.toggle() : player.play(song, list))

  return (
    <div className="min-h-screen pb-28">
      <header className="mx-auto flex max-w-6xl items-center gap-3 px-4 pb-3 pt-6">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-accent text-white">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="3" className="fill-accent-tint" /></svg>
          </span>
          <h1 className="truncate text-2xl font-bold tracking-tight">Playlist Manager</h1>
        </div>
        <Button
          variant="secondary"
          size="sm"
          icon={theme === 'light' ? 'moon' : 'sun'}
          className="ml-auto"
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          aria-pressed={theme === 'dark'}
        >
          {theme === 'light' ? 'Dark mode' : 'Light mode'}
        </Button>
      </header>

      {/* Tabs for mobile + tablet; both panes are visible side by side from lg */}
      <nav className="mx-auto mt-2 flex max-w-6xl gap-2 px-4 lg:hidden" aria-label="Sections">
        {[['library', 'Library'], ['playlists', `Playlists (${playlists.length})`]].map(([key, label]) => (
          <button key={key} onClick={() => setTab(key)} aria-pressed={tab === key}
            className={`h-10 flex-1 rounded-full text-sm font-medium ${tab === key ? 'bg-accent text-white' : 'bg-paper-card text-ink-soft'}`}>
            {label}
          </button>
        ))}
      </nav>

      <main className="mx-auto mt-4 grid max-w-6xl gap-4 px-4 lg:grid-cols-2">
        {/* ---------- Song library ---------- */}
        <Panel className={`${tab === 'library' ? '' : 'hidden'} lg:block lg:self-start`}>
          <h2 className="mb-3 text-lg font-bold">Song library</h2>
          <div className="mb-3 grid gap-2 sm:grid-cols-[1fr_auto]">
            <Input aria-label="Search songs" type="search" placeholder="Search title or artist" value={query} onChange={(e) => setQuery(e.target.value)} />
            <select aria-label="Filter by genre" value={genre} onChange={(e) => setGenre(e.target.value)}
              className="h-10 rounded-xl border border-paper-line bg-paper-card px-3 text-sm">
              {genres.map((g) => <option key={g}>{g}</option>)}
            </select>
          </div>
          <p className="mb-2 rounded-xl bg-paper px-3 py-2 text-sm text-ink-soft">
            {active ? <>Adding to <b className="text-ink">{active.name}</b></> : 'Select or create a playlist to start adding songs.'}
          </p>

          {status === 'loading' && (
            <ul className="space-y-2" aria-busy="true" aria-label="Loading songs">
              {Array.from({ length: 6 }, (_, i) => <li key={i} className="h-14 animate-pulse rounded-2xl bg-paper" />)}
            </ul>
          )}
          {status === 'error' && (
            <EmptyState icon="x" title="Couldn't load songs" text="Check your connection and try again.">
              <Button onClick={load}>Retry</Button>
            </EmptyState>
          )}
          {status === 'ready' && filtered.length === 0 && (
            <EmptyState icon="search" title="No songs found" text="Try a different search or genre.">
              <Button variant="secondary" onClick={() => { setQuery(''); setGenre('All') }}>Clear filters</Button>
            </EmptyState>
          )}
          {status === 'ready' && filtered.length > 0 && (
            <ul className="space-y-1">
              {filtered.map((song) => {
                const added = !!active?.songIds.includes(song.id)
                return (
                  <SongRow key={song.id} song={song} isCurrent={isCurrent(song)} isPlaying={player.playing}
                    onPlay={() => toggleOrPlay(song, filtered)}
                    actions={
                      <Button size="sm" variant={added ? 'ghost' : 'secondary'} icon={added ? 'check' : 'plus'}
                        disabled={!active || added} onClick={() => addSong(song)}
                        aria-label={`${added ? 'Already added' : 'Add'} ${song.title}`}>
                        <span className="hidden sm:inline">{added ? 'Added' : 'Add'}</span>
                      </Button>
                    } />
                )
              })}
            </ul>
          )}
        </Panel>

        {/* ---------- Playlists ---------- */}
        <div className={`${tab === 'playlists' ? '' : 'hidden'} space-y-4 lg:block lg:self-start`}>
          <Panel>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-bold">Your playlists</h2>
              <Button size="sm" icon="plus" onClick={() => setModal({ type: 'create' })}>New playlist</Button>
            </div>
            {playlists.length === 0 ? (
              <EmptyState title="No playlists yet" text="Create your first playlist, then add songs from the library.">
                <Button onClick={() => setModal({ type: 'create' })}>Create playlist</Button>
              </EmptyState>
            ) : (
              <div className="grid gap-2 sm:grid-cols-2">
                {playlists.map((p) => (
                  <PlaylistCard key={p.id} playlist={p} songs={songsOf(p)} active={p.id === activeId}
                    onSelect={() => setActiveId(p.id)}
                    onRename={() => setModal({ type: 'rename', playlist: p })}
                    onDelete={() => setModal({ type: 'delete', playlist: p })} />
                ))}
              </div>
            )}
          </Panel>

          {active && (
            <Panel>
              <div className="mb-3">
                <h2 className="truncate text-lg font-bold">{active.name}</h2>
                <p className="text-sm text-ink-soft">{playlistSummary(activeSongs)}</p>
              </div>
              {activeSongs.length === 0 ? (
                <EmptyState title="This playlist is empty" text="Add songs from the library. They'll show up here.">
                  <Button variant="secondary" className="lg:hidden" onClick={() => setTab('library')}>Browse library</Button>
                </EmptyState>
              ) : (
                <ul className="space-y-1">
                  {activeSongs.map((song, i) => (
                    <SongRow key={song.id} song={song} isCurrent={isCurrent(song)} isPlaying={player.playing}
                      onPlay={() => toggleOrPlay(song, activeSongs)}
                      draggable
                      dragProps={{
                        onDragStart: () => setDragFrom(i),
                        onDragOver: (e) => e.preventDefault(),
                        onDrop: () => { move(dragFrom, i); setDragFrom(null) },
                        onDragEnd: () => setDragFrom(null),
                      }}
                      actions={<>
                        <Button variant="ghost" size="icon" icon="up" disabled={i === 0} onClick={() => move(i, i - 1)} aria-label={`Move ${song.title} up`} />
                        <Button variant="ghost" size="icon" icon="down" disabled={i === activeSongs.length - 1} onClick={() => move(i, i + 1)} aria-label={`Move ${song.title} down`} />
                        <Button variant="ghost" size="icon" icon="trash" onClick={() => removeSong(song.id)} aria-label={`Remove ${song.title}`} />
                      </>} />
                  ))}
                </ul>
              )}
            </Panel>
          )}
        </div>
      </main>

      <PlayerBar song={player.current} playing={player.playing} elapsed={player.elapsed}
        onToggle={player.toggle} onNext={player.next} onPrev={player.prev} />

      {modal?.type === 'create' && (
        <PlaylistFormModal title="New playlist" existing={playlists.map((p) => p.name)}
          onSubmit={createPlaylist} onClose={() => setModal(null)} />
      )}
      {modal?.type === 'rename' && (
        <PlaylistFormModal title="Rename playlist" initial={modal.playlist.name}
          existing={playlists.filter((p) => p.id !== modal.playlist.id).map((p) => p.name)}
          onSubmit={renamePlaylist} onClose={() => setModal(null)} />
      )}
      {modal?.type === 'delete' && (
        <Modal title="Delete playlist?" onClose={() => setModal(null)}>
          <p className="text-sm text-ink-soft">“{modal.playlist.name}” will be removed. The songs stay in your library.</p>
          <div className="mt-5 flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setModal(null)}>Cancel</Button>
            <Button variant="danger" onClick={deletePlaylist}>Delete</Button>
          </div>
        </Modal>
      )}
    </div>
  )
}
