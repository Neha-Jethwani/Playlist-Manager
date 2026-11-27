import { useCallback, useEffect, useState } from 'react'

// Simulated player: no real audio, just a queue, a play state and a ticking timer.
export default function usePlayer() {
  const [queue, setQueue] = useState([])
  const [index, setIndex] = useState(-1)
  const [playing, setPlaying] = useState(false)
  const [elapsed, setElapsed] = useState(0)

  const current = queue[index] ?? null

  const goTo = useCallback((i) => {
    setIndex(i)
    setElapsed(0)
    setPlaying(true)
  }, [])

  const next = useCallback(() => {
    if (!queue.length) return
    goTo((index + 1) % queue.length)
  }, [queue, index, goTo])

  const prev = useCallback(() => {
    if (!queue.length) return
    if (elapsed > 3) return setElapsed(0)
    goTo((index - 1 + queue.length) % queue.length)
  }, [queue, index, elapsed, goTo])

  const play = useCallback((song, list) => {
    const i = list.findIndex((s) => s.id === song.id)
    setQueue(list)
    goTo(i)
  }, [goTo])

  const toggle = useCallback(() => {
    if (current) setPlaying((p) => !p)
  }, [current])

  useEffect(() => {
    if (!playing || !current) return
    const t = setInterval(() => setElapsed((e) => e + 1), 1000)
    return () => clearInterval(t)
  }, [playing, current])

  useEffect(() => {
    if (current && elapsed >= current.duration) next()
  }, [elapsed, current, next])

  return { current, playing, elapsed, play, toggle, next, prev }
}
