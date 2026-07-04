import { useState } from 'react'
import Reveal from './Reveal'

const TABS = ['Contact us', 'Call us', 'Join our Courses']

const SERVICE_OPTIONS = [
  'Bridal makeup', 'Party makeup', 'Groom makeup package', 'Hair styling',
  'Photoshoot / film / theatre makeup', 'Event makeup', 'Other',
]

const COURSE_OPTIONS = [
  'Basic Makeup Course', 'Advance Makeup Course', 'Prosthetic & SFX Makeup Course',
  'Basic Hair Styles Course', 'Basic to Advance Hair Styles Course',
]

function Field({ label, full, children }) {
  return (
    <div className={`field ${full ? 'full' : ''}`}>
      <label>{label}</label>
      {children}
    </div>
  )
}

function ContactUsForm({ onSubmit }) {
  return (
    <form className="form-grid" onSubmit={onSubmit}>
      <Field label="First name"><input required name="firstName" type="text" /></Field>
      <Field label="Last name"><input name="lastName" type="text" /></Field>
      <Field label="Email"><input required name="email" type="email" /></Field>
      <Field label="Contact number"><input required name="phone" type="tel" /></Field>
      <Field label="Service needed">
        <select name="service" defaultValue="">
          <option value="" disabled>Select a service</option>
          {SERVICE_OPTIONS.map((s) => <option key={s}>{s}</option>)}
        </select>
      </Field>
      <Field label="Service location"><input name="location" type="text" placeholder="Home / venue / hotel" /></Field>
      <Field label="Event date"><input name="eventDate" type="date" /></Field>
      <Field label="Time you need to be ready by"><input name="readyTime" type="time" /></Field>
      <Field label="How did you hear about us?">
        <select name="hearAbout" defaultValue="">
          <option value="" disabled>Select one</option>
          <option>Google search</option>
          <option>Instagram</option>
          <option>Facebook</option>
          <option>Referral</option>
          <option>Other</option>
        </select>
      </Field>
      <Field label="Guests needing service (incl. you)"><input name="guestCount" type="number" min="1" /></Field>
      <Field label="Your budget"><input name="budget" type="text" placeholder="₹" /></Field>
      <Field label="Guest budget per person"><input name="guestBudget" type="text" placeholder="₹" /></Field>
      <Field label="Hiring decision"><input name="hiringDecision" type="text" placeholder="Who decides?" /></Field>
      <Field label="Other specifications" full>
        <textarea name="notes" rows={3} />
      </Field>
      <Field label="Request a call back?">
        <select name="callBack" defaultValue="Yes">
          <option>Yes</option>
          <option>No</option>
        </select>
      </Field>
      <button type="submit" className="btn btn-primary submit-btn">Send enquiry</button>
    </form>
  )
}

function CallUsForm({ onSubmit }) {
  return (
    <form className="form-grid" onSubmit={onSubmit}>
      <Field label="First name"><input required name="firstName" type="text" /></Field>
      <Field label="Last name"><input name="lastName" type="text" /></Field>
      <Field label="Email"><input required name="email" type="email" /></Field>
      <Field label="Contact number"><input required name="phone" type="tel" /></Field>
      <Field label="Enquiry for" full><input name="inquiryFor" type="text" placeholder="e.g. bridal makeup pricing" /></Field>
      <Field label="Request a call back?">
        <select name="callBack" defaultValue="Yes">
          <option>Yes</option>
          <option>No</option>
        </select>
      </Field>
      <button type="submit" className="btn btn-primary submit-btn">Request a call</button>
    </form>
  )
}

function JoinCoursesForm({ onSubmit }) {
  return (
    <form className="form-grid" onSubmit={onSubmit}>
      <Field label="First name"><input required name="firstName" type="text" /></Field>
      <Field label="Last name"><input name="lastName" type="text" /></Field>
      <Field label="Email"><input required name="email" type="email" /></Field>
      <Field label="Contact number"><input required name="phone" type="tel" /></Field>
      <Field label="Select course">
        <select name="course" defaultValue="">
          <option value="" disabled>Choose a course</option>
          {COURSE_OPTIONS.map((c) => <option key={c}>{c}</option>)}
        </select>
      </Field>
      <Field label="When do you want to join?"><input name="joinWhen" type="text" placeholder="e.g. Next batch" /></Field>
      <Field label="How did you hear about us?">
        <select name="hearAbout" defaultValue="">
          <option value="" disabled>Select one</option>
          <option>Google search</option>
          <option>Instagram</option>
          <option>Facebook</option>
          <option>Referral</option>
          <option>Other</option>
        </select>
      </Field>
      <Field label="Other specifications" full><textarea name="notes" rows={3} /></Field>
      <Field label="Request a call back?">
        <select name="callBack" defaultValue="Yes">
          <option>Yes</option>
          <option>No</option>
        </select>
      </Field>
      <button type="submit" className="btn btn-primary submit-btn">Reserve my seat</button>
    </form>
  )
}

export default function ContactForms() {
  const [tab, setTab] = useState(0)
  const [sentFor, setSentFor] = useState(null)

  function handleSubmit(e) {
    e.preventDefault()
    // No backend is wired up in this starter — connect this handler to
    // your email service (e.g. EmailJS, Formspree) or your own API.
    setSentFor(TABS[tab])
  }

  return (
    <section id="contact">
      <div className="container">
        <Reveal className="section-kicker center">
          <span className="eyebrow">Get In Touch</span>
          <h2 className="section-title">Book your date</h2>
        </Reveal>

        <Reveal className="contact-wrap">
          <div className="contact-info">
            <h3>Visit or reach us</h3>

            <div className="info-row">
              <span className="ico">📍</span>
              <span className="txt">
                <strong>Studio address</strong>
                1/5468, St. No. 16, Balbir Nagar Extension,<br />Shahdara, Delhi – 32<br />Near Chohan Optical
              </span>
            </div>

            <div className="info-row">
              <span className="ico">📞</span>
              <span className="txt">
                <strong>Phone</strong>
                7310016001
              </span>
            </div>

            <div className="info-row">
              <span className="ico">✉️</span>
              <span className="txt">
                <strong>Email</strong>
                atmakeupsstudio@gmail.com<br />rohitmakeupartist2013@gmail.com
              </span>
            </div>

            <div className="social-row">
              <a href="https://www.facebook.com/share/1ET9cDKyob/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">f</a>
              <a href="https://www.instagram.com/artist_makeups_a2z" target="_blank" rel="noopener noreferrer" aria-label="Instagram">ig</a>
            </div>
          </div>

          <div>
            <div className="tabs" role="tablist">
              {TABS.map((t, i) => (
                <button
                  key={t}
                  role="tab"
                  aria-selected={tab === i}
                  className={`tab-btn ${tab === i ? 'active' : ''}`}
                  onClick={() => { setTab(i); setSentFor(null) }}
                >
                  {t}
                </button>
              ))}
            </div>

            {sentFor === TABS[tab] ? (
              <div className="form-success">
                Thank you — your "{sentFor}" request has been noted. We'll call you back shortly.
              </div>
            ) : (
              <>
                {tab === 0 && <ContactUsForm onSubmit={handleSubmit} />}
                {tab === 1 && <CallUsForm onSubmit={handleSubmit} />}
                {tab === 2 && <JoinCoursesForm onSubmit={handleSubmit} />}
              </>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
