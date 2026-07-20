export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <a href="#top" className="footer__logo">
          CYCLE<span className="header__logo-dot">.</span>DEV
        </a>
        <p className="footer__meta">© {new Date().getFullYear()} CYCLE.DEV. Все права защищены.</p>
        <div className="footer__links">
          <a href="mailto:hello@cycle.dev">hello@cycle.dev</a>
          <a href="https://t.me/" target="_blank" rel="noreferrer">Telegram</a>
        </div>
      </div>
    </footer>
  )
}
