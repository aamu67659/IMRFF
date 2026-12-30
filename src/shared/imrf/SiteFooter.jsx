import { Link } from 'react-router-dom'

export default function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="imrf-site-footer">
      <div className="imrf-site-footer__inner">
        <div className="imrf-site-footer__brand">
          <span className="imrf-site-footer__logo-mark">IM</span>
          <div>
            <p className="imrf-site-footer__name">IMRF</p>
            <p className="imrf-site-footer__tagline">Innovative Mobile &amp; Radio Frequency</p>
          </div>
        </div>

        <div className="imrf-site-footer__columns">
          <div className="imrf-site-footer__col">
            <h4>Company</h4>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="imrf-site-footer__col">
            <h4>Products</h4>
            <Link to="/products">All Products</Link>
            <Link to="/products">Couple</Link>
            <Link to="/products">Devices</Link>
          </div>
        </div>
      </div>

      <div className="imrf-site-footer__bottom">
        <p>&copy; {year} IMRF. All rights reserved.</p>
      </div>
    </footer>
  )
}