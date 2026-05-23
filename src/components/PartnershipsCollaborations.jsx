import { Link } from 'react-router-dom'

/** Sample marks only—not real partner crests—aligned to profile partner archetypes until official assets are uploaded. */
const SAMPLE_PARTNERS = [
  { id: 'p1', initials: 'FG', label: 'Federal institutions (demo)' },
  { id: 'p2', initials: 'NEC', label: 'NEC policy counterpart (demo)' },
  { id: 'p3', initials: 'UN', label: 'UN programme window (demo)' },
  { id: 'p4', initials: 'WB', label: 'World Bank TA (demo)' },
  { id: 'p5', initials: 'IN', label: 'INGO consortium (demo)' },
  { id: 'p6', initials: 'FI', label: 'Finance & SME network (demo)' },
  { id: 'p7', initials: 'PS', label: 'Private sector federation (demo)' },
  { id: 'p8', initials: 'TV', label: 'Skills / TVET circle (demo)' },
  { id: 'p9', initials: 'LED', label: 'LED municipal sample (demo)' },
  { id: 'p10', initials: 'HO', label: 'Horn economic corridor (demo)' },
]

function SampleLogoBadge({ initials, label, tint }) {
  return (
    <div className={`partner-sample-logo partner-sample-logo--tint-${tint}`}>
      <span className="partner-sample-logo__mark" aria-hidden>
        {initials}
      </span>
      <span className="partner-sample-logo__name">{label}</span>
    </div>
  )
}

export function PartnershipsCollaborations() {
  const loopPairs = [...SAMPLE_PARTNERS, ...SAMPLE_PARTNERS]

  return (
    <section
      className="partners-collab-section"
      aria-labelledby="partners-collab-heading"
    >
      <div className="partners-collab-art">
        <div className="partners-collab-art__bg" aria-hidden />
        <div className="partners-collab-art__veil" aria-hidden />
        <div className="partners-collab-art__inner section-inner">
          <h2 id="partners-collab-heading" className="partners-collab-title">
            Partnerships &amp; collaborations
          </h2>
          <p className="partners-collab-lead">
            COSOB CONSULTING collaborates with federal government institutions—including the NEC as a
            complementary policy counterpart—alongside donors, financiers, and private actors to deepen
            impact and coherence across Somalia&apos;s economy.
          </p>
          <Link className="btn btn-partners-cta" to="/contact">
            Partner with us
          </Link>
        </div>
      </div>

      <div className="partners-marquee-shell">
        <p className="visually-hidden">
          Illustrative placeholders that reflect partner categories from the COSOB CONSULTING profile; replace these
          tokens with authorised logos where required.
        </p>
        <div className="partners-marquee" aria-hidden="true">
          <div className="partners-marquee-track">
            {loopPairs.map((p, idx) => (
              <SampleLogoBadge
                key={`${p.id}-${idx}`}
                initials={p.initials}
                label={p.label}
                tint={idx % 4}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
