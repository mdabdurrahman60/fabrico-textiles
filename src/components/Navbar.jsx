import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import logo from '../assets/logo.png'
import Button from './Button'
import { nav } from '../data/content'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const linkCls = ({ isActive }) =>
    `border-b-2 pb-1 text-xs font-semibold uppercase tracking-[0.2em] transition-colors ${
      isActive ? 'border-gold text-burgundy' : 'border-transparent text-charcoal/70 hover:text-burgundy'
    }`

  return (
    <header className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur transition-shadow ${scrolled ? 'border-burgundy/10 shadow-md' : 'border-transparent'}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:bg-white focus:p-2">Skip to content</a>
      <div className="container-x flex h-20 items-center justify-between">
        <Link to="/" aria-label="FABRICO Textiles Ltd. home" onClick={() => setOpen(false)}>
          <img src={logo} alt="FABRICO Textiles Ltd." className="h-12 w-auto md:h-14" />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-10 md:flex">
          {nav.map((n) => <NavLink key={n.to} to={n.to} end className={linkCls}>{n.label}</NavLink>)}
          <Button to="/contact" className="!py-3">Get in Touch</Button>
        </nav>
        <button className="p-2 text-burgundy md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>
      {open && (
        <nav aria-label="Mobile" className="border-t border-burgundy/10 bg-white md:hidden">
          <div className="container-x flex flex-col gap-5 py-6">
            {nav.map((n) => <NavLink key={n.to} to={n.to} end className={linkCls} onClick={() => setOpen(false)}>{n.label}</NavLink>)}
            <Button to="/contact" onClick={() => setOpen(false)}>Get in Touch</Button>
          </div>
        </nav>
      )}
    </header>
  )
}
