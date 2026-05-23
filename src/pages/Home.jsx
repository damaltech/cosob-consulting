import { Link } from 'react-router-dom'
import { PartnershipsCollaborations } from '../components/PartnershipsCollaborations'
import { LATEST_ITEMS } from '../content/siteCopy'
import { IMG } from '../constants/images'

export default function Home() {
  return (
    <>
      <section className="hero hero-home">
        <div className="hero-copy">
          <div className="hero-badges" aria-hidden>
            <span className="pill">Economic development</span>
            <span className="pill">Skills & inclusion</span>
            <span className="pill">Somalia</span>
          </div>
          <h1>Advisory and implementation for inclusive economic growth</h1>
          <p className="hero-lead">
            COSOB CONSULTING works with governments, development partners, NGOs, and businesses to craft
            and deliver programmes spanning human capital, MSME ecosystems, finance, and accountable MEL—with
            results that show up in jobs, livelihoods, and stronger institutions.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/contact">
              Contact us
            </Link>
            <Link className="btn btn-ghost" to="/our-work">
              Our work
            </Link>
          </div>
        </div>
        <div className="hero-visual hero-visual-split">
          <div className="hero-card hero-card-overlay">
            <img src="/logo.png" alt="COSOB CONSULTING mark" />
            <p className="hero-card-caption">
              <strong>Mogadishu headquarters</strong> — operational reach across Federal Member States and
              emerging urban hubs; Horn of Africa outlook when demand supports it.
            </p>
            <div className="hero-card-accent" aria-hidden />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <p className="section-kicker">Explore</p>
          <h2>Learn more</h2>
          <div className="home-teasers home-teasers-two">
            <article className="teaser-card">
              <figure className="teaser-photo">
                <img src={IMG.whoTraining} alt="" width={720} height={480} loading="lazy" />
              </figure>
              <h3>
                <Link to="/who-we-are">Who we are</Link>
              </h3>
              <p>Mandate and national alignment—then vision, objectives, values, differentiation, and how we partner with NEC and others.</p>
            </article>
            <article className="teaser-card">
              <figure className="teaser-photo">
                <img src={IMG.workRetail} alt="" width={720} height={480} loading="lazy" />
              </figure>
              <h3>
                <Link to="/our-work">Our work</Link>
              </h3>
              <p>
                Portfolio from economic diagnostics to MSME systems, skills, inclusion, MEL—and the three-tier consulting model we apply.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-latest" aria-labelledby="latest-heading">
        <div className="section-inner">
          <p className="section-kicker">News &amp; updates</p>
          <h2 id="latest-heading">Latest</h2>
          <p className="lead latest-intro">
            Short updates on advisory themes, partnerships, and programme delivery.
          </p>
          <div className="latest-grid">
            {LATEST_ITEMS.map((item) => (
              <article className="latest-card" key={item.id}>
                <time className="latest-date" dateTime={item.dateISO}>
                  {item.dateLabel}
                </time>
                <h3 className="latest-title">{item.title}</h3>
                <p className="latest-excerpt">{item.excerpt}</p>
                <Link className="latest-link" to={item.to}>
                  {item.linkLabel} →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PartnershipsCollaborations />
    </>
  )
}
