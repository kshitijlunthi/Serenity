import { useCallback, useEffect, useRef, useState } from 'react'

export const SOUNDS = [
  { id: 'rain', label: 'Rain' },
  { id: 'stream', label: 'Flowing water' },
  { id: 'ocean', label: 'Ocean' },
  { id: 'pad', label: 'Warm tone' },
]

function noiseBuffer(ctx, type) {
  const len = ctx.sampleRate * 4
  const buf = ctx.createBuffer(1, len, ctx.sampleRate)
  const d = buf.getChannelData(0)
  let last = 0, b0 = 0, b1 = 0, b2 = 0
  for (let i = 0; i < len; i++) {
    const w = Math.random() * 2 - 1
    if (type === 'brown') { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5 }
    else { b0 = 0.997 * b0 + w * 0.029591; b1 = 0.985 * b1 + w * 0.032534; b2 = 0.95 * b2 + w * 0.048056; d[i] = (b0 + b1 + b2 + w * 0.05) * 0.9 }
  }
  return buf
}

/** Generated ambient soundscapes via Web Audio. Never starts until the user presses play. */
export function useAmbient() {
  const ctxRef = useRef(null)
  const masterRef = useRef(null)
  const nodesRef = useRef([])
  const [sound, setSound] = useState('rain')
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(0.5)
  const [muted, setMuted] = useState(false)

  const dropsRef = useRef(0)

  const stopNodes = () => {
    clearTimeout(dropsRef.current)
    nodesRef.current.forEach((n) => { try { n.stop?.() } catch { /* already stopped */ } n.disconnect() })
    nodesRef.current = []
  }

  const build = useCallback((id) => {
    const ctx = ctxRef.current
    const out = masterRef.current
    stopNodes()
    const keep = (...n) => nodesRef.current.push(...n)
    if (id === 'rain' || id === 'ocean') {
      const src = ctx.createBufferSource()
      src.buffer = noiseBuffer(ctx, id === 'ocean' ? 'brown' : 'pink')
      src.loop = true
      const filter = ctx.createBiquadFilter()
      filter.type = 'lowpass'
      filter.frequency.value = id === 'ocean' ? 600 : 2400
      const g = ctx.createGain()
      g.gain.value = id === 'ocean' ? 0.55 : 0.35
      src.connect(filter).connect(g).connect(out)
      keep(src, filter, g)
      if (id === 'ocean') {
        const lfo = ctx.createOscillator(); lfo.frequency.value = 0.09
        const depth = ctx.createGain(); depth.gain.value = 0.35
        lfo.connect(depth).connect(g.gain); lfo.start()
        keep(lfo, depth)
      }
      src.start()
      if (id === 'rain') {
        // soft individual raindrops on top of the steady rain bed
        const dropBuf = noiseBuffer(ctx, 'pink')
        const drop = () => {
          const s = ctx.createBufferSource(); s.buffer = dropBuf
          const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2500 + Math.random() * 3000; bp.Q.value = 4
          const eg = ctx.createGain(); const now = ctx.currentTime
          eg.gain.setValueAtTime(0.04 + Math.random() * 0.08, now)
          eg.gain.exponentialRampToValueAtTime(0.0001, now + 0.04 + Math.random() * 0.05)
          s.connect(bp).connect(eg).connect(out)
          s.start(now, Math.random() * 3, 0.1)
          dropsRef.current = setTimeout(drop, 40 + Math.random() * 160)
        }
        drop()
      }
    } else if (id === 'stream') {
      // babbling water: noise through a slowly wandering band-pass, plus a bright trickle layer
      const src = ctx.createBufferSource(); src.buffer = noiseBuffer(ctx, 'pink'); src.loop = true
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 900; bp.Q.value = 0.9
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.23
      const depth = ctx.createGain(); depth.gain.value = 350
      lfo.connect(depth).connect(bp.frequency)
      const g = ctx.createGain(); g.gain.value = 0.7
      const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 3000
      const lfo2 = ctx.createOscillator(); lfo2.frequency.value = 1.7
      const g2 = ctx.createGain(); g2.gain.value = 0.06
      const depth2 = ctx.createGain(); depth2.gain.value = 0.05
      lfo2.connect(depth2).connect(g2.gain)
      src.connect(bp).connect(g).connect(out)
      src.connect(hp).connect(g2).connect(out)
      src.start(); lfo.start(); lfo2.start()
      keep(src, bp, lfo, depth, g, hp, lfo2, g2, depth2)
    } else {
      ;[110, 164.81, 220, 277.18].forEach((f, i) => {
        const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f; o.detune.value = (i - 1.5) * 4
        const g = ctx.createGain(); g.gain.value = 0.06
        const lfo = ctx.createOscillator(); lfo.frequency.value = 0.05 + i * 0.03
        const depth = ctx.createGain(); depth.gain.value = 0.03
        lfo.connect(depth).connect(g.gain)
        o.connect(g).connect(out); o.start(); lfo.start()
        keep(o, g, lfo, depth)
      })
    }
  }, [])

  const play = useCallback(async (pick) => {
    const id = typeof pick === 'string' ? pick : sound
    if (id !== sound) setSound(id)
    if (!ctxRef.current) {
      const ctx = new (window.AudioContext || window.webkitAudioContext)()
      const master = ctx.createGain()
      master.gain.value = 0
      master.connect(ctx.destination)
      ctxRef.current = ctx; masterRef.current = master
    }
    await ctxRef.current.resume()
    build(id)
    setPlaying(true)
  }, [build, sound])

  const stop = useCallback(() => {
    const ctx = ctxRef.current
    if (!ctx) return
    masterRef.current.gain.setTargetAtTime(0, ctx.currentTime, 0.4)
    setTimeout(stopNodes, 1500)
    setPlaying(false)
  }, [])

  // Fade volume / mute smoothly
  useEffect(() => {
    const ctx = ctxRef.current
    if (!ctx || !playing) return
    masterRef.current.gain.setTargetAtTime(muted ? 0 : volume * 0.8, ctx.currentTime, 0.5)
  }, [volume, muted, playing])

  // Switch soundscape while playing
  useEffect(() => { if (playing) build(sound) }, [sound]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => () => { stopNodes(); ctxRef.current?.close() }, [])

  return { sound, setSound, playing, play, toggle: playing ? stop : play, stop, volume, setVolume, muted, setMuted }
}
