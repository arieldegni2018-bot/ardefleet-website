import { useState } from 'react'
import logo from './assets/ARDE LOGO.jpg'

/* ---------- Shared business facts ---------- */

const PHONE_DISPLAY = '980-309-8625'
const PHONE_TEL = 'tel:9803098625'
const EMAIL = 'arieldegni2018@gmail.com'
const LOCATION = '4111-E Rose Lake Dr #7440, Charlotte, NC 28217'
const TAGLINE = 'Reliable. Efficient. Everywhere.'
const NOTICE = 'Email or call us 2 days before for any delivery.'

const HOURS = [
  { day: 'Monday', time: '8:00 a.m. – 6:00 p.m.', closed: false },
  { day: 'Tuesday', time: 'CLOSED', closed: true },
  { day: 'Wednesday', time: '8:00 a.m. – 6:00 p.m.', closed: false },
  { day: 'Thursday', time: '8:00 a.m. – 6:00 p.m.', closed: false },
  { day: 'Friday', time: '8:00 a.m. – 6:00 p.m.', closed: false },
  { day: 'Saturday', time: '8:00 a.m. – 2:00 p.m.', closed: false },
  { day: 'Sunday', time: 'CLOSED', closed: true },
]

const AREAS = [
  'Charlotte',
  'Huntersville',
  'Concord',
  'Mooresville',
  'Cornelius',
  'Davidson',
  'Kannapolis',
  'Matthews',
  'Mint Hill',
  'Gastonia',
]

const SERVICES = [
  {
    icon: '📦',
    title: 'Next-Day Delivery',
    text: 'Orders picked up today arrive at your customer\u2019s door tomorrow.',
  },
  {
    icon: '🗓️',
    title: 'Two-Day Delivery',
    text: 'A lower-cost option when tomorrow is not urgent.',
  },
  {
    icon: '🚚',
    title: 'Scheduled Pickup & Drop-Off',
    text: 'Choose your day and time window; we come to you.',
  },
  {
    icon: '💬',
    title: 'Text Updates',
    text: 'Two-way text updates from pickup to doorstep.',
  },
  {
    icon: '📸',
    title: 'Photo Proof of Delivery',
    text: 'A photo at the door on every delivery.',
  },
  {
    icon: '↩️',
    title: 'Doorstep Returns Pickup',
    text: 'We collect returns from your customer\u2019s door.',
  },
]

const WHY_POINTS = [
  {
    title: 'Talk to a real person',
    text: 'Call or text 980-309-8625 \u2014 no app, no ticket queue.',
  },
  {
    title: 'You pick the time',
    text: 'Scheduled pickup windows, not whoever happens to be nearby.',
  },
  {
    title: 'Photo proof on every delivery',
    text: 'A photo at the door, with text updates along the way.',
  },
  {
    title: 'Built for Charlotte stores',
    text: 'Local shops, auction buyers, and online sellers \u2014 not just restaurant runs.',
  },
]

const INDUSTRIES = [
  {
    title: 'Retail Delivery',
    text: 'Local stores and auction buyers \u2014 we pick up and deliver your customers\u2019 orders.',
  },
  {
    title: 'Auto Parts Delivery',
    text: 'Parts, tires, and supplies delivered to shops and customers around Charlotte.',
  },
  {
    title: 'E-Commerce Delivery',
    text: 'Online sellers \u2014 we deliver your orders to your customers\u2019 doors.',
  },
  {
    title: 'Small Business Courier Services',
    text: 'Documents, packages, and supplies for small businesses that need a reliable courier.',
  },
]

const TRUST_LINE =
  'ARDE Fleet is the trade name of Ariel\u2019s Group Consulting Inc, a North Carolina corporation. USDOT 4279503 (intrastate).'

function makeRefCode() {
  const now = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  const date = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`
  const time = `${pad(now.getHours())}${pad(now.getMinutes())}`
  return `ARDE-${date}-${time}`
}

function buildMailto(subject, lines) {
  const body = lines.map(([label, value]) => `${label}: ${value || '—'}`).join('\n')
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

/* ---------- Header & footer (on every page) ---------- */

function Header({ page, goTo }) {
  return (
    <header className="site-header">
      <div className="container">
        <div className="header-top">
          <button className="brand" onClick={() => goTo('home')} aria-label="ARDE Fleet — home">
            <img className="brand-logo" src={logo} alt="ARDE Fleet logo" />
            <span>
              <span className="brand-name">ARDE FLEET</span>
              <br />
              <span className="brand-tagline">{TAGLINE}</span>
            </span>
          </button>
          <div className="header-contact">
            <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <span className="header-location">{LOCATION}</span>
          </div>
        </div>
        <nav className="main-nav" aria-label="Main navigation">
          <button
            className={page === 'home' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => goTo('home')}
          >
            Home
          </button>
          <button
            className={page === 'quote' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => goTo('quote')}
          >
            Request Delivery
          </button>
          <button
            className={page === 'partners' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => goTo('partners')}
          >
            Partner With Us
          </button>
          <button className="nav-btn nav-cta" onClick={() => goTo('quote')}>
            Request a Quote
          </button>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <img src={logo} alt="ARDE Fleet logo" />
              <span>
                <span className="brand-name">ARDE FLEET</span>
                <br />
                <span className="brand-tagline">{TAGLINE}</span>
              </span>
            </div>
            <p>
              Local cargo-van pickup and delivery in the Charlotte area.
              Next-day and two-day delivery, scheduled pickup and drop-off,
              and photo proof on every delivery.
            </p>
          </div>
          <div>
            <h3>Contact</h3>
            <p>
              Phone: <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
            </p>
            <p>
              Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
            <p>{LOCATION}</p>
          </div>
          <div>
            <h3>Hours</h3>
            {HOURS.map((h) => (
              <p key={h.day}>
                {h.day}: <strong>{h.time}</strong>
              </p>
            ))}
          </div>
        </div>
        <p className="footer-trust">{TRUST_LINE}</p>
        <div className="footer-notice">
          <strong>Please note:</strong> {NOTICE}
          <br />
          &copy; {new Date().getFullYear()} ARDE Fleet. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

/* ---------- Shared bits ---------- */

function ServicesGrid() {
  return (
    <div className="services-grid">
      {SERVICES.map((s) => (
        <article className="service-card" key={s.title}>
          <div className="service-icon" aria-hidden="true">
            {s.icon}
          </div>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </article>
      ))}
    </div>
  )
}

function ContactStrip() {
  return (
    <div className="contact-strip">
      <div>
        <h2>Get in touch</h2>
        <p>
          Call us at <a href={PHONE_TEL}>{PHONE_DISPLAY}</a> or email us at{' '}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
        <p>{LOCATION}</p>
        <p>
          <strong>Please note:</strong> {NOTICE}
        </p>
      </div>
      <div>
        <h3>Business hours</h3>
        <table className="hours-table">
          <tbody>
            {HOURS.map((h) => (
              <tr key={h.day} className={h.closed ? 'closed' : ''}>
                <td>{h.day}</td>
                <td>{h.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

/* ---------- Home page ---------- */

function HomePage({ goTo }) {
  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero-logo">
            <img src={logo} alt="ARDE Fleet logo" />
          </div>
          <h1>ARDE FLEET</h1>
          <p className="hero-tagline">{TAGLINE}</p>
          <p className="hero-headline">
            Reliable Last-Mile Delivery Solutions for Charlotte Businesses.
          </p>
          <div className="hero-contact">
            <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <span>{LOCATION}</span>
          </div>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => goTo('quote')}>
              Request a Quote
            </button>
            <button className="btn btn-outline" onClick={() => goTo('partners')}>
              Partner With Us
            </button>
          </div>
        </div>
      </section>

      <section className="section why-section">
        <div className="container">
          <h2 className="section-title">Why ARDE Fleet?</h2>
          <p className="section-sub">Not an app. A local team you can call.</p>
          <div className="services-grid">
            {WHY_POINTS.map((w) => (
              <article className="service-card" key={w.title}>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">How it works</h2>
          <p className="section-sub">
            Three simple steps from your door to your customer&rsquo;s door.
          </p>
          <div className="steps">
            <div className="step">
              <span className="step-number">1</span>
              <h3>Request your quote</h3>
              <p>
                Tell us what you need picked up and where it is going. Quotes
                are handled by phone or email.
              </p>
            </div>
            <div className="step">
              <span className="step-number">2</span>
              <h3>We confirm your pickup time</h3>
              <p>
                We confirm your day and time window, then come to you for
                pickup.
              </p>
            </div>
            <div className="step">
              <span className="step-number">3</span>
              <h3>We deliver with photo proof</h3>
              <p>
                We pick up, deliver, and send a photo proof at the door —
                with text updates along the way.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">What we do</h2>
          <p className="section-sub">
            Local pickup and delivery, done the way your customers expect.
          </p>
          <ServicesGrid />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">Industries we serve</h2>
          <p className="section-sub">
            Specialized delivery for the businesses that need it most.
          </p>
          <div className="services-grid">
            {INDUSTRIES.map((ind) => (
              <article className="service-card" key={ind.title}>
                <h3>{ind.title}</h3>
                <p>{ind.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="areas">
            <h2 className="section-title">Where we deliver</h2>
            <p className="section-sub" style={{ marginBottom: 0 }}>
              Serving the Charlotte area and nearby towns.
            </p>
            <div className="area-chips">
              {AREAS.map((a) => (
                <span className="area-chip" key={a}>
                  {a}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <ContactStrip />
        </div>
      </section>
    </>
  )
}

/* ---------- Customer Log page (quote form) ---------- */

const EMPTY_QUOTE = {
  name: '',
  phone: '',
  email: '',
  pickupAddress: '',
  dropOffAddress: '',
  pickupDate: '',
  timeWindow: 'Morning',
  items: '',
}

function QuotePage() {
  const [form, setForm] = useState(EMPTY_QUOTE)
  const [submitted, setSubmitted] = useState(null)

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted({ ...form, ref: makeRefCode() })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (submitted) {
    const lines = [
      ['Name', submitted.name],
      ['Phone', submitted.phone],
      ['Email', submitted.email],
      ['Pickup address', submitted.pickupAddress],
      ['Drop-off address', submitted.dropOffAddress],
      ['Pickup date', submitted.pickupDate],
      ['Time window', submitted.timeWindow],
      ['What we are moving', submitted.items],
      ['Reference', submitted.ref],
    ]
    return (
      <section className="section">
        <div className="container form-page">
          <div className="summary-card">
            <h2>Your quote request is ready</h2>
            <p>
              Here is a summary of your request. Send it to us by email or
              give us a call — either way works.
            </p>
            <span className="ref-code">{submitted.ref}</span>
            <ul className="summary-list">
              {lines.map(([label, value]) => (
                <li key={label}>
                  <strong>{label}</strong>
                  <span>{value || '—'}</span>
                </li>
              ))}
            </ul>
            <div className="summary-actions">
              <a
                className="btn btn-primary btn-block"
                href={buildMailto(
                  `Quote Request — Pickup ${submitted.pickupDate || submitted.ref}`,
                  lines,
                )}
              >
                Send by Email
              </a>
              <a className="btn btn-green btn-block" href={PHONE_TEL}>
                Call {PHONE_DISPLAY}
              </a>
              <button
                className="link-btn"
                type="button"
                onClick={() => {
                  setForm(EMPTY_QUOTE)
                  setSubmitted(null)
                }}
              >
                Make another request
              </button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section">
      <div className="container form-page">
        <h2 className="section-title">Request Delivery</h2>
        <p className="section-sub">
          Schedule your pickup and drop-off — request a quote.
        </p>
        <div className="form-card">
          <div className="form-note">
            <strong>Please note:</strong> {NOTICE}
            <br />
            Quotes are handled by phone or email — this opens your email app
            with your request ready to send.
          </div>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="q-name">
                  Your name <span className="required">*</span>
                </label>
                <input
                  id="q-name"
                  type="text"
                  value={form.name}
                  onChange={set('name')}
                  required
                  autoComplete="name"
                />
              </div>
              <div className="form-field">
                <label htmlFor="q-phone">
                  Phone <span className="required">*</span>
                </label>
                <input
                  id="q-phone"
                  type="tel"
                  value={form.phone}
                  onChange={set('phone')}
                  required
                  autoComplete="tel"
                />
              </div>
            </div>
            <div className="form-field">
              <label htmlFor="q-email">Email</label>
              <input
                id="q-email"
                type="email"
                value={form.email}
                onChange={set('email')}
                autoComplete="email"
              />
            </div>
            <div className="form-field">
              <label htmlFor="q-pickup">
                Pickup address <span className="required">*</span>
              </label>
              <input
                id="q-pickup"
                type="text"
                value={form.pickupAddress}
                onChange={set('pickupAddress')}
                required
                placeholder="Street address, city"
                autoComplete="street-address"
              />
            </div>
            <div className="form-field">
              <label htmlFor="q-dropoff">
                Drop-off address <span className="required">*</span>
              </label>
              <input
                id="q-dropoff"
                type="text"
                value={form.dropOffAddress}
                onChange={set('dropOffAddress')}
                required
                placeholder="Street address, city"
              />
            </div>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="q-date">
                  Pickup date <span className="required">*</span>
                </label>
                <input
                  id="q-date"
                  type="date"
                  value={form.pickupDate}
                  onChange={set('pickupDate')}
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="q-window">Time window</label>
                <select
                  id="q-window"
                  value={form.timeWindow}
                  onChange={set('timeWindow')}
                >
                  <option>Morning</option>
                  <option>Afternoon</option>
                  <option>Evening</option>
                </select>
              </div>
            </div>
            <div className="form-field">
              <label htmlFor="q-items">What are we moving?</label>
              <textarea
                id="q-items"
                value={form.items}
                onChange={set('items')}
                placeholder="Tell us about the items, size, and anything we should know."
              />
            </div>
            <button className="btn btn-primary btn-block" type="submit">
              Review my request
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

/* ---------- Partners page ---------- */

const EMPTY_PARTNER = {
  storeName: '',
  contactName: '',
  phone: '',
  email: '',
  storeType: 'Online',
  ordersPerWeek: 'Under 10',
}

function PartnersPage() {
  const [form, setForm] = useState(EMPTY_PARTNER)
  const [submitted, setSubmitted] = useState(null)

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted({ ...form, ref: makeRefCode() })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (submitted) {
    const lines = [
      ['Store name', submitted.storeName],
      ['Contact name', submitted.contactName],
      ['Phone', submitted.phone],
      ['Email', submitted.email],
      ['Store type', submitted.storeType],
      ['Orders per week', submitted.ordersPerWeek],
      ['Reference', submitted.ref],
    ]
    return (
      <section className="section">
        <div className="container form-page">
          <div className="summary-card">
            <h2>Your partnership inquiry is ready</h2>
            <p>
              Here is a summary of your inquiry. Send it to us by email or
              give us a call — either way works.
            </p>
            <span className="ref-code">{submitted.ref}</span>
            <ul className="summary-list">
              {lines.map(([label, value]) => (
                <li key={label}>
                  <strong>{label}</strong>
                  <span>{value || '—'}</span>
                </li>
              ))}
            </ul>
            <div className="summary-actions">
              <a
                className="btn btn-primary btn-block"
                href={buildMailto(
                  `Partnership Inquiry — ${submitted.storeName}`,
                  lines,
                )}
              >
                Send by Email
              </a>
              <a className="btn btn-green btn-block" href={PHONE_TEL}>
                Call {PHONE_DISPLAY}
              </a>
              <button
                className="link-btn"
                type="button"
                onClick={() => {
                  setForm(EMPTY_PARTNER)
                  setSubmitted(null)
                }}
              >
                Make another inquiry
              </button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section">
      <div className="container form-page">
        <h2 className="section-title">Partner With Us — For Stores</h2>
        <p className="section-sub">
          Do you run an online store or a physical store? Let ARDE Fleet
          deliver your customers&rsquo; orders.
        </p>

        <div className="form-card" style={{ marginBottom: 24 }}>
          <h3>How it works for your store</h3>
          <p>
            You send us your orders. We pick up from your store or warehouse
            and deliver to your customer — with photo proof and text updates.
            We can also pick up returns from your customer&rsquo;s doorstep.
          </p>
          <ul className="benefit-list">
            {SERVICES.map((s) => (
              <li key={s.title}>
                <strong>{s.title}</strong>
                {s.text}
              </li>
            ))}
          </ul>
          <p style={{ marginBottom: 0 }}>
            Want to talk it through first? Call us at{' '}
            <a href={PHONE_TEL}>{PHONE_DISPLAY}</a> or email us at{' '}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
        </div>

        <div className="form-card">
          <h3>Partnership inquiry</h3>
          <p>
            Fill this in and send it to us — we will get back to you to talk
            about your store and your orders.
          </p>
          <form onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="p-store">
                Store name <span className="required">*</span>
              </label>
              <input
                id="p-store"
                type="text"
                value={form.storeName}
                onChange={set('storeName')}
                required
              />
            </div>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="p-contact">
                  Contact name <span className="required">*</span>
                </label>
                <input
                  id="p-contact"
                  type="text"
                  value={form.contactName}
                  onChange={set('contactName')}
                  required
                  autoComplete="name"
                />
              </div>
              <div className="form-field">
                <label htmlFor="p-phone">
                  Phone <span className="required">*</span>
                </label>
                <input
                  id="p-phone"
                  type="tel"
                  value={form.phone}
                  onChange={set('phone')}
                  required
                  autoComplete="tel"
                />
              </div>
            </div>
            <div className="form-field">
              <label htmlFor="p-email">
                Email <span className="required">*</span>
              </label>
              <input
                id="p-email"
                type="email"
                value={form.email}
                onChange={set('email')}
                required
                autoComplete="email"
              />
            </div>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="p-type">Store type</label>
                <select
                  id="p-type"
                  value={form.storeType}
                  onChange={set('storeType')}
                >
                  <option>Online</option>
                  <option>Physical store</option>
                  <option>Both</option>
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="p-orders">About how many orders per week?</label>
                <select
                  id="p-orders"
                  value={form.ordersPerWeek}
                  onChange={set('ordersPerWeek')}
                >
                  <option>Under 10</option>
                  <option>10–50</option>
                  <option>50+</option>
                </select>
              </div>
            </div>
            <button className="btn btn-primary btn-block" type="submit">
              Review my inquiry
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

/* ---------- App ---------- */

export default function App() {
  const [page, setPage] = useState('home')

  const goTo = (next) => {
    setPage(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div>
      <Header page={page} goTo={goTo} />
      <main>
        {page === 'home' && <HomePage goTo={goTo} />}
        {page === 'quote' && <QuotePage />}
        {page === 'partners' && <PartnersPage />}
      </main>
      <Footer />
    </div>
  )
}
