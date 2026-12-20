import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, Wind, Headphones, CloudRain, Droplets } from 'lucide-react'
import { Button, SoundControls, calm } from './ui'

const words = (text, start, className = '') =>
  text.split(' ').map((w, i) => (
    <motion.span key={i} className={`inline-block ${className}`}
      initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 1.4, delay: start + i * 0.18, ease: [0.22, 1, 0.36, 1] }}>
      {w}&nbsp;
    </motion.span>
  ))

const SPARKLES = [
  { top: '18%', left: '14%', d: 0 }, { top: '30%', left: '84%', d: 1.5 }, { top: '62%', left: '8%', d: 3 },
  { top: '70%', left: '90%', d: 4.5 }, { top: '12%', left: '62%', d: 2.2 }, { top: '48%', left: '22%', d: 5.2 },
]

/** Animated equaliser shown while sound plays. */
function SoundBars() {
  return (
    <span className="flex h-4 items-end gap-[3px]" aria-hidden="true">
      {[0, 0.3, 0.6, 0.15].map((d, i) => (
        <span key={i} className="anim-eq w-[3px] rounded-full bg-sky-deep" style={{ animationDelay: `${d}s` }} />
      ))}
    </span>
  )
}

export default function Hero({ onBreathe, amb, still }) {
  const [inhale, setInhale] = useState(true)
  useEffect(() => {
    if (still) return
    const id = setInterval(() => setInhale((v) => !v), 5000)
    return () => clearInterval(id)
  }, [still])

  const fade = (delay) => ({ initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { ...calm, duration: 1.6, delay } })

  return (
    <section id="home" className="relative flex min-h-[92svh] items-center justify-center overflow-hidden px-6 pb-16 pt-28 text-center">
      {/* twinkling light points */}
      {SPARKLES.map((s, i) => (
        <span key={i} aria-hidden="true" className="anim-twinkle pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_12px_4px_rgb(255_255_255/0.8)] dark:bg-sky"
          style={{ top: s.top, left: s.left, animationDelay: `${s.d}s` }} />
      ))}

      <div className="relative max-w-3xl">
        {/* breathing orb with ripples */}
        <motion.div {...fade(0.1)} className="relative mx-auto mb-6 grid h-40 w-40 place-items-center">
          {[0, 2.7, 5.4].map((d) => (
            <span key={d} aria-hidden="true" className="anim-ripple absolute h-24 w-24 rounded-full border border-sky/60" style={{ animationDelay: `${d}s` }} />
          ))}
          <motion.div
            animate={{ scale: inhale ? 1.25 : 0.9 }}
            transition={{ duration: 5, ease: 'easeInOut' }}
            className="h-24 w-24 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff_0%,var(--color-sky)_70%)] shadow-[0_0_80px_10px_rgb(107_188_240/0.55)]"
          />
        </motion.div>
        <div className="mb-8 h-6" aria-hidden="true">
          <AnimatePresence mode="wait">
            <motion.p key={inhale ? 'in' : 'out'} initial={{ opacity: 0 }} animate={{ opacity: 0.8 }} exit={{ opacity: 0 }} transition={{ duration: 1.2 }}
              className="text-xs font-bold uppercase tracking-[0.35em] text-sky-deep">
              {still ? 'breathe' : inhale ? 'breathe in' : 'breathe out'}
            </motion.p>
          </AnimatePresence>
        </div>

        <h1 className="font-display text-5xl font-light leading-[1.08] tracking-tight text-ink sm:text-6xl md:text-7xl">
          <span className="block">{words('Take a deep breath.', 0.4)}</span>
          <span className="mt-2 block italic text-sky-deep">{words("You're in a safe space.", 1.2)}</span>
        </h1>
        <motion.p {...fade(2.4)} className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-ink-soft">
          No sign-ups, no pressure, nothing to fix. Just a quiet corner of the internet to slow down, breathe, and feel a little lighter.
        </motion.p>
        <motion.div {...fade(2.8)} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button onClick={() => document.getElementById('feeling')?.scrollIntoView()} className="px-7 py-3.5 text-base">
            How are you feeling? <ArrowDown size={18} />
          </Button>
          <Button variant="soft" onClick={onBreathe} className="px-7 py-3.5 text-base">
            <Wind size={18} /> Breathe for 30 seconds
          </Button>
        </motion.div>

        {/* calming sound */}
        <motion.div {...fade(3.2)} className="mt-8 flex flex-col items-center gap-3">
          <AnimatePresence mode="wait" initial={false}>
            {amb.playing ? (
              <motion.div key="on" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="flex flex-col items-center gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-ink-soft"><SoundBars /> Calming sound is playing</span>
                <SoundControls amb={amb} compact />
              </motion.div>
            ) : (
              <motion.div key="off" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}
                className="glass inline-flex flex-wrap items-center justify-center gap-2 rounded-full p-1.5 pl-4">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink-soft"><Headphones size={16} /> Listen to</span>
                <button onClick={() => amb.play('rain')} className="inline-flex items-center gap-1.5 rounded-full bg-sky/20 px-4 py-2 text-sm font-semibold text-ink transition-colors duration-500 hover:bg-sky/35">
                  <CloudRain size={15} /> Rain
                </button>
                <button onClick={() => amb.play('stream')} className="inline-flex items-center gap-1.5 rounded-full bg-mint/50 px-4 py-2 text-sm font-semibold text-ink transition-colors duration-500 hover:bg-mint/80">
                  <Droplets size={15} /> Flowing water
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* scroll cue */}
      <a href="#feeling" aria-label="Scroll to check-in" className="anim-bob absolute bottom-6 left-1/2 -ml-3 hidden h-10 w-6 rounded-full border-2 border-ink-soft/40 sm:block">
        <span className="absolute left-1/2 top-2 -ml-[2px] h-2 w-1 rounded-full bg-ink-soft/60" />
      </a>
    </section>
  )
}
