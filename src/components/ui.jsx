import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { X, Volume2, VolumeX, Play, Pause } from 'lucide-react'
import { SOUNDS } from '../hooks/useAmbient'

const calm = { duration: 0.9, ease: [0.22, 1, 0.36, 1] }
export { calm }

export function Button({ variant = 'primary', className = '', children, ...props }) {
  const styles = {
    primary: 'bg-linear-to-br from-sky to-sky-deep text-white shadow-[0_10px_30px_-10px_rgb(61_155_216/0.7)] hover:shadow-[0_14px_36px_-10px_rgb(61_155_216/0.8)]',
    soft: 'glass text-ink hover:bg-white/70 dark:hover:bg-white/10',
    ghost: 'text-ink-soft hover:text-ink hover:bg-white/40 dark:hover:bg-white/10',
  }
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.4 }}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-[background,box-shadow,color] duration-500 disabled:opacity-50 disabled:pointer-events-none ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
}

export function SectionHeading({ eyebrow, title, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={calm}
      className="mx-auto mb-12 max-w-2xl text-center"
    >
      {eyebrow && <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-sky-deep">{eyebrow}</p>}
      <h2 className="font-display text-4xl font-light leading-tight text-ink sm:text-5xl">{title}</h2>
      {children && <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">{children}</p>}
    </motion.div>
  )
}

/** Accessible full-screen layer: Esc closes, scroll is locked, focus moves inside and returns after. */
export function Overlay({ label, onClose, children, className = '', style }) {
  const ref = useRef(null)
  useEffect(() => {
    const prev = document.activeElement
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    ref.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      prev?.focus?.({ preventScroll: true })
    }
  }, [onClose])
  return (
    <motion.div
      ref={ref}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
      className={`fixed inset-0 z-50 overflow-y-auto outline-none ${className}`}
      style={style}
    >
      {children}
    </motion.div>
  )
}

export function CloseButton({ onClick, label = 'Close' }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full text-ink-soft transition-colors duration-500 hover:bg-white/50 hover:text-ink dark:hover:bg-white/10 sm:right-6 sm:top-6"
    >
      <X size={20} />
    </button>
  )
}

/** The breathing orb. level 0..1 drives size directly so it is always in sync with the timer. */
export function BreathOrb({ level = 0, glow = false, color = '#8fd0f7', size = 'min(72vw, 340px)', children }) {
  const scale = 0.55 + 0.45 * level
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <div className="absolute inset-0 rounded-full opacity-40 blur-2xl" style={{ background: color, transform: `scale(${scale * 1.1})` }} />
      <div className="absolute inset-0 rounded-full border border-white/60 dark:border-white/15" />
      <div className="absolute inset-[12%] rounded-full border border-white/40 dark:border-white/10" />
      <div
        className={`absolute inset-0 rounded-full ${glow ? 'anim-pulse' : ''}`}
        style={{
          transform: `scale(${scale})`,
          background: `radial-gradient(circle at 35% 30%, #ffffff 0%, ${color} 55%, ${color}cc 100%)`,
          boxShadow: `0 0 ${40 + level * 60}px ${color}aa, inset 0 -12px 40px rgb(255 255 255 / 0.5)`,
        }}
      />
      <div className="relative z-10 text-center">{children}</div>
    </div>
  )
}

export function ProgressRing({ progress, size = 56, stroke = 4, children }) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--color-sky-deep)" strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (1 - progress)} />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-xs font-bold">{children}</div>
    </div>
  )
}

export function ProgressBar({ progress, label = 'Progress' }) {
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink/10" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
      <div className="h-full rounded-full bg-linear-to-r from-sky to-lav" style={{ width: `${progress * 100}%` }} />
    </div>
  )
}

export function SoundControls({ amb, compact = false }) {
  return (
    <div className={`glass flex flex-wrap items-center gap-2 rounded-2xl p-2 ${compact ? '' : 'sm:gap-3 sm:p-3'}`}>
      <button onClick={amb.toggle} aria-label={amb.playing ? 'Stop ambient sound' : 'Play ambient sound'}
        className="grid h-9 w-9 place-items-center rounded-full bg-sky/20 text-sky-deep transition-colors hover:bg-sky/30">
        {amb.playing ? <Pause size={16} /> : <Play size={16} />}
      </button>
      <div className="flex gap-1" role="radiogroup" aria-label="Ambient sound">
        {SOUNDS.map((s) => (
          <button key={s.id} role="radio" aria-checked={amb.sound === s.id} onClick={() => amb.setSound(s.id)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors duration-500 ${amb.sound === s.id ? 'bg-sky/25 text-ink' : 'text-ink-soft hover:text-ink'}`}>
            {s.label}
          </button>
        ))}
      </div>
      <button onClick={() => amb.setMuted(!amb.muted)} aria-label={amb.muted ? 'Unmute' : 'Mute'} className="grid h-9 w-9 place-items-center rounded-full text-ink-soft hover:text-ink">
        {amb.muted || amb.volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
      </button>
      <input type="range" min="0" max="1" step="0.01" value={amb.volume} onChange={(e) => amb.setVolume(+e.target.value)} aria-label="Volume" className="w-24" />
    </div>
  )
}
