export default function SectionHeading({ eyebrow, title, text, align = 'center', light = false, className = 'mb-12' }) {
  const center = align === 'center'
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : 'text-left'} ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className={`mt-4 font-display text-3xl uppercase leading-tight tracking-wider sm:text-4xl ${light ? 'text-white' : 'text-burgundy'}`}>{title}</h2>
      <span className={`mt-6 block h-px w-16 bg-gold ${center ? 'mx-auto' : ''}`} />
      {text && <p className={`mt-6 leading-relaxed ${light ? 'text-white/75' : 'text-charcoal/70'}`}>{text}</p>}
    </div>
  )
}
