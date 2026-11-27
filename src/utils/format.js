export const formatDuration = (sec) =>
  `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`

export const playlistSummary = (songs) => {
  const n = songs.length
  const total = songs.reduce((sum, s) => sum + s.duration, 0)
  const mins = n ? Math.max(1, Math.round(total / 60)) : 0
  return `${n} ${n === 1 ? 'song' : 'songs'} · ${mins} min`
}

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
