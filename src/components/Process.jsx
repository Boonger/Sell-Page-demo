import { process } from '../data/services.js'
import { useReveal } from '../useReveal.js'

function ProcessItem({ item, index }) {
  const [ref, visible] = useReveal()
  return (
    <div
      ref={ref}
      className={`process__item ${visible ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${index * 70}ms` }}
    >
      <span className="process__step">{item.step}</span>
      <div>
        <h3 className="process__title">{item.title}</h3>
        <p className="process__text">{item.text}</p>
      </div>
    </div>
  )
}

export default function Process() {
  const [introRef, introVisible] = useReveal()

  return (
    <section id="process" className="process">
      <div className="section-inner">
        <div ref={introRef} className={`process__intro ${introVisible ? 'is-visible' : ''}`}>
          <span className="eyebrow">/процесс</span>
          <h2 className="section-title">Как проходит работа</h2>
        </div>

        <div className="process__list">
          {process.map((item, i) => (
            <ProcessItem key={item.step} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
