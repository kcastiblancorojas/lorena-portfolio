import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { create } from '../api.js'

const CONTACT_EMAIL = 'kcastibl@my.centennialcollege.ca'
const GITHUB_URL = 'https://github.com/kcastiblancorojas'

const initialForm = { firstName: '', lastName: '', phone: '', email: '', message: '' }

// Contact page styled as an envelope with a letter inside
export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const navigate = useNavigate()

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSending(true)
    try {
      // Save the message in MongoDB (POST /api/contacts)
      await create('contacts', {
        firstname: form.firstName,
        lastname: form.lastName,
        email: form.email,
        phone: form.phone,
        message: form.message,
      })
      setForm(initialForm)
      // Send the visitor back to the Home page, which shows a thank-you notice
      navigate('/', { state: { messageSent: true } })
    } catch (err) {
      setError(err.message)
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="desk-band">
      <div className="page contact-page">
        <div className="envelope">
          <p className="file-label">FILE 05 /</p>
          <h1 className="script-title">Send me a letter</h1>
          <p className="envelope-sub">Have a project in mind, or just want to say hi? Get in touch.</p>

          <div className="contact-layout">
            {/* Contact information, as an address label */}
            <aside className="address-label">
              <h2 className="field-label">CONTACT INFO</h2>
              <dl>
                <dt>Email</dt>
                <dd><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></dd>
                <dt>Phone</dt>
                <dd><a href="tel:+14374738628">(437) 473-8628</a></dd>
                <dt>GitHub</dt>
                <dd><a href={GITHUB_URL} target="_blank" rel="noreferrer">kcastiblancorojas</a></dd>
                <dt>Location</dt>
                <dd>Toronto, Canada</dd>
              </dl>
            </aside>

            <form className="letter-form" onSubmit={handleSubmit}>
              {error && <p className="form-error">{error}</p>}
              <div className="form-row">
                <label>
                  <span className="field-label">FIRST NAME</span>
                  <input type="text" name="firstName" value={form.firstName} onChange={handleChange} required autoComplete="given-name" />
                </label>
                <label>
                  <span className="field-label">LAST NAME</span>
                  <input type="text" name="lastName" value={form.lastName} onChange={handleChange} required autoComplete="family-name" />
                </label>
              </div>
              <div className="form-row">
                <label>
                  <span className="field-label">RETURN ADDRESS (EMAIL)</span>
                  <input type="email" name="email" value={form.email} onChange={handleChange} required autoComplete="email" />
                </label>
                <label>
                  <span className="field-label">CONTACT NUMBER</span>
                  <input type="tel" name="phone" value={form.phone} onChange={handleChange} autoComplete="tel" />
                </label>
              </div>
              <label>
                <span className="field-label">MESSAGE</span>
                <textarea name="message" rows="5" value={form.message} onChange={handleChange} required />
              </label>
              <button type="submit" className="btn btn-dark seal" disabled={sending}>
                {sending ? 'Sending…' : 'Seal & send ✉'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
