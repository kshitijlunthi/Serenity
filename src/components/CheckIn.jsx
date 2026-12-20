import { useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Clock, Heart, RotateCcw, ArrowRight } from 'lucide-react'
import { EMOTIONS, RECOMMENDATIONS, ACTIVITIES } from '../data'
import { Button, SectionHeading, calm } from './ui'

function EmotionCard({ e, selected, onToggle, i }) {
  const Icon = e.icon
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ ...calm, delay: i * 0.05 }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onToggle}
      aria-pressed={selected}
      className={`glass relative flex flex-col items-center gap-3 rounded-3xl px-3 py-6 text-center transition-[background,box-shadow,border-color] duration-700 ${selected ? 'border-sky! bg-white/80! shadow-[0_0_0_3px_rgb(107_188_240/0.35),0_14px_40px_-12px_rgb(61_155_216/0.5)] dark:bg-white/15!' : ''}`}
    >
      <AnimatePresence>
        {selected && (
          <motion.span initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }} transition={{ duration: 0.4 }}
            className="absolute right-3 top-3 grid h-6 w-6 place-items-center rounded-full bg-sky-deep text-white">
            <Check size={14} strokeWidth={3} />
          </motion.span>
        )}
      </AnimatePresence>
      <span className="grid h-14 w-14 place-items-center rounded-2xl transition-transform duration-700 dark:opacity-90" style={{ background: e.tint, color: e.tone, transform: selected ? 'scale(1.08)' : 'none' }}>
        <Icon size={26} strokeWidth={1.75} />
      </span>
      <span className="font-semibold leading-tight text-ink">{e.label}</span>
      <span className="text-xs text-ink-soft">{e.hint}</span>
    </motion.button>
  )
}

export function ActivityCard({ id, reasons, onStart, i = 0 }) {
  const a = ACTIVITIES[id]
  const Icon = a.icon
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ ...calm, delay: i * 0.08 }}
      whileHover={{ y: -4 }}
      className="glass group flex flex-col rounded-3xl p-6"
    >
      <div className="mb-5 flex items-start justify-between">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-linear-to-br from-sky/30 via-lav/30 to-mint/40 text-sky-deep transition-transform duration-700 group-hover:scale-105">
          <Icon size={26} strokeWidth={1.6} />
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/50 px-3 py-1 text-xs font-semibold text-ink-soft dark:bg-white/10">
          <Clock size={13} /> {a.duration}
        </span>
      </div>
      <h3 className="font-display text-xl font-normal text-ink">{a.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{a.short}</p>
      {reasons && <p className="mt-3 text-xs font-semibold text-sky-deep">For feeling {reasons.join(', ').toLowerCase()}</p>}
      <Button className="mt-5 self-start" onClick={() => onStart(a)}>
        Start <ArrowRight size={16} />
      </Button>
    </motion.article>
  )
}

export default function CheckIn({ onStart }) {
  const [selected, setSelected] = useState([])
  const [shown, setShown] = useState(null)
  const resultsRef = useRef(null)

  const toggle = (id) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))

  // Rank activities by how many selected feelings they help with; keep the top 6.
  const recs = useMemo(() => {
    if (!shown) return []
    const map = new Map()
    shown.forEach((em) => RECOMMENDATIONS[em].forEach((id, idx) => {
      const cur = map.get(id) || { id, score: 0, reasons: [] }
      cur.score += 3 - idx * 0.5
      cur.reasons.push(EMOTIONS.find((e) => e.id === em).label)
      map.set(id, cur)
    }))
    return [...map.values()].sort((a, b) => b.score - a.score).slice(0, 6)
  }, [shown])

  const submit = () => {
    setShown([...selected])
    setTimeout(() => resultsRef.current?.scrollIntoView({ block: 'start' }), 150)
  }

  return (
    <section id="feeling" className="px-5 py-24 sm:px-8">
      <SectionHeading eyebrow="Emotional check-in" title="How are you feeling right now?">
        Choose as many as feel true. There are no wrong answers here.
      </SectionHeading>

      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
        {EMOTIONS.map((e, i) => (
          <EmotionCard key={e.id} e={e} i={i} selected={selected.includes(e.id)} onToggle={() => toggle(e.id)} />
        ))}
      </div>

      <div className="mt-10 flex flex-col items-center gap-3">
        <Button onClick={submit} disabled={!selected.length} className="px-8 py-4 text-base">
          <Heart size={18} /> Help me feel better
        </Button>
        <p className="h-5 text-sm text-ink-soft" aria-live="polite">
          {selected.length ? `${selected.length} feeling${selected.length > 1 ? 's' : ''} selected` : 'Select at least one feeling to begin'}
        </p>
      </div>

      <div ref={resultsRef} className="scroll-mt-28">
        <AnimatePresence mode="wait">
          {shown && (
            <motion.div key={shown.join()} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}
              className="mx-auto mt-16 max-w-6xl">
              <div className="mb-8 text-center">
                <h3 className="font-display text-3xl font-light text-ink">Here's what might help</h3>
                <p className="mt-2 text-ink-soft">Gently chosen for you. Try one — you can always stop or switch.</p>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {recs.map((r, i) => <ActivityCard key={r.id} id={r.id} reasons={r.reasons} onStart={onStart} i={i} />)}
              </div>
              <div className="mt-8 text-center">
                <Button variant="ghost" onClick={() => { setSelected([]); setShown(null); document.getElementById('feeling')?.scrollIntoView() }}>
                  <RotateCcw size={16} /> Check in again
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
