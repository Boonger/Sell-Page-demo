import { useEffect, useState } from 'react'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '#services', label: 'Услуги' },
    { href: '#process', label: 'Процесс' },
    { href: '#stack', label: 'Стек' },
    { href: '#contact', label: 'Контакты' },
  ]

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="header__inner">
        <a href="#top" className="header__logo">
          CYCLE<span className="header__logo-dot">.</span>DEV
        </a>

        <nav className="header__nav">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="header__link">
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="header__cta">
          Обсудить проект
        </a>

        <button
          className={`header__burger ${open ? 'header__burger--open' : ''}`}
          aria-label="Открыть меню"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      <div className={`header__mobile ${open ? 'header__mobile--open' : ''}`}>
        {links.map((l) => (
          <a key={l.href} href={l.href} className="header__mobile-link" onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a href="#contact" className="header__mobile-cta" onClick={() => setOpen(false)}>
          Обсудить проект
        </a>
      </div>
    </header>
  )
}
