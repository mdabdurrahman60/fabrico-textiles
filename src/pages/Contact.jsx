import { useState } from 'react'
import { CheckCircle2, MapPin, Send } from 'lucide-react'
import { images } from '../data/images'
import { contact } from '../data/content'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import Reveal from '../components/Reveal'

const empty = { name: '', company: '', email: '', phone: '', subject: '', message: '' }
const fields = [
  { k: 'name', label: 'Full Name', type: 'text', req: true },
  { k: 'company', label: 'Company Name', type: 'text' },
  { k: 'email', label: 'Email Address', type: 'email', req: true },
  { k: 'phone', label: 'Phone Number', type: 'tel' },
  { k: 'subject', label: 'Subject', type: 'text', req: true, wide: true },
]
const input = 'mt-2 w-full border border-charcoal/20 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-burgundy focus:ring-1 focus:ring-burgundy aria-[invalid=true]:border-red-700'

export default function Contact() {
  const [f, setF] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const x = {}
    if (!f.name.trim()) x.name = 'Enter your full name.'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) x.email = 'Enter a valid email address, like name@company.com.'
    if (f.phone && !/^[+\d\s()-]{7,}$/.test(f.phone)) x.phone = 'Enter a valid phone number.'
    if (!f.subject.trim()) x.subject = 'Add a subject for your inquiry.'
    if (f.message.trim().length < 10) x.message = 'Write at least 10 characters.'
    setErrors(x)
    if (Object.keys(x).length === 0) {
      // Frontend-only demo: connect to your API / email service here later.
      setSent(true)
      setF(empty)
    } else setSent(false)
  }

  const Err = ({ k }) => errors[k] ? <p id={`${k}-err`} role="alert" className="mt-1 text-xs text-red-700">{errors[k]}</p> : null

  return (
    <>
      <PageHero title="Let's Connect" subtitle="Tell us what you're looking for and our team will get back to you." image={images.contactHero} />

      <section className="relative z-10 -mt-14 pb-10">
        <div className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {contact.map(({ icon: Icon, label, value }) => (
            <article key={label} className="border-t-2 border-gold bg-white p-7 shadow-lg">
              <Icon size={26} strokeWidth={1.4} className="text-burgundy" />
              <h2 className="mt-4 font-display text-sm uppercase tracking-[0.2em] text-burgundy">{label}</h2>
              <p className="mt-2 text-sm text-charcoal/70">{value}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section bg-white !pt-16">
        <div className="container-x max-w-4xl">
          <SectionHeading eyebrow="Send an Inquiry" title="How Can We Help?" />
          <Reveal>
            {sent && (
              <div role="status" className="mb-8 flex items-start gap-3 border border-gold bg-cream p-5 text-sm text-burgundy">
                <CheckCircle2 className="mt-0.5 shrink-0 text-gold" size={20} />
                <p>Thank you. Your inquiry was received (demo only: no message has been sent yet).</p>
              </div>
            )}
            <form onSubmit={submit} noValidate className="grid gap-6 border border-burgundy/10 bg-cream p-6 sm:grid-cols-2 sm:p-10">
              {fields.map(({ k, label, type, req, wide }) => (
                <div key={k} className={wide ? 'sm:col-span-2' : ''}>
                  <label htmlFor={k} className="text-xs font-semibold uppercase tracking-[0.15em] text-charcoal/80">{label}{req && <span className="text-burgundy"> *</span>}</label>
                  <input id={k} type={type} value={f[k]} onChange={set(k)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `${k}-err` : undefined} className={input} />
                  <Err k={k} />
                </div>
              ))}
              <div className="sm:col-span-2">
                <label htmlFor="message" className="text-xs font-semibold uppercase tracking-[0.15em] text-charcoal/80">Message <span className="text-burgundy">*</span></label>
                <textarea id="message" rows={6} value={f.message} onChange={set('message')} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-err' : undefined} className={input} />
                <Err k="message" />
              </div>
              <div className="sm:col-span-2">
                <Button type="submit">Submit Inquiry <Send size={16} /></Button>
              </div>
            </form>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream pb-20 md:pb-28">
        <div className="container-x pt-20">
          {/* Replace this block with a Google Maps <iframe src="..." className="h-full w-full" loading="lazy" /> */}
          <div className="weave relative flex h-80 items-center justify-center border border-gold/40 text-center text-white md:h-96" role="img" aria-label="Map placeholder">
            <div className="bg-burgundy-dark/80 px-8 py-6">
              <MapPin className="mx-auto text-gold" size={32} strokeWidth={1.4} />
              <p className="mt-3 font-display text-lg uppercase tracking-widest">Map Placeholder</p>
              <p className="mt-1 text-sm text-white/70">Add the Google Maps embed here</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
