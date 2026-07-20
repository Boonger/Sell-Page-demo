import { stack } from '../data/services.js'

export default function TechMarquee() {
  const row = [...stack, ...stack]

  return (
    <section id="stack" className="marquee">
      <div className="marquee__track">
        {row.map((item, i) => (
          <span className="marquee__item" key={`${item}-${i}`}>
            {item}
            <span className="marquee__dot" aria-hidden="true" />
          </span>
        ))}
      </div>
    </section>
  )
}
