import { IMG } from '../constants/images'
import {
  CONSULTING_MODEL_TIERS,
  MAIN_SERVICES,
  MARKET_GAPS,
  ORG_STRUCTURE_ROLES,
  PARTNER_TYPES_SUMMARY,
  SECTORS,
} from '../content/siteCopy'
import { PortfolioAccordion } from '../components/PortfolioAccordion'

export default function OurWork() {
  return (
    <>
      <div className="page-banner">
        <img src={IMG.workAgriculture} alt="" aria-hidden decoding="async" />
        <div className="page-banner-gradient" aria-hidden />
        <div className="page-banner-caption">
          <h1 className="page-title">Our work</h1>
          <p className="page-subtitle">
            Service portfolio—from policy diagnostics to programmes on the ground.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="section-inner split-with-media">
          <figure className="split-photo split-photo-cover">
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
            <p className="section-kicker">Service portfolio</p>
            <h2>What COSOB CONSULTING delivers</h2>
            <p className="lead">
              COSOB CONSULTING supports governments, development partners, NGOs, and private-sector
              institutions across economic policy systems, enterprises, skills, inclusion, finance, and MEL—
              anchored in Somalia&apos;s context and geared to measurable livelihood and employment outcomes.
            </p>
            <div className="service-grid" style={{ marginTop: '24px' }}>
              {MAIN_SERVICES.map((s) => (
                <article className="service-tile" key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <p className="section-kicker">Scope</p>
          <h2>Service detail</h2>
          <p className="lead">
            Expand each stream to review typical modalities. Mandates vary by counterpart and geography.
          </p>
          <div style={{ marginTop: '24px' }}>
            <PortfolioAccordion />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <p className="section-kicker">Model</p>
          <h2>Our consulting model</h2>
          <p className="lead">
            COSOB CONSULTING applies a <strong>three-tier integrated delivery model</strong>—linked from household
            to enterprise-scale change.
          </p>
          <div className="grid-3" style={{ marginTop: '28px' }}>
            {CONSULTING_MODEL_TIERS.map((tier) => (
              <article className="card" key={tier.title}>
                <h3>{tier.title}</h3>
                <ul style={{ margin: '12px 0 0', paddingLeft: '1.2em', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                  {tier.bullets.map((b) => (
                    <li key={b} style={{ marginBottom: '8px' }}>
                      {b}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <p className="section-kicker">Evidence</p>
          <h2>Market gaps we help close</h2>
          <p className="lead">
            Increasing investment alone is not enough when delivery remains fragmented—COSOB CONSULTING is positioned
            to close systemic gaps through integrated, execution-focused engagements.
          </p>
          <ul className="list-check" style={{ marginTop: '16px', maxWidth: '62ch' }}>
            {MARKET_GAPS.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <p className="section-kicker">Focus &amp; reach</p>
          <h2>Operational themes</h2>
          <figure className="inline-banner">
            <img src={IMG.whoTraining} alt="" aria-hidden decoding="async" width={1400} height={467} loading="lazy" />
          </figure>
          <div className="chip-row" style={{ marginTop: '20px' }}>
            {SECTORS.map((s) => (
              <span className="chip" key={s}>
                {s}
              </span>
            ))}
          </div>

          <h2 style={{ marginTop: '48px', fontSize: '1.35rem' }}>Geographic presence</h2>
          <p className="lead">
            <strong>Headquarters:</strong> Mogadishu, Somalia.
            <br />
            <strong>Operational reach:</strong> Federal Member States and emerging urban hubs.
            <br />
            <strong>Regional ambition:</strong> Horn of Africa expansion coordinated with counterpart demand and access feasibility.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <p className="section-kicker">Ecosystem</p>
          <h2>Partnerships</h2>
          <p className="lead">{PARTNER_TYPES_SUMMARY}</p>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <p className="section-kicker">Structure</p>
          <h2>Organizational structure</h2>
          <div className="grid-2" style={{ marginTop: '12px', maxWidth: '42rem' }}>
            <ul className="list-check">
              {ORG_STRUCTURE_ROLES.map((role) => (
                <li key={role}>{role}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <p className="section-kicker">Governance</p>
          <h2>Governance &amp; compliance</h2>
          <p className="lead">COSOB CONSULTING adheres to:</p>
          <ul className="list-check" style={{ marginTop: '12px', maxWidth: '48ch' }}>
            <li>Somali regulatory frameworks</li>
            <li>Donor compliance standards</li>
            <li>Financial transparency and accountability systems</li>
            <li>Anti-corruption and ethical business practices</li>
          </ul>
        </div>
      </section>
    </>
  )
}
