import Button from './Button'
import Reveal from './Reveal'

export default function CtaBanner({ title, text, button, to = '/contact' }) {
  return (
    <section className="relative overflow-hidden bg-burgundy py-24 text-center text-white">
      <div className="weave absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-px bg-gold/70" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gold/70" aria-hidden="true" />
      <div className="container-x relative">
        <Reveal className="mx-auto max-w-3xl">
          <span className="mx-auto mb-8 block h-px w-16 bg-gold" />
          <h2 className="font-display text-3xl uppercase leading-tight tracking-wider sm:text-5xl">{title}</h2>
          {text && <p className="mx-auto mt-6 max-w-xl text-lg text-white/80">{text}</p>}
          <Button to={to} variant="gold" className="mt-10">{button}</Button>
        </Reveal>
      </div>
    </section>
  )
}
