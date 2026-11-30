import { useRef, useState } from 'react'

function Arrow({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" aria-hidden="true">
      {dir === 'left' ? <path d="M15 4 7 12l8 8" /> : <path d="M9 4l8 8-8 8" />}
    </svg>
  )
}

export function Hero() {
  const SLIDES = 3
  const [index, setIndex] = useState(0)
  const dragX = useRef<number | null>(null)

  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + SLIDES) % SLIDES)

  return (
    <section className="relative overflow-hidden" aria-roledescription="carousel" aria-label="Banner AC Makmur Jaya">
      <div
        className="flex touch-pan-y select-none transition-transform duration-1000 ease-in-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
        onPointerDown={(e) => {
          dragX.current = e.clientX
        }}
        onPointerUp={(e) => {
          if (dragX.current === null) return
          const dx = e.clientX - dragX.current
          dragX.current = null
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
        }}
        onPointerCancel={() => {
          dragX.current = null
        }}
      >
        {Array.from({ length: SLIDES }, (_, i) => (
          <img
            key={i}
            src="/images/hero-bg.jpg"
            alt="AC Makmur Jaya Banner"
            width={1024}
            height={490}
            fetchPriority={i === 0 ? 'high' : 'low'}
            draggable={false}
            className="block w-full shrink-0"
          />
        ))}
      </div>
      <button
        type="button"
        aria-label="Slide sebelumnya"
        onClick={() => go(-1)}
        className="absolute top-1/2 left-[30px] flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/50 transition-colors hover:bg-black/70"
      >
        <Arrow dir="left" />
      </button>
      <button
        type="button"
        aria-label="Slide berikutnya"
        onClick={() => go(1)}
        className="absolute top-1/2 right-[30px] flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/50 transition-colors hover:bg-black/70"
      >
        <Arrow dir="right" />
      </button>
    </section>
  )
}
