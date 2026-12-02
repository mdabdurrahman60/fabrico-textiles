import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { images } from '../data/images'
import { company, services, gallery, why } from '../data/content'
import Button from '../components/Button'
import SectionHeading from '../components/SectionHeading'
import ImageCard from '../components/ImageCard'
import Reveal from '../components/Reveal'
import CtaBanner from '../components/CtaBanner'
import SourcingMap from '../components/SourcingMap'

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[90vh] items-center overflow-hidden text-white">
        <ImageCard src={images.heroHome} eager className="absolute inset-0 -z-10" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal/90 via-burgundy-dark/70 to-charcoal/20" />
        <div className="container-x py-28">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">Textile Sourcing &amp; Distribution</p>
            <span className="my-7 block h-px w-20 bg-gold" />
            <h1 className="font-display text-4xl uppercase leading-[1.1] tracking-wider sm:text-5xl lg:text-7xl">
              Connecting Global Textile Excellence.
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">{company.heroText}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button to="/about" variant="gold">Explore Our Company <ArrowRight size={16} /></Button>
              <Button to="/contact" variant="outline">Contact Us</Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Introduction */}
      <section className="section bg-white">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <Reveal className="relative lg:pr-5">
            <div className="absolute -bottom-5 left-[-20px] h-full w-full border border-gold/60" aria-hidden="true" />
            <ImageCard src={images.introRolls} alt="Rolls of fabric in storage" className="relative aspect-[4/5] w-full" />
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading align="left" eyebrow="Who We Are" title="A Trusted Link Between Global Mills and Local Business" className="mb-8" />
            {company.intro.map((p) => <p key={p} className="mb-5 leading-[1.8] text-charcoal/75">{p}</p>)}
            <Button to="/about" className="mt-6">Discover Our Story</Button>
          </Reveal>
        </div>
      </section>

      {/* What we do */}
      <section className="section bg-cream">
        <div className="container-x">
          <SectionHeading eyebrow="What We Do" title="From International Mills to Your Business" />
          <div className="grid gap-6 md:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 100}>
                <article className="group h-full border border-burgundy/10 bg-white p-9 transition duration-300 hover:-translate-y-2 hover:border-gold hover:shadow-xl">
                  <span className="flex h-14 w-14 items-center justify-center bg-burgundy text-gold transition-colors group-hover:bg-gold group-hover:text-burgundy">
                    <s.icon size={26} strokeWidth={1.5} />
                  </span>
                  <h3 className="mt-7 font-display text-xl uppercase tracking-wider text-burgundy">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{s.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Fabric gallery */}
      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Collections" title="Fabrics We Work With" text="A look at the fabric categories we source and supply. Demonstration images shown." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((g, i) => (
              <Reveal key={g.title} delay={(i % 3) * 100}>
                <figure className="group relative aspect-[4/5] overflow-hidden">
                  <ImageCard src={images[g.image]} alt={`${g.title} sample`} className="absolute inset-0" imgClassName="group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-burgundy-dark/85 via-transparent to-transparent" />
                  <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <span className="block h-px w-8 bg-gold transition-all duration-500 group-hover:w-16" />
                    <h3 className="mt-3 font-display text-lg uppercase tracking-widest">{g.title}</h3>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Global sourcing */}
      <section className="section bg-burgundy-dark text-white">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <SectionHeading align="left" light eyebrow="Global Sourcing" title="Sourced Abroad. Delivered Locally." className="mb-8" />
            <p className="mb-8 leading-[1.8] text-white/75">
              We source fabrics from manufacturers and suppliers in China and other international markets, manage their importation, and distribute them to businesses and customers across Bangladesh.
            </p>
            <ul className="space-y-4 text-sm">
              {['Fabrics sourced from China and other international markets', 'Imported and supplied to the local market', 'Distributed to businesses across Bangladesh'].map((t) => (
                <li key={t} className="flex items-start gap-3"><CheckCircle2 size={20} className="mt-0.5 shrink-0 text-gold" />{t}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120} className="border border-gold/30 bg-black/20 p-4 sm:p-8">
            <SourcingMap />
          </Reveal>
        </div>
      </section>

      {/* Why FABRICO */}
      <section className="section bg-cream">
        <div className="container-x">
          <SectionHeading eyebrow="Why Choose FABRICO" title="A Partner You Can Depend On" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {why.map((w, i) => (
              <Reveal key={w.title} delay={i * 80}>
                <article className="group h-full border-t-2 border-gold/40 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-burgundy hover:shadow-xl">
                  <w.icon size={34} strokeWidth={1.4} className="text-burgundy" />
                  <h3 className="mt-6 font-display text-lg uppercase leading-snug tracking-wider text-burgundy">{w.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{w.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Let's Build Stronger Textile Partnerships."
        text="Looking for a reliable fabric sourcing and distribution partner? Let's start a conversation."
        button="Contact Our Team"
      />
    </>
  )
}
