import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Play, Pause, RotateCcw, Clock, LogOut, Headphones } from 'lucide-react'
import { MEDITATIONS, DURATION_OPTIONS } from '../data'
import { useTimer, fmt } from '../hooks/useTimer'
import { BreathOrb, Button, CloseButton, Overlay, ProgressRing, SectionHeading, SoundControls, calm } from './ui'

export function MeditationPlayer({ medId, onClose, amb }) {
  const med = MEDITATIONS.find((m) => m.id === medId) || MEDITATIONS[0]
  const [minutes, setMinutes] = useState(med.minutes)
  const t = useTimer(minutes * 60)
  const started = t.status !== 'idle'
  const done = t.status === 'done'
  const line = med.guide[Math.min(med.guide.length - 1, Math.floor(t.progress * med.guide.length))]
  // slow 12s "breathing" of the visual, purely decorative
  const level = (Math.sin((t.elapsed / 12) * Math.PI * 2 - Math.PI / 2) + 1) / 2

  return (
    <Overlay label={med.title} onClose={onClose} style={{ background: med.bg }}>
      <div className="pointer-events-none absolute inset-0 bg-[#0d1629]/0 transition-colors duration-1000 dark:bg-[#0d1629]/55" />
      <CloseButton onClick={onClose} label="Close meditation" />
      <div className="relative mx-auto flex min-h-full max-w-xl flex-col items-center justify-center gap-8 px-5 py-16 text-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-sky-deep">Guided meditation</p>
          <h2 className="mt-2 font-display text-3xl font-light text-ink sm:text-4xl">{med.title}</h2>
        </div>

        <BreathOrb level={started && !done ? level : 0.3} glow={!started || done} color={med.orb} size="min(60vw, 260px)" />

        <div className="grid min-h-20 place-items-center">
          <AnimatePresence mode="wait">
            <motion.p key={done ? 'done' : started ? line : 'intro'} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 1.4 }}
              className="max-w-md font-display text-2xl font-light italic leading-snug text-ink" aria-live="polite">
              {done ? 'Well done. Take a moment to notice how you feel.' : started ? line : med.blurb}
            </motion.p>
          </AnimatePresence>
        </div>

        {!started && (
          <div className="space-y-3">
            <p className="text-sm font-semibold text-ink-soft">Choose your duration</p>
            <div role="radiogroup" aria-label="Duration" className="flex flex-wrap justify-center gap-2">
              {DURATION_OPTIONS.map((m) => (
                <button key={m} role="radio" aria-checked={minutes === m} onClick={() => setMinutes(m)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-500 ${minutes === m ? 'bg-sky-deep text-white shadow-md' : 'glass text-ink-soft hover:text-ink'}`}>
                  {m} min
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-4">
          <ProgressRing progress={t.progress} size={72}>{fmt(t.remaining)}</ProgressRing>
          {done ? (
            <>
              <Button onClick={t.restart}><RotateCcw size={16} /> Again</Button>
              <Button variant="ghost" onClick={onClose}><LogOut size={16} /> Close</Button>
            </>
          ) : t.status === 'running' ? (
            <Button onClick={t.pause}><Pause size={16} /> Pause</Button>
          ) : (
            <Button onClick={started ? t.resume : t.start}><Play size={16} /> {started ? 'Resume' : 'Begin'}</Button>
          )}
          {t.status === 'paused' && <Button variant="soft" onClick={t.restart}><RotateCcw size={16} /> Restart</Button>}
        </div>

        <div className="space-y-2">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-soft"><Headphones size={14} /> Optional ambient sound</p>
          <SoundControls amb={amb} />
        </div>
      </div>
    </Overlay>
  )
}

export default function Meditation({ onStart }) {
  return (
    <section id="meditation" className="px-5 py-24 sm:px-8">
      <SectionHeading eyebrow="Meditation & mindfulness" title="Find Your Moment of Peace">
        Short guided sessions with soft visuals and optional ambient sound. Pick a moment that fits your day.
      </SectionHeading>
      <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {MEDITATIONS.map((m, i) => {
          const Icon = m.icon
          return (
            <motion.button key={m.id} onClick={() => onStart({ kind: 'meditation', medId: m.id })}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ ...calm, delay: (i % 3) * 0.08 }}
              whileHover={{ y: -5 }}
              className="group relative overflow-hidden rounded-[2rem] border border-edge p-7 text-left shadow-[0_10px_40px_-14px_rgb(61_120_170/0.35)]"
              style={{ background: m.bg }}>
              <div className="pointer-events-none absolute inset-0 bg-[#0d1629]/0 dark:bg-[#0d1629]/45" />
              <div className="anim-pulse pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full blur-2xl transition-transform duration-1000 group-hover:scale-125" style={{ background: m.orb }} />
              <div className="relative">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/70 text-[#3d6f96] dark:bg-white/15 dark:text-ink"><Icon size={22} strokeWidth={1.7} /></span>
                <h3 className="mt-10 font-display text-2xl font-light text-ink">{m.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{m.blurb}</p>
                <div className="mt-6 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-soft"><Clock size={13} /> {m.minutes} min</span>
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-white/80 text-sky-deep shadow-sm transition-transform duration-700 group-hover:scale-110 dark:bg-white/15">
                    <Play size={16} className="ml-0.5" />
                  </span>
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>
    </section>
  )
}
