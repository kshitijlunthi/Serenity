import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Drift-free countdown. Elapsed time is measured from performance.now(),
 * so pausing, tab switching and frame drops never desync the visuals.
 * status: idle | running | paused | done
 */
export function useTimer(duration, { onComplete, autoStart = false } = {}) {
  const [elapsed, setElapsed] = useState(0)
  const [status, setStatus] = useState('idle')
  const startRef = useRef(0)
  const accRef = useRef(0)
  const rafRef = useRef(0)
  const durRef = useRef(duration)
  const doneRef = useRef(onComplete)
  durRef.current = duration
  doneRef.current = onComplete

  const tick = useCallback(() => {
    const e = accRef.current + (performance.now() - startRef.current) / 1000
    if (e >= durRef.current) {
      accRef.current = durRef.current
      setElapsed(durRef.current)
      setStatus('done')
      doneRef.current?.()
      return
    }
    setElapsed(e)
    rafRef.current = requestAnimationFrame(tick)
  }, [])

  const run = useCallback(() => {
    cancelAnimationFrame(rafRef.current)
    startRef.current = performance.now()
    setStatus('running')
    rafRef.current = requestAnimationFrame(tick)
  }, [tick])

  const start = useCallback(() => { accRef.current = 0; setElapsed(0); run() }, [run])

  const pause = useCallback(() => {
    cancelAnimationFrame(rafRef.current)
    accRef.current += (performance.now() - startRef.current) / 1000
    setElapsed(accRef.current)
    setStatus('paused')
  }, [])

  const reset = useCallback(() => {
    cancelAnimationFrame(rafRef.current)
    accRef.current = 0
    setElapsed(0)
    setStatus('idle')
  }, [])

  useEffect(() => {
    if (autoStart) start()
    return () => cancelAnimationFrame(rafRef.current)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return {
    elapsed,
    remaining: Math.max(0, duration - elapsed),
    progress: duration ? Math.min(1, elapsed / duration) : 0,
    status,
    start,
    pause,
    resume: run,
    restart: start,
    reset,
  }
}

export const fmt = (s) => {
  const t = Math.ceil(Math.max(0, s))
  return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`
}

const ease = (f) => (1 - Math.cos(Math.PI * f)) / 2

/** Where we are in a breathing pattern: phase name, seconds left in it, and orb level 0..1 */
export function breathState(elapsed, phases) {
  const cycle = phases.reduce((a, p) => a + p.dur, 0)
  let t = elapsed % cycle
  let level = 0
  for (const p of phases) {
    if (t < p.dur) {
      const f = t / p.dur
      if (p.level === 'up') level = ease(f)
      else if (p.level === 'down') level = 1 - ease(f)
      return { name: p.name, left: p.dur - t, level, f }
    }
    t -= p.dur
    level = p.level === 'up' ? 1 : p.level === 'down' ? 0 : level
  }
  return { name: phases[0].name, left: phases[0].dur, level: 0, f: 0 }
}
