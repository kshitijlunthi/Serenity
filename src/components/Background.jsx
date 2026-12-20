import { useMemo } from 'react'

function Cloud({ className = '', style }) {
  return (
    <svg viewBox="0 0 200 100" className={className} style={style} aria-hidden="true">
      <g fill="currentColor">
        <circle cx="55" cy="62" r="28" />
        <circle cx="92" cy="46" r="36" />
        <circle cx="136" cy="60" r="27" />
        <rect x="40" y="58" width="115" height="32" rx="16" />
      </g>
    </svg>
  )
}

const CLOUDS = [
  { top: '8%', w: 260, dur: 190, delay: -40, o: 0.85 },
  { top: '22%', w: 180, dur: 240, delay: -150, o: 0.6 },
  { top: '38%', w: 320, dur: 280, delay: -90, o: 0.5 },
  { top: '58%', w: 220, dur: 220, delay: -190, o: 0.45 },
  { top: '74%', w: 280, dur: 300, delay: -20, o: 0.4 },
]

/** Fixed, decorative sky: drifting clouds, glowing blobs, rising particles, flowing waves. */
export default function Background() {
  const particles = useMemo(
    () => Array.from({ length: 22 }, (_, i) => ({
      left: `${(i * 37) % 100}%`,
      size: 2 + ((i * 7) % 5),
      dur: 28 + ((i * 13) % 30),
      delay: -((i * 11) % 40),
      o: 0.3 + ((i * 3) % 5) / 10,
    })),
    [],
  )

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* soft glowing blobs */}
      <div className="anim-blob absolute -left-[10vw] top-[5vh] h-[55vh] w-[55vh] rounded-full bg-sky/30 blur-[90px]" style={{ animationDuration: '38s' }} />
      <div className="anim-blob absolute right-[-12vw] top-[30vh] h-[60vh] w-[60vh] rounded-full bg-lav/40 blur-[100px]" style={{ animationDuration: '46s', animationDelay: '-12s' }} />
      <div className="anim-blob absolute bottom-[-10vh] left-[25vw] h-[45vh] w-[45vh] rounded-full bg-mint/40 blur-[90px]" style={{ animationDuration: '52s', animationDelay: '-25s' }} />

      {/* clouds */}
      {CLOUDS.map((c, i) => (
        <div key={i} className="anim-drift absolute left-0 text-white dark:text-white/[0.07]"
          style={{ top: c.top, animationDuration: `${c.dur}s`, animationDelay: `${c.delay}s`, opacity: c.o }}>
          <Cloud style={{ width: c.w, filter: 'blur(6px)' }} />
        </div>
      ))}

      {/* particles */}
      {particles.map((p, i) => (
        <span key={i} className="anim-rise absolute bottom-[-2vh] rounded-full bg-white shadow-[0_0_8px_2px_rgb(255_255_255/0.6)] dark:bg-sky/70"
          style={{ left: p.left, width: p.size, height: p.size, animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s`, '--o': p.o }} />
      ))}

      {/* waves */}
      <div className="absolute bottom-0 left-0 h-40 w-full opacity-60 dark:opacity-25">
        {[{ d: 60, o: 0.5, y: 0 }, { d: 90, o: 0.35, y: 18 }].map((w, i) => (
          <svg key={i} viewBox="0 0 2880 160" preserveAspectRatio="none" className="anim-wave absolute h-full w-[200%]"
            style={{ animationDuration: `${w.d}s`, bottom: -w.y }}>
            <path fill={i ? 'var(--color-lav)' : 'var(--color-sky)'} fillOpacity={w.o}
              d="M0 80 C 240 20 480 140 720 80 S 1200 20 1440 80 S 1920 140 2160 80 S 2640 20 2880 80 V160 H0 Z" />
          </svg>
        ))}
      </div>
    </div>
  )
}
