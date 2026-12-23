import { Link } from 'react-router-dom'
import { navItems } from '../data/navigation.js'
import { site } from '../data/siteContent.js'
import { getWhatsAppUrl } from '../lib/contact.js'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand" data-reveal>
          <Link to="/" state={{ from: '/' }} className="site-footer__logo-link">
            <img
              className="site-footer__logo"
              src="/images/brand/seasonone-logo.png"
              alt="SeasonOne Entertainment Café"
              loading="lazy"
              decoding="async"
              draggable="false"
            />
          </Link>
          <p className="site-footer__tag">{site.tagline}</p>
          <p className="site-footer__promise">{site.promise}</p>
        </div>

        <nav className="site-footer__nav" aria-label="Footer" data-reveal data-delay="100">
          {navItems.map((item) => (
            <Link key={item.id} to={item.path} state={{ from: '/' }}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="site-footer__meta" data-reveal data-delay="200">
          <p>
            {site.city} · {site.region}
          </p>
          <a
            href={getWhatsAppUrl('Hi SeasonOne! I would like to make an enquiry.')}
            target="_blank"
            rel="noopener noreferrer"
          >
            Enquire on WhatsApp
          </a>
          <p className="site-footer__note">
            © {new Date().getFullYear()} SeasonOne. Enquiries are not confirmed bookings.
          </p>
        </div>
      </div>
    </footer>
  )
}
