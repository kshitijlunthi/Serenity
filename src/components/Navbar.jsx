import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Moon, Sun, Pause, Play, Volume2, VolumeX } from 'lucide-react'

export const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'feeling', label: 'How Are You Feeling?' },
  { id: 'techniques', label: 'Calm Techniques' },
  { id: 'meditation', label: 'Meditation' },
  { id: 'affirmations', label: 'Affirmations' },
  { id: 'about', label: 'About' },
]

function IconToggle({ onClick, label, children }) {
  return (
    <button onClick={onClick} aria-label={label} title={label}
      className="grid h-10 w-10 place-items-center rounded-full text-ink-soft transition-colors duration-500 hover:bg-white/50 hover:text-ink dark:hover:bg-white/10">
      {children}
    </button>
  )
}

export default function Navbar({ dusk, setDusk, still, setStill, amb }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    NAV.forEach((n) => { const el = document.getElementById(n.id); el && io.observe(el) })
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll) }
  }, [])

  const toggles = (
    <>
      <IconToggle onClick={amb.toggle} label={amb.playing ? 'Stop calming sound' : 'Play calming sound'}>
        {amb.playing ? <Volume2 size={18} className="text-sky-deep" /> : <VolumeX size={18} />}
      </IconToggle>
      <IconToggle onClick={() => setStill(!still)} label={still ? 'Resume background motion' : 'Pause background motion'}>
        {still ? <Play size={18} /> : <Pause size={18} />}
      </IconToggle>
      <IconToggle onClick={() => setDusk(!dusk)} label={dusk ? 'Switch to daylight mode' : 'Switch to low-light mode'}>
        {dusk ? <Sun size={18} /> : <Moon size={18} />}
      </IconToggle>
    </>
  )

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6">
      <nav aria-label="Main"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2 transition-all duration-700 sm:px-6 ${scrolled ? 'glass' : 'border border-transparent'}`}>
        <a href="#home" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="anim-pulse h-7 w-7 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff,var(--color-sky))] shadow-[0_0_20px_var(--color-sky)]" />
          <span className="font-display text-lg font-normal tracking-tight text-ink">a little peace</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} aria-current={active === n.id ? 'true' : undefined}
                className={`relative rounded-full px-3.5 py-2 text-sm font-semibold transition-colors duration-500 ${active === n.id ? 'text-ink' : 'text-ink-soft hover:text-ink'}`}>
                {active === n.id && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-white/60 dark:bg-white/10" transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} />}
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          {toggles}
          <button className="grid h-10 w-10 place-items-center rounded-full text-ink lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.5 }}
            className="glass mx-auto mt-2 max-w-6xl rounded-3xl p-3 lg:hidden">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={() => setOpen(false)}
                  className={`block rounded-2xl px-4 py-3 font-semibold ${active === n.id ? 'bg-white/60 text-ink dark:bg-white/10' : 'text-ink-soft'}`}>
                  {n.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
