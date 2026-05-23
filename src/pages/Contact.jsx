import { IMG } from '../constants/images'

const MAIL_TO =
  'mailto:info@cosobconsulting.com?subject=Inquiry%20-%20COSOB%20CONSULTING'

export default function Contact() {
  return (
    <>
      <div className="page-banner page-banner-contact">
        <img src={IMG.contactCollab} alt="" aria-hidden decoding="async" />
        <div className="page-banner-gradient page-banner-gradient-heavy" aria-hidden />
        <div className="page-banner-caption">
          <h1 className="page-title">Contact</h1>
          <p className="page-subtitle">
            Head office Mogadishu — programmes across Somalia and with international partners.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="section-inner split-with-media">
          <figure className="split-photo split-photo-soft">
            <img
              src={IMG.heroTeam}
              alt=""
              aria-hidden="true"
              loading="lazy"
              width={880}
              height={587}
            />
          </figure>
          <div>
            <p className="section-kicker">Partnerships</p>
            <h2>Partner with COSOB CONSULTING</h2>
            <p className="lead">
              Connect on economic policy diagnostics, workforce and TVET pathways, SME systems,
              financial inclusion, and programme MEL—we scope delivery options and timelines to your mandate.
            </p>
            <ul className="list-check contact-bullets" style={{ marginTop: '18px', maxWidth: '48ch' }}>
              <li>Multistakeholder programme design or delivery support.</li>
              <li>Diagnostics, feasibility, and donor-funded initiative structuring.</li>
              <li>Employer-linked training and enterprise productivity engagements.</li>
            </ul>
            <div className="hero-actions" style={{ marginTop: '24px' }}>
              <a className="btn btn-primary" href={MAIL_TO}>
                Email us
              </a>
            </div>
            <div className="lead muted-small" style={{ marginTop: '28px', marginBottom: 0 }}>
              <p style={{ margin: '0 0 10px' }}>
                <strong>Head office:</strong> Mogadishu, Somalia
              </p>
              <p style={{ margin: '0 0 10px' }}>
                <strong>Email:</strong>{' '}
                <a href="mailto:info@cosobconsulting.com">info@cosobconsulting.com</a>
              </p>
              <p style={{ margin: '0 0 10px' }}>
                <strong>Phone:</strong> +252 XXX XXX XXX
              </p>
              <p style={{ margin: 0 }}>
                <strong>Website:</strong>{' '}
                <a href="https://www.cosobconsulting.com" target="_blank" rel="noopener noreferrer">
                  www.cosobconsulting.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
