import { Link } from 'react-router-dom'

const variants = {
  primary: 'bg-burgundy text-white hover:bg-burgundy-dark',
  gold: 'bg-gold text-charcoal hover:bg-gold-light',
  outline: 'border border-white/70 text-white hover:bg-white hover:text-burgundy',
  ghost: 'border border-burgundy text-burgundy hover:bg-burgundy hover:text-white',
}

export default function Button({ to, variant = 'primary', className = '', children, ...rest }) {
  const cls = `inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${variants[variant]} ${className}`
  return to
    ? <Link to={to} className={cls} {...rest}>{children}</Link>
    : <button className={cls} {...rest}>{children}</button>
}
