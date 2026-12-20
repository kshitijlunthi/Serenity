import { motion } from 'framer-motion'
import { Lock, Feather, HeartHandshake, LifeBuoy } from 'lucide-react'
import { SectionHeading, calm } from './ui'

const PRINCIPLES = [
  { icon: Lock, title: 'Private by design', text: 'No accounts, no tracking. Anything you write stays on your own device.' },
  { icon: Feather, title: 'Gentle, never forced', text: 'Every exercise can be paused, skipped, or stopped. Go at your own pace.' },
  { icon: HeartHandshake, title: 'Here whenever you need it', text: 'One tap on “I need a moment” brings you to a quiet, guided reset.' },
]

export default function About() {
  return (
    <section id="about" className="px-5 py-24 sm:px-8">
      <SectionHeading eyebrow="About" title="A calm corner of the internet">
        A Little Peace is a small digital sanctuary for the moments that feel like too much. It offers simple, evidence-informed techniques — slow breathing, grounding, mindfulness, and kind words — wrapped in a space designed to feel like an open sky.
      </SectionHeading>
      <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
        {PRINCIPLES.map(({ icon: Icon, title, text }, i) => (
          <motion.div key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ ...calm, delay: i * 0.1 }}
            className="glass rounded-3xl p-7">
            <Icon className="text-sky-deep" size={26} strokeWidth={1.6} />
            <h3 className="mt-5 font-display text-xl text-ink">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{text}</p>
          </motion.div>
        ))}
      </div>
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={calm}
        className="mx-auto mt-10 flex max-w-3xl items-start gap-4 rounded-3xl border border-edge bg-white/40 p-6 dark:bg-white/5">
        <LifeBuoy className="mt-0.5 shrink-0 text-sky-deep" size={22} />
        <p className="text-sm leading-relaxed text-ink-soft">
          This site offers self-care support and isn't a substitute for professional care. If you're in crisis or thinking about harming yourself, please contact your local emergency number or a crisis line — in the US you can call or text <strong className="text-ink">988</strong>, and you can find helplines worldwide at{' '}
          <a className="font-semibold text-sky-deep underline-offset-4 hover:underline" href="https://findahelpline.com" target="_blank" rel="noreferrer">findahelpline.com</a>. You deserve support.
        </p>
      </motion.div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="px-6 pb-28 pt-10 text-center text-sm text-ink-soft">
      <p className="font-display text-lg italic text-ink">Be gentle with yourself today.</p>
      <p className="mt-2">© {new Date().getFullYear()} A Little Peace · Made with care, for quiet moments.</p>
    </footer>
  )
}
