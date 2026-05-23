import { INSIGHT_ARTICLES } from '../content/siteCopy'
import { IMG } from '../constants/images'

export default function Insights() {
  return (
    <>
      <div className="page-banner page-banner-short">
        <img src={IMG.aboutMeeting} alt="" aria-hidden decoding="async" />
        <div className="page-banner-gradient" aria-hidden />
        <div className="page-banner-caption">
          <h1 className="page-title">Insights</h1>
          <p className="page-subtitle">
            Brief perspectives on programmes, institutions, finance, skills, MEL—and how they connect in practice.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="section-inner">
          <p className="section-kicker">From our practice</p>
          <p className="lead insights-intro">
            Themes we work on daily with counterparts—ideas for dialogue, not formal policy statements.
          </p>

          <div className="insights-grid">
            {INSIGHT_ARTICLES.map((item) => (
              <article className="latest-card insight-card" key={item.id}>
                <div className="insight-meta">
                  <span className="insight-category">{item.category}</span>
                  <time className="insight-time" dateTime={item.dateISO}>
                    {item.dateLabel}
                  </time>
                </div>
                <h3 className="insight-heading">{item.title}</h3>
                <p className="latest-excerpt">{item.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
