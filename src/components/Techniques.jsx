import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Play, Pause, RotateCcw, Check, Trash2, Save, Shuffle, Plus } from 'lucide-react'
import { AFFIRMATIONS, LITTLE_THINGS } from '../data'
import { useTimer, fmt, breathState } from '../hooks/useTimer'
import { usePersisted } from '../hooks/usePersisted'
import { BreathOrb, Button, CloseButton, Overlay, ProgressRing, SectionHeading, calm } from './ui'
import { ActivityCard } from './CheckIn'
import { BreathingFeature } from './Breathing'

/* ---------- small building blocks ---------- */
function StepTimer({ seconds }) {
  const t = useTimer(seconds)
  return (
    <div className="mt-6 flex items-center justify-center gap-4">
      <ProgressRing progress={t.progress} size={64}>{fmt(t.remaining)}</ProgressRing>
      {t.status === 'done' ? (
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-deep"><Check size={16} /> Done</span>
      ) : t.status === 'running' ? (
        <Button variant="soft" onClick={t.pause}><Pause size={15} /> Pause</Button>
      ) : (
        <Button variant="soft" onClick={t.status === 'paused' ? t.resume : t.start}><Play size={15} /> {t.status === 'paused' ? 'Resume' : `Start ${seconds}s timer`}</Button>
      )}
    </div>
  )
}

function Finished({ onClose, onAgain }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={calm} className="py-6 text-center">
      <div className="anim-pulse mx-auto mb-6 h-20 w-20 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff,var(--color-mint))] shadow-[0_0_40px_var(--color-mint)]" />
      <p className="font-display text-2xl font-light italic text-ink">Well done. Take a moment to notice how you feel.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Button onClick={onAgain}><RotateCcw size={16} /> Again</Button>
        <Button variant="soft" onClick={onClose}>Close</Button>
      </div>
    </motion.div>
  )
}

/* ---------- step-by-step runner ---------- */
function StepRunner({ steps, onClose }) {
  const [i, setI] = useState(0)
  const [notes, setNotes] = useState({})
  const [finished, setFinished] = useState(false)
  if (finished) return <Finished onClose={onClose} onAgain={() => { setI(0); setNotes({}); setFinished(false) }} />
  const s = steps[i]
  const last = i === steps.length - 1
  return (
    <div>
      <div className="mb-8 flex justify-center gap-1.5" aria-label={`Step ${i + 1} of ${steps.length}`}>
        {steps.map((_, k) => (
          <span key={k} className={`h-1.5 rounded-full transition-all duration-700 ${k === i ? 'w-8 bg-sky-deep' : k < i ? 'w-3 bg-sky' : 'w-3 bg-ink/15'}`} />
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.6 }} className="min-h-56 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">Step {i + 1} of {steps.length}</p>
          <h4 className="mt-3 font-display text-3xl font-light text-ink">{s.title}</h4>
          <p className="mx-auto mt-4 max-w-md leading-relaxed text-ink-soft">{s.text}</p>
          {s.input && (
            <textarea value={notes[i] || ''} onChange={(e) => setNotes({ ...notes, [i]: e.target.value })} placeholder={s.input} rows={s.big ? 5 : 3}
              className="mx-auto mt-6 block w-full max-w-md resize-none rounded-2xl border border-edge bg-white/60 p-4 text-ink placeholder:text-ink-soft/60 focus:outline-none focus:ring-2 focus:ring-sky dark:bg-white/5" />
          )}
          {s.timer && <StepTimer key={i} seconds={s.timer} />}
        </motion.div>
      </AnimatePresence>
      <div className="mt-8 flex items-center justify-between">
        <Button variant="ghost" onClick={() => setI(i - 1)} disabled={i === 0}><ChevronLeft size={16} /> Back</Button>
        <Button onClick={() => (last ? setFinished(true) : setI(i + 1))}>{last ? 'Finish' : 'Next'} {last ? <Check size={16} /> : <ChevronRight size={16} />}</Button>
      </div>
    </div>
  )
}

/* ---------- box breathing ---------- */
function BoxBreathing() {
  const [skip, setSkip] = useState(false)
  const t = useTimer(120)
  const phases = skip
    ? [{ name: 'Inhale', dur: 4, level: 'up' }, { name: 'Exhale', dur: 4, level: 'down' }]
    : [{ name: 'Inhale', dur: 4, level: 'up' }, { name: 'Pause', dur: 4, level: 'hold' }, { name: 'Exhale', dur: 4, level: 'down' }, { name: 'Pause', dur: 4, level: 'hold' }]
  const b = breathState(t.elapsed, phases)
  const running = t.status === 'running' || t.status === 'paused'

  // dot travels the square's perimeter: one side per phase
  const side = Math.floor((t.elapsed % 16) / 4)
  const f = (t.elapsed % 4) / 4
  const pos = [[f, 1], [1, 1 - f], [1 - f, 0], [0, f]][side] // x,y fractions (y from bottom)

  return (
    <div className="text-center">
      <div className="mx-auto grid h-64 place-items-center">
        {skip ? (
          <BreathOrb level={running ? b.level : 0.2} size="15rem"><p className="font-display text-xl text-ink">{running ? b.name : 'Ready'}</p></BreathOrb>
        ) : (
          <div className="relative h-52 w-52 rounded-[2rem] border-2 border-sky/60 bg-white/30 dark:bg-white/5">
            <span className="absolute h-5 w-5 -translate-x-1/2 translate-y-1/2 rounded-full bg-sky-deep shadow-[0_0_20px_var(--color-sky)]"
              style={{ left: `${pos[0] * 100}%`, bottom: `${pos[1] * 100}%` }} />
            <div className="absolute inset-0 grid place-items-center">
              <div>
                <p className="font-display text-2xl text-ink">{running ? b.name : 'Ready'}</p>
                {running && <p className="text-sm text-ink-soft">{Math.ceil(b.left)}</p>}
              </div>
            </div>
          </div>
        )}
      </div>
      <p className="mt-4 min-h-6 text-sm text-ink-soft">
        {b.name === 'Pause' && running ? "A comfortable pause — never strain. Skip pauses if you'd prefer." : 'Gentle, comfortable breaths. 4 seconds each side.'}
      </p>
      <label className="mt-4 inline-flex cursor-pointer items-center gap-3 text-sm font-semibold text-ink">
        <input type="checkbox" checked={skip} onChange={(e) => setSkip(e.target.checked)} className="h-4 w-4 accent-[var(--color-sky-deep)]" />
        Skip the pauses
      </label>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <span className="tabular-nums text-sm text-ink-soft">{fmt(t.remaining)}</span>
        {t.status === 'running' ? <Button onClick={t.pause}><Pause size={16} /> Pause</Button>
          : t.status === 'paused' ? <Button onClick={t.resume}><Play size={16} /> Resume</Button>
          : <Button onClick={t.start}><Play size={16} /> {t.status === 'done' ? 'Again' : 'Start'}</Button>}
        {running && <Button variant="soft" onClick={t.restart}><RotateCcw size={16} /> Restart</Button>}
      </div>
      {t.status === 'done' && <p className="mt-6 font-display text-xl italic text-ink">Well done. Take a moment to notice how you feel.</p>}
    </div>
  )
}

/* ---------- brain dump ---------- */
function BrainDump() {
  const [saved, setSaved] = usePersisted('alp-braindump', '')
  const [text, setText] = useState(saved)
  const [msg, setMsg] = useState('')
  useEffect(() => { if (!msg) return; const id = setTimeout(() => setMsg(''), 4000); return () => clearTimeout(id) }, [msg])
  return (
    <div>
      <p className="mb-4 text-center leading-relaxed text-ink-soft">Write whatever is swirling around — worries, to-dos, half-thoughts. No one else will see this; it never leaves your device.</p>
      <AnimatePresence mode="wait">
        <motion.textarea key={msg === 'released' ? 'gone' : 'here'} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -20, filter: 'blur(6px)' }} transition={{ duration: 1 }}
          value={text} onChange={(e) => setText(e.target.value)} rows={9} placeholder="It's all a bit much because…" aria-label="Brain dump"
          className="block w-full resize-none rounded-2xl border border-edge bg-white/60 p-5 leading-relaxed text-ink placeholder:text-ink-soft/60 focus:outline-none focus:ring-2 focus:ring-sky dark:bg-white/5" />
      </AnimatePresence>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <Button onClick={() => { setSaved(text); setMsg('saved') }} disabled={!text.trim()}><Save size={16} /> Keep for later</Button>
        <Button variant="soft" onClick={() => { setText(''); setSaved(''); setMsg('released') }} disabled={!text.trim()}><Trash2 size={16} /> Let it go</Button>
      </div>
      <p className="mt-4 h-6 text-center text-sm text-sky-deep" aria-live="polite">
        {msg === 'saved' && 'Saved on this device. You can put it down now.'}
        {msg === 'released' && 'Gone. Your mind has a little more room now.'}
      </p>
    </div>
  )
}

/* ---------- self talk ---------- */
function SelfTalk() {
  const [mine, setMine] = usePersisted('alp-affirmations', [])
  const all = [...AFFIRMATIONS, ...mine]
  const [idx, setIdx] = useState(() => Math.floor(Math.random() * AFFIRMATIONS.length))
  const [draft, setDraft] = useState('')
  const next = () => setIdx((i) => { let n = i; while (all.length > 1 && n === i) n = Math.floor(Math.random() * all.length); return n })
  return (
    <div className="text-center">
      <div className="grid min-h-40 place-items-center">
        <AnimatePresence mode="wait">
          <motion.p key={idx} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.9 }}
            className="font-display text-3xl font-light italic leading-snug text-ink">“{all[idx % all.length]}”</motion.p>
        </AnimatePresence>
      </div>
      <p className="mt-2 text-sm text-ink-soft">Read it slowly. Say it quietly to yourself, if you like.</p>
      <Button className="mt-6" onClick={next}><Shuffle size={16} /> Another one</Button>
      <form className="mt-8 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (!draft.trim()) return; setMine([...mine, draft.trim()]); setIdx(all.length); setDraft('') }}>
        <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Write your own kind words…" aria-label="Your own affirmation"
          className="min-w-0 flex-1 rounded-full border border-edge bg-white/60 px-5 py-3 text-ink placeholder:text-ink-soft/60 focus:outline-none focus:ring-2 focus:ring-sky dark:bg-white/5" />
        <Button type="submit" variant="soft" aria-label="Add affirmation"><Plus size={16} /></Button>
      </form>
    </div>
  )
}

/* ---------- modal host ---------- */
export function TechniqueModal({ activity, onClose }) {
  const Icon = activity.icon
  const body = {
    steps: <StepRunner steps={activity.steps || []} onClose={onClose} />,
    box: <BoxBreathing />,
    braindump: <BrainDump />,
    selftalk: <SelfTalk />,
  }[activity.kind]
  return (
    <Overlay label={activity.title} onClose={onClose} className="bg-[#cfe6f8]/50 backdrop-blur-md dark:bg-[#0d1629]/60">
      <div className="flex min-h-full items-center justify-center p-4 sm:p-8" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <motion.div initial={{ opacity: 0, y: 30, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20 }} transition={calm}
          className="glass relative w-full max-w-xl rounded-[2rem] bg-white/70! p-6 pt-8 sm:p-10 dark:bg-[#1c2c4c]/85!">
          <CloseButton onClick={onClose} />
          <div className="mb-8 flex items-center gap-3 pr-10">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-linear-to-br from-sky/30 to-mint/40 text-sky-deep"><Icon size={22} strokeWidth={1.7} /></span>
            <div>
              <h3 className="font-display text-xl text-ink">{activity.title}</h3>
              <p className="text-sm text-ink-soft">{activity.duration}</p>
            </div>
          </div>
          {body}
        </motion.div>
      </div>
    </Overlay>
  )
}

/* ---------- page section ---------- */
export default function LittleThings({ onStart }) {
  return (
    <section id="techniques" className="px-5 py-24 sm:px-8">
      <SectionHeading eyebrow="Calm techniques" title="Little Things That Can Help">
        Small, practical tools you can use anywhere. Each one opens into a gentle, step-by-step experience.
      </SectionHeading>
      <BreathingFeature onStart={onStart} />
      <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {LITTLE_THINGS.map((id, i) => <ActivityCard key={id} id={id} onStart={onStart} i={i % 4} />)}
      </div>
    </section>
  )
}
