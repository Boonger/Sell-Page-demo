import { useEffect, useState } from 'react'

const BOOT_LINES = [
  '$ whoami',
  '> студия разработки CYCLE.DEV',
  '$ status --services',
  '> 6 модулей доступны',
]

export default function Hero() {
  const [lineIndex, setLineIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDone(true)
      return
    }
    if (lineIndex >= BOOT_LINES.length) {
      setDone(true)
      return
    }
    const current = BOOT_LINES[lineIndex]
    if (charIndex < current.length) {
      const t = setTimeout(() => setCharIndex((c) => c + 1), 22)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => {
      setLineIndex((i) => i + 1)
      setCharIndex(0)
    }, 260)
    return () => clearTimeout(t)
  }, [lineIndex, charIndex])

  return (
    <section id="top" className="hero">
      <div className="hero__grid" aria-hidden="true" />

      <div className="hero__inner">
        <div className="hero__terminal">
          {BOOT_LINES.map((line, i) => {
            if (i > lineIndex) return null
            const text = i === lineIndex && !done ? line.slice(0, charIndex) : line
            return (
              <p key={line} className="hero__terminal-line">
                {text}
                {i === lineIndex && !done && <span className="hero__cursor" />}
              </p>
            )
          })}
          {done && <span className="hero__cursor hero__cursor--idle" />}
        </div>

        <h1 className="hero__title">
          Разрабатываем
          <br />
          продукты,
          <br />
          <span className="hero__title-accent">которые работают</span>
        </h1>

        <p className="hero__subtitle">
          Веб, мобильные приложения и backend — от первого прототипа
          до продукта на проде под нагрузкой реальных пользователей.
        </p>

        <div className="hero__actions">
          <a href="#contact" className="button button--primary">
            Обсудить проект
          </a>
          <a href="#services" className="button button--ghost">
            Смотреть услуги
          </a>
        </div>
      </div>
    </section>
  )
}
