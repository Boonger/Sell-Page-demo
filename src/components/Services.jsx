import { useState } from 'react'
import { services } from '../data/services.js'
import { useReveal } from '../useReveal.js'

function ServiceRow({ service, index }) {
  const [open, setOpen] = useState(false)
  const [ref, visible] = useReveal()

  return (
    <div
      ref={ref}
      className={`service ${visible ? 'is-visible' : ''} ${open ? 'service--open' : ''}`}
      style={{ transitionDelay: `${Math.min(index, 6) * 60}ms` }}
    >
      <button
        className="service__head"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span className="service__path">{service.path}</span>
        <span className="service__title">{service.title}</span>
        <span className="service__summary">{service.summary}</span>
        <span className="service__toggle" aria-hidden="true">{open ? '−' : '+'}</span>
      </button>

      <div className="service__body" style={{ maxHeight: open ? '260px' : '0px' }}>
        <div className="service__body-inner">
          <div className="service__terminal">
            <span className="service__terminal-prompt">$</span> stack: {service.stack}
          </div>
          <ul className="service__list">
            {service.deliverables.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default function Services() {
  const [introRef, introVisible] = useReveal()

  return (
    <section id="services" className="services">
      <div className="section-inner">
        <div ref={introRef} className={`services__intro ${introVisible ? 'is-visible' : ''}`}>
          <span className="eyebrow">/услуги</span>
          <h2 className="section-title">
            Шесть модулей.
            <br />
            Один результат — работающий продукт.
          </h2>
          <p className="section-lead">
            Каждую услугу можно заказать отдельно или собрать из них
            полный цикл разработки. Нажмите на модуль, чтобы раскрыть детали.
          </p>
        </div>

        <div className="services__list">
          {services.map((s, i) => (
            <ServiceRow key={s.path} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
