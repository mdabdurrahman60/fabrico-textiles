import ImageCard from './ImageCard'
import Reveal from './Reveal'

export default function PageHero({ title, subtitle, image }) {
  return (
    <section className="relative isolate flex min-h-[48vh] items-center justify-center overflow-hidden text-center text-white">
      <ImageCard src={image} eager className="absolute inset-0 -z-10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-charcoal/80 to-burgundy-dark/80" />
      <div className="container-x py-24">
        <Reveal>
          <p className="eyebrow">FABRICO Textiles Ltd.</p>
          <h1 className="mt-4 font-display text-4xl uppercase tracking-[0.15em] sm:text-6xl">{title}</h1>
          <span className="mx-auto my-6 block h-px w-20 bg-gold" />
          {subtitle && <p className="mx-auto max-w-xl text-lg text-white/80">{subtitle}</p>}
        </Reveal>
      </div>
    </section>
  )
}
