import { useState } from 'react'
import { useReveal } from '../useReveal.js'

export default function CTA() {
  const [ref, visible] = useReveal()
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    // Здесь нет бэкенда — просто демонстрация состояния "отправлено".
    // Подключите свой обработчик (API, email-сервис и т.д.).
    setSent(true)
  }

  return (
    <section id="contact" className="cta">
      <div ref={ref} className={`section-inner cta__inner ${visible ? 'is-visible' : ''}`}>
        <div className="cta__text">
          <span className="eyebrow">/контакты</span>
          <h2 className="section-title">
            Расскажите о задаче —<br />
            ответим в течение дня
          </h2>
          <p className="section-lead">
            Опишите проект в двух словах, а детали обсудим на созвоне.
          </p>
        </div>

        <form className="cta__form" onSubmit={handleSubmit}>
          {sent ? (
            <p className="cta__success">
              Заявка отправлена. Мы свяжемся с вами в ближайшее время.
            </p>
          ) : (
            <>
              <label className="cta__field">
                <span>Имя</span>
                <input type="text" name="name" required placeholder="Как к вам обращаться" />
              </label>
              <label className="cta__field">
                <span>Контакт</span>
                <input type="text" name="contact" required placeholder="Email или Telegram" />
              </label>
              <label className="cta__field">
                <span>О проекте</span>
                <textarea name="message" rows="4" placeholder="Пара слов о задаче" />
              </label>
              <button type="submit" className="button button--primary cta__submit">
                Отправить заявку
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  )
}
