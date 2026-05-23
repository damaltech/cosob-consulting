import { Link } from 'react-router-dom'

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <img src="/logo.png" alt="" width="96" height="96" />
          <div>
            <h3>COSOB CONSULTING</h3>
            <p>
              Economic development · Human capital · Private sector · Financial inclusion · Mogadishu,
              Somalia.
            </p>
          </div>
        </div>
        <div className="footer-contact">
          <strong>Contact</strong>
          <a href="mailto:info@cosobconsulting.com">info@cosobconsulting.com</a>
          <br />
          <Link to="/contact">Full contact →</Link>
        </div>
      </div>
      <div className="footer-bottom">
        © {year} COSOB CONSULTING. Content aligns with COSOB CONSULTING_PROFILE_V1.
      </div>
    </footer>
  )
}
