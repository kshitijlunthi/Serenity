import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { Wind } from 'lucide-react'
import Background from './components/Background'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CheckIn from './components/CheckIn'
import LittleThings, { TechniqueModal } from './components/Techniques'
import Meditation, { MeditationPlayer } from './components/Meditation'
import Affirmations from './components/Affirmations'
import About, { Footer } from './components/About'
import { BreathingSession, ResetOverlay } from './components/Breathing'
import { usePersisted } from './hooks/usePersisted'
import { useAmbient } from './hooks/useAmbient'

function ActivityHost({ activity, onClose, amb }) {
  switch (activity.kind) {
    case 'breathing': return <BreathingSession initialDuration={typeof activity.duration === 'number' ? activity.duration : 30} onClose={onClose} />
    case 'reset': return <ResetOverlay onClose={onClose} />
    case 'meditation': return <MeditationPlayer medId={activity.medId} onClose={onClose} amb={amb} />
    default: return <TechniqueModal activity={activity} onClose={onClose} />
  }
}

export default function App() {
  const prefersDark = typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches
  const [dusk, setDusk] = usePersisted('alp-dusk', prefersDark)
  const [still, setStill] = usePersisted('alp-still', false)
  const [active, setActive] = useState(null)
  const amb = useAmbient() // one shared soundscape for the whole site

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dusk)
    document.documentElement.classList.toggle('still', still)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dusk ? '#121d36' : '#cfe9fb')
  }, [dusk, still])

  // Honour deep links like /#meditation once React has rendered the sections.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
  }, [])

  const start = useCallback((activity) => setActive(activity), [])
  const close = useCallback(() => setActive(null), [])

  return (
    <MotionConfig reducedMotion={still ? 'always' : 'user'}>
      <a href="#feeling" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2">
        Skip to check-in
      </a>
      <Background />
      {/* Everything behind an open overlay is inert, so focus and screen readers stay in the overlay */}
      <div inert={!!active}>
      <Navbar dusk={dusk} setDusk={setDusk} still={still} setStill={setStill} amb={amb} />

      <main>
        <Hero onBreathe={() => start({ kind: 'breathing', duration: 30 })} amb={amb} still={still} />
        <CheckIn onStart={start} />
        <LittleThings onStart={start} />
        <Meditation onStart={start} />
        <Affirmations still={still} />
        <About />
      </main>
      <Footer />

      {/* Always-available emergency reset */}
      <motion.button
        onClick={() => start({ kind: 'reset' })}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 1.2 }}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.97 }}
        className="glass fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full py-3 pl-3 pr-5 font-semibold text-ink sm:bottom-8 sm:right-8"
      >
        <span className="anim-pulse grid h-9 w-9 place-items-center rounded-full bg-linear-to-br from-sky to-sky-deep text-white shadow-[0_0_20px_var(--color-sky)]">
          <Wind size={17} />
        </span>
        I need a moment
      </motion.button>
      </div>

      <AnimatePresence>
        {active && <ActivityHost key={active.kind + (active.medId || active.title || '')} activity={active} onClose={close} amb={amb} />}
      </AnimatePresence>
    </MotionConfig>
  )
}
