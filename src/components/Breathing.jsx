import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Play, Pause, RotateCcw, LogOut, Repeat, Wind, ShieldCheck } from 'lucide-react'
import { BREATH_PATTERNS, BREATH_DURATIONS } from '../data'
import { useTimer, fmt, breathState } from '../hooks/useTimer'
import { BreathOrb, Button, CloseButton, Overlay, ProgressBar, SectionHeading, calm } from './ui'

const GUIDE = {
  Inhale: 'Breathe in gently — only as much as feels comfortable.',
  Exhale: 'Let the breath go slowly. No rush at all.',
  Rest: 'Breathe however feels natural. Just rest here.',
  Pause: "A comfortable pause. Skip it whenever you'd like.",
}
const durLabel = (s) => (s < 60 ? `${s} sec` : `${s / 60} min`)

function Chips({ options, value, onChange, render, label }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap justify-center gap-2">
      {options.map((o) => (
        <button key={o} role="radio" aria-checked={value === o} onClick={() => onChange(o)}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-500 ${value === o ? 'bg-sky-deep text-white shadow-md' : 'glass text-ink-soft hover:text-ink'}`}>
          {render(o)}
        </button>
      ))}
    </div>
  )
}

export function BreathingSession({ initialDuration = 30, onClose }) {
  const [duration, setDuration] = useState(initialDuration)
  const [pace, setPace] = useState('classic')
  const t = useTimer(duration)
  const phases = BREATH_PATTERNS[pace].phases
  const b = breathState(t.elapsed, phases)
  const active = t.status === 'running' || t.status === 'paused'
  const done = t.status === 'done'

  return (
    <Overlay label="Breathing exercise" onClose={onClose}
      className="bg-linear-to-b from-[#bfe3fb] via-[#e3f2fd] to-white dark:from-[#111c33] dark:via-[#1a2a4a] dark:to-[#22355a]">
      <CloseButton onClick={onClose} label="Exit breathing exercise" />
      <div className="mx-auto flex min-h-full max-w-xl flex-col items-center justify-center gap-7 px-5 py-16 text-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-sky-deep">Breathing space</p>
          <p className="mt-1 text-sm text-ink-soft">Total session · {fmt(duration)}</p>
        </div>

        <BreathOrb level={active ? b.level : done ? 0.5 : 0.15} glow={!active || b.name === 'Rest'}>
          <AnimatePresence mode="wait">
            <motion.div key={done ? 'done' : active ? b.name : 'ready'} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
              <p className="font-display text-3xl font-light uppercase tracking-[0.2em] text-ink sm:text-4xl" aria-live="polite">
                {done ? 'Complete' : active ? b.name : 'Ready'}
              </p>
              {active && <p className="mt-1 text-sm font-semibold text-ink-soft">{Math.ceil(b.left)}</p>}
            </motion.div>
          </AnimatePresence>
        </BreathOrb>

        <AnimatePresence mode="wait">
          {done ? (
            <motion.div key="done" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={calm} className="space-y-6">
              <p className="font-display text-2xl font-light italic text-ink sm:text-3xl">Well done. Take a moment to notice how you feel.</p>
              <div className="flex flex-wrap justify-center gap-3">
                <Button onClick={t.restart}><Repeat size={16} /> Repeat</Button>
                <Button variant="soft" onClick={t.reset}>Change length</Button>
                <Button variant="ghost" onClick={onClose}><LogOut size={16} /> Exit</Button>
              </div>
            </motion.div>
          ) : active ? (
            <motion.div key="run" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={calm} className="w-full space-y-5">
              <p className="min-h-12 text-ink-soft">{GUIDE[b.name]}</p>
              <div className="flex items-baseline justify-center gap-3">
                <span className="font-display text-5xl font-light tabular-nums text-ink">{fmt(t.remaining)}</span>
                <span className="text-sm text-ink-soft">remaining</span>
              </div>
              <ProgressBar progress={t.progress} label="Session progress" />
              <div className="flex flex-wrap justify-center gap-3">
                {t.status === 'running'
                  ? <Button onClick={t.pause}><Pause size={16} /> Pause</Button>
                  : <Button onClick={t.resume}><Play size={16} /> Resume</Button>}
                <Button variant="soft" onClick={t.restart}><RotateCcw size={16} /> Restart</Button>
                <Button variant="ghost" onClick={onClose}><LogOut size={16} /> Exit</Button>
              </div>
            </motion.div>
          ) : (
            <motion.div key="setup" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={calm} className="w-full space-y-5">
              <Chips label="Session length" options={BREATH_DURATIONS} value={duration} onChange={setDuration} render={durLabel} />
              <Chips label="Breathing pace" options={Object.keys(BREATH_PATTERNS)} value={pace} onChange={setPace} render={(k) => BREATH_PATTERNS[k].label} />
              <Button onClick={t.start} className="px-10 py-4 text-base"><Play size={18} /> Start</Button>
              <p className="mx-auto flex max-w-sm items-start gap-2 text-left text-xs leading-relaxed text-ink-soft">
                <ShieldCheck size={16} className="mt-0.5 shrink-0 text-sky-deep" />
                Breathe comfortably — never force a deep breath or hold it. If you feel dizzy or uneasy, simply stop and breathe normally.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Overlay>
  )
}

/** On-page feature block that launches the full breathing session. */
export function BreathingFeature({ onStart }) {
  const [duration, setDuration] = useState(30)
  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={calm}
      className="glass mx-auto mb-20 grid max-w-5xl items-center gap-10 overflow-hidden rounded-[2.5rem] p-8 sm:p-12 md:grid-cols-[1fr_auto]">
      <div>
        <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-sky-deep"><Wind size={14} /> The main practice</p>
        <h3 className="font-display text-3xl font-light leading-tight text-ink sm:text-4xl">Breathe with the circle</h3>
        <p className="mt-4 max-w-md leading-relaxed text-ink-soft">
          Ten seconds in as the circle grows, ten seconds out as it softens, then ten seconds of easy rest. Choose a longer session whenever you need more time.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Chips label="Session length" options={BREATH_DURATIONS} value={duration} onChange={setDuration} render={durLabel} />
        </div>
        <Button className="mt-6 px-8 py-3.5 text-base" onClick={() => onStart({ kind: 'breathing', duration })}>
          <Play size={18} /> Begin {durLabel(duration)} session
        </Button>
      </div>
      <div className="mx-auto">
        <div className="relative grid h-56 w-56 place-items-center">
          <motion.div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff,var(--color-sky))] shadow-[0_0_60px_var(--color-sky)]"
            animate={{ scale: [0.6, 1, 0.6, 0.6] }} transition={{ duration: 12, times: [0, 0.42, 0.84, 1], repeat: Infinity, ease: 'easeInOut' }} />
          <span className="relative font-display text-lg italic text-ink">breathe</span>
        </div>
      </div>
    </motion.div>
  )
}

const RESET_LINES = [
  "You're safe here. Nothing else needs you right now.",
  'Let your shoulders drop away from your ears.',
  'Unclench your jaw. Soften your hands.',
  'Notice your feet resting on the ground.',
  'Each breath out lets go of a little more.',
  'Almost there. Stay with this calm.',
]

/** Distraction-free 60-second reset. */
export function ResetOverlay({ onClose }) {
  const t = useTimer(60, { autoStart: true })
  const b = breathState(t.elapsed, BREATH_PATTERNS.light.phases)
  const done = t.status === 'done'
  const line = RESET_LINES[Math.min(RESET_LINES.length - 1, Math.floor(t.elapsed / 10))]

  return (
    <Overlay label="One-minute calm reset" onClose={onClose} style={{ background: 'linear-gradient(180deg,#a9d8f7 0%,#cfe9fb 50%,#eef7ff 100%)' }}>
      <button onClick={onClose} className="absolute right-5 top-5 rounded-full px-4 py-2 text-sm font-semibold text-[#3a5f7d]/70 transition-colors hover:bg-white/40 hover:text-[#24445f]">
        Leave
      </button>
      <div className="flex min-h-full flex-col items-center justify-center gap-10 px-6 py-16 text-center text-[#24445f]">
        <BreathOrb level={done ? 0.5 : b.level} glow={done} color="#9ad5f8">
          <p className="font-display text-2xl font-light tracking-wide" aria-live="polite">
            {done ? 'Welcome back' : b.name === 'Inhale' ? 'Breathe in' : 'Breathe out'}
          </p>
        </BreathOrb>
        <AnimatePresence mode="wait">
          <motion.p key={done ? 'done' : line} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 1.2 }}
            className="max-w-md font-display text-2xl font-light italic leading-snug sm:text-3xl">
            {done ? 'Take your time. You can return whenever you are ready.' : line}
          </motion.p>
        </AnimatePresence>
        {done ? (
          <div className="flex gap-3">
            <button onClick={t.restart} className="rounded-full bg-white/70 px-6 py-3 font-semibold shadow-sm transition hover:bg-white">Another minute</button>
            <button onClick={onClose} className="rounded-full px-6 py-3 font-semibold text-[#3a5f7d] transition hover:bg-white/40">Return</button>
          </div>
        ) : (
          <div className="flex items-center gap-4 text-sm text-[#3a5f7d]">
            <span className="tabular-nums">{fmt(t.remaining)}</span>
            <button onClick={t.status === 'running' ? t.pause : t.resume} aria-label={t.status === 'running' ? 'Pause' : 'Resume'}
              className="grid h-10 w-10 place-items-center rounded-full bg-white/50 transition hover:bg-white/80">
              {t.status === 'running' ? <Pause size={16} /> : <Play size={16} />}
            </button>
          </div>
        )}
      </div>
    </Overlay>
  )
}
