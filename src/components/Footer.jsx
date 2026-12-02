import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'
import { nav, company, contact, socials } from '../data/content'

export default function Footer() {
  return (
    <footer className="bg-burgundy-dark text-white/75">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          {/* White plate keeps the original logo colours intact on the dark footer */}
          <Link to="/" aria-label="FABRICO Textiles Ltd. home" className="inline-block bg-white px-4 py-3">
            <img src={logo} alt="FABRICO Textiles Ltd." className="h-12 w-auto" />
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-relaxed">{company.short}</p>
          <div className="mt-6 flex gap-3">
            {socials.map(({ icon: Icon, label, href }) => (
              <a key={label} href={href} aria-label={label} className="flex h-10 w-10 items-center justify-center border border-white/25 text-white transition-colors hover:border-gold hover:text-gold">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
        <div className="md:col-span-3">
          <h2 className="font-display text-sm uppercase tracking-[0.25em] text-gold">Quick Links</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {nav.map((n) => <li key={n.to}><Link to={n.to} className="transition-colors hover:text-gold">{n.label}</Link></li>)}
          </ul>
        </div>
        <div className="md:col-span-4">
          <h2 className="font-display text-sm uppercase tracking-[0.25em] text-gold">Contact</h2>
          <ul className="mt-5 space-y-4 text-sm">
            {contact.map(({ icon: Icon, label, value }) => (
              <li key={label} className="flex items-start gap-3"><Icon size={18} className="mt-0.5 shrink-0 text-gold" /><span><span className="sr-only">{label}: </span>{value}</span></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs tracking-wider">
        &copy; {new Date().getFullYear()} FABRICO Textiles Ltd. All rights reserved.
      </div>
    </footer>
  )
}
