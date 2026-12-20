import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { AFFIRMATIONS } from '../data'
import { Button, SectionHeading, calm } from './ui'

const pickOther = (cur) => {
  let n = cur
  while (n === cur) n = Math.floor(Math.random() * AFFIRMATIONS.length)
  return n
}

export default function Affirmations({ still }) {
  const [idx, setIdx] = useState(0)
  const [hover, setHover] = useState(false)

  // Drift to a new reminder slowly on its own, unless motion is paused or the reader is hovering.
  useEffect(() => {
    if (still || hover) return
    const id = setInterval(() => setIdx((i) => (i + 1) % AFFIRMATIONS.length), 9000)
    return () => clearInterval(id)
  }, [still, hover, idx])

  return (
    <section id="affirmations" className="px-5 py-24 sm:px-8">
      <SectionHeading eyebrow="Daily affirmations" title="A Gentle Reminder" />
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={calm}
        onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
        className="glass relative mx-auto max-w-4xl overflow-hidden rounded-[2.5rem] px-6 py-16 text-center sm:px-16 sm:py-24">
        <div className="anim-blob pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-sky/30 blur-3xl" style={{ animationDuration: '30s' }} />
        <div className="anim-blob pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-lav/40 blur-3xl" style={{ animationDuration: '36s', animationDelay: '-10s' }} />
        <Sparkles className="relative mx-auto mb-8 text-sky-deep" size={28} strokeWidth={1.5} />
        <div className="relative grid min-h-36 place-items-center sm:min-h-44">
          <AnimatePresence mode="wait">
            <motion.blockquote key={idx} initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }} transition={{ duration: 1.6, ease: 'easeInOut' }}
              className="font-display text-3xl font-light italic leading-snug text-ink sm:text-5xl" aria-live="polite">
              {AFFIRMATIONS[idx]}
            </motion.blockquote>
          </AnimatePresence>
        </div>
        <Button className="relative mt-10 px-7 py-3.5 text-base" onClick={() => setIdx(pickOther)}>
          Give me another reminder
        </Button>
      </motion.div>
    </section>
  )
}
