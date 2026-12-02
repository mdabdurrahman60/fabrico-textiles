import { images } from '../data/images'
import { company, mission, process, values } from '../data/content'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import ImageCard from '../components/ImageCard'
import Reveal from '../components/Reveal'
import CtaBanner from '../components/CtaBanner'

export default function About() {
  return (
    <>
      <PageHero title="About FABRICO" subtitle="Connecting Quality, Sourcing and Opportunity." image={images.aboutHero} />

      <section className="section bg-white">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <Reveal className="relative">
            <div className="absolute -bottom-5 left-[-20px] h-full w-full border border-gold/60" aria-hidden="true" />
            <ImageCard src={images.aboutWho} alt="Fabric stock and textile materials" className="relative aspect-[4/5] w-full" />
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading align="left" eyebrow="Who We Are" title="Fabric Sourcing, Importing and Distribution" className="mb-8" />
            {company.who.map((p) => <p key={p} className="mb-5 leading-[1.8] text-charcoal/75">{p}</p>)}
          </Reveal>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeading align="left" eyebrow="Our Story" title="Purpose-Led Sourcing, Built on Trust" className="mb-0" />
            </div>
          </Reveal>
          <Reveal delay={120} className="space-y-6 lg:col-span-7">
            {company.story.map((p, i) => (
              <p key={p} className={`font-serif text-lg leading-[1.9] text-charcoal/80 ${i === 0 ? 'first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.85] first-letter:text-burgundy' : ''}`}>{p}</p>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Mission & Vision" title="What Guides Us" />
          <div className="grid gap-6 md:grid-cols-2">
            {mission.map((m, i) => (
              <Reveal key={m.title} delay={i * 100}>
                <article className={`h-full p-10 sm:p-12 ${i === 0 ? 'bg-burgundy text-white' : 'border border-burgundy/15 bg-cream text-charcoal'}`}>
                  <m.icon size={36} strokeWidth={1.3} className="text-gold" />
                  <h3 className={`mt-6 font-display text-2xl uppercase tracking-wider ${i === 0 ? 'text-white' : 'text-burgundy'}`}>{m.title}</h3>
                  <span className="my-5 block h-px w-12 bg-gold" />
                  <p className={`leading-[1.8] ${i === 0 ? 'text-white/80' : 'text-charcoal/75'}`}>{m.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container-x">
          <SectionHeading eyebrow="How We Work" title="Our Business Process" />
          <ol className="relative grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div className="absolute left-0 right-0 top-8 hidden h-px bg-gold/50 lg:block" aria-hidden="true" />
            {process.map((s, i) => (
              <li key={s.title} className="relative text-center">
                <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold bg-white font-display text-xl text-burgundy">{i + 1}</span>
                <h3 className="mt-6 font-display text-lg uppercase leading-snug tracking-wider text-burgundy">{s.title}</h3>
                <p className="mx-auto mt-3 max-w-[16rem] text-sm leading-relaxed text-charcoal/70">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Our Core Values" title="What We Stand For" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 80}>
                <article className="group h-full border border-burgundy/10 p-8 text-center transition duration-300 hover:-translate-y-2 hover:border-gold hover:shadow-xl">
                  <v.icon size={34} strokeWidth={1.3} className="mx-auto text-gold" />
                  <h3 className="mt-5 font-display text-xl uppercase tracking-wider text-burgundy">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{v.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner title="Let's Grow Together." button="Contact Us" />
    </>
  )
}
