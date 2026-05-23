import {
  CORE_VALUES,
  DIFFERENTIATORS,
  DEVELOPMENT_CONSTRAINTS,
  DEVELOPMENT_STRENGTHS,
  INTEGRATED_FOCUS,
  ORG_STRUCTURE_ROLES,
  STRATEGIC_OBJECTIVES,
  VALUE_PROPOSITION,
} from '../content/siteCopy'
import { IMG } from '../constants/images'

export default function WhoWeAre() {
  return (
    <>
      <div className="page-banner page-banner-short">
        <img src={IMG.whoTraining} alt="" aria-hidden decoding="async" />
        <div className="page-banner-gradient" aria-hidden />
        <div className="page-banner-caption">
          <h1 className="page-title">Who we are</h1>
          <p className="page-subtitle">
            Vision-led, implementation-ready—rooted in Somalia and the Horn of Africa.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="section-inner split-with-media">
          <div>
            <p className="section-kicker">Who we are</p>
            <h2>Economic development, implemented—not just debated</h2>
            <p className="lead">
              COSOB CONSULTING is a Somalia-based consulting and advisory firm specializing in economic
              development, human capital development, private-sector growth, and financial inclusion.
              We support governments, development partners, NGOs, and private-sector institutions to
              design and implement high-impact programmes that generate jobs, improve livelihoods,
              and strengthen institutions.
            </p>
            <p className="lead">
              Unlike traditional advisory firms centred on strategy decks alone, COSOB CONSULTING integrates
              policy advisory with practical implementation support—helping initiatives translate into
              measurable outcomes in the field.
            </p>
            <p className="lead">
              COSOB CONSULTING is <strong>fully aligned with national priorities</strong> and complements the
              mandates and leadership of key Somali public institutions and regulators through rigorous
              technical assistance and execution capacity. COSOB CONSULTING functions as a{' '}
              <strong>technical advisory and implementation support partner</strong>, providing evidence-based
              analysis, technical expertise, programme design and delivery support, and capacity strengthening—always
              in step with national development priorities and government leadership.
            </p>
          </div>
          <figure className="split-photo">
            <img
              src={IMG.heroTeam}
              alt="Collaboration with colleagues, partners, and institutions"
              loading="eager"
              width={880}
              height={587}
            />
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <p className="section-kicker">Direction</p>
          <h2>Vision &amp; mission</h2>
          <div className="grid-2">
            <article className="card">
              <h3>Vision</h3>
              <p>
                To become a leading advisory and implementation partner in Somalia and the Horn of Africa,
                driving inclusive, sustainable, and job-rich economic growth.
              </p>
            </article>
            <article className="card">
              <h3>Mission</h3>
              <p>
                To deliver practical, evidence-based solutions that strengthen human capital, enhance enterprise
                performance, expand financial inclusion, and support effective economic systems.
              </p>
            </article>
          </div>

          <h2 style={{ marginTop: '40px', fontSize: '1.35rem' }}>Strategic objectives</h2>
          <ul className="list-check" style={{ marginTop: '16px', maxWidth: '58ch' }}>
            {STRATEGIC_OBJECTIVES.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <p className="section-kicker">Development context &amp; purpose</p>
          <h2>Why Somalia needs integrated solutions</h2>
          <p className="lead">
            Somalia has strong economic potential. At the same time, structural constraints persist—COSOB CONSULTING
            exists to bridge them through connected programming.
          </p>
          <h3 style={{ marginTop: '28px', fontSize: '1.05rem', color: 'var(--heading)' }}>Economic strengths</h3>
          <ul className="list-check" style={{ marginTop: '12px', maxWidth: '58ch' }}>
            {DEVELOPMENT_STRENGTHS.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <h3 style={{ marginTop: '24px', fontSize: '1.05rem', color: 'var(--heading)' }}>Key constraints</h3>
          <ul className="list-check" style={{ marginTop: '12px', maxWidth: '58ch' }}>
            {DEVELOPMENT_CONSTRAINTS.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <p className="lead" style={{ marginTop: '24px', marginBottom: '8px' }}>
            COSOB CONSULTING addresses these challenges through integrated pathways linking:
          </p>
          <div className="chip-row">
            {INTEGRATED_FOCUS.map((s) => (
              <span className="chip" key={s}>
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <p className="section-kicker">Culture</p>
          <h2>Core values</h2>
          <div className="grid-3" style={{ marginTop: '18px' }}>
            {CORE_VALUES.map((item) => (
              <article className="card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner split-with-media split-with-media-reverse">
          <figure className="split-photo">
            <img
              src={IMG.workRetail}
              alt=""
              aria-hidden="true"
              loading="lazy"
              width={880}
              height={587}
            />
          </figure>
          <div>
            <p className="section-kicker">Differentiation</p>
            <h2>Why COSOB CONSULTING?</h2>
            <div className="grid-3" style={{ marginTop: '24px' }}>
              {DIFFERENTIATORS.map((item) => (
                <article className="service-tile" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>

            <h2 style={{ marginTop: '48px', fontSize: '1.35rem' }}>Strategic opportunity</h2>
            <ul className="list-check" style={{ marginTop: '18px', maxWidth: '58ch' }}>
              {VALUE_PROPOSITION.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" id="our-team">
        <div className="section-inner">
          <p className="section-kicker">Team</p>
          <h2>Our team</h2>
          <p className="lead team-section-lead">
            COSOB CONSULTING is organised around technical leads, delivery managers, field coordination, and
            research—with capacity scaled to each assignment. Individual biographies can be shared when appropriate
            for procurement or consortium due diligence.
          </p>
          <ul className="team-grid">
            {ORG_STRUCTURE_ROLES.map((role) => (
              <li key={role} className="card team-role-card">
                <h3 className="team-role-title">{role}</h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <p className="section-kicker">Partnerships</p>
          <h2>Who we collaborate with</h2>
          <p className="lead">
            COSOB CONSULTING collaborates with federal government institutions; the{' '}
            <strong>National Economic Council (NEC)</strong> as a{' '}
            <strong>non-competing policy advisory counterpart</strong>; development partners—including UN agencies,
            the World Bank, and NGOs; plus financial institutions and private sector actors.
          </p>
        </div>
      </section>
    </>
  )
}
