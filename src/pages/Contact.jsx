import { useState } from 'react'
import { FaFacebookF, FaLinkedinIn, FaInstagram, FaSkype, FaTwitter } from 'react-icons/fa'
import { socialLinks } from '../data/social'
import { sendForm, CONTACT_FALLBACK_EMAIL } from '../lib/sendForm'
import Breadcrumb from '../components/Breadcrumb'
import { MailIcon, GlobeIcon, PhoneIcon } from '../components/icons'

const initialValues = { name: '', company: '', email: '', phone: '', message: '' }

const validate = (v) => {
  const errors = {}
  if (!v.name.trim()) errors.name = true
  if (!v.email.trim()) errors.email = true
  else if (!/^\S+@\S+\.\S+$/.test(v.email)) errors.email = true
  if (!v.phone.trim()) errors.phone = true
  else if (!/^\d{10}$/.test(v.phone)) errors.phone = true
  if (!v.message.trim()) errors.message = true
  return errors
}

function Contact() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const onChange = (e) => {
    const { name } = e.target
    // Phone accepts digits only, up to 10
    const value = name === 'phone' ? e.target.value.replace(/\D/g, '').slice(0, 10) : e.target.value
    setValues({ ...values, [name]: value })
    if (errors[name]) setErrors({ ...errors, [name]: false })
    setStatus('idle')
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus()
      return
    }
    // Hidden field that only bots fill in
    if (new FormData(e.currentTarget).get('_gotcha')) return

    setStatus('sending')
    try {
      await sendForm({ _subject: 'Foroly website: contact form', ...values })
      setValues(initialValues)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="contact-page">
      <Breadcrumb title="Contact Us" />
      <section className="container page-content">
        <h2 className="section-title" data-anim="left">Get in Touch</h2>
        <div className="contact-layout">
          <form className="contact-form" data-anim="left" onSubmit={onSubmit} noValidate>
            <label htmlFor="name">Full Name*</label>
            <input id="name" name="name" className={errors.name ? 'invalid' : undefined} aria-invalid={!!errors.name} type="text" placeholder="Enter your full name" value={values.name} onChange={onChange} />

            <label htmlFor="company">Company Name</label>
            <input id="company" name="company" type="text" placeholder="Enter your company name" value={values.company} onChange={onChange} />

            <label htmlFor="email">Email*</label>
            <input id="email" name="email" className={errors.email ? 'invalid' : undefined} aria-invalid={!!errors.email} type="email" placeholder="Enter your email" value={values.email} onChange={onChange} />

            <label htmlFor="phone">Enter your phone number*</label>
            <input id="phone" name="phone" inputMode="numeric" maxLength={10} className={errors.phone ? 'invalid' : undefined} aria-invalid={!!errors.phone} type="tel" placeholder="Enter your phone number" value={values.phone} onChange={onChange} />

            <label htmlFor="message">Message*</label>
            <textarea id="message" name="message" className={errors.message ? 'invalid' : undefined} aria-invalid={!!errors.message} rows="7" placeholder="Enter your Message" value={values.message} onChange={onChange} />

            <input type="text" name="_gotcha" className="hp-field" tabIndex="-1" autoComplete="off" aria-hidden="true" />

            <button type="submit" className="btn" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : 'Submit'}
            </button>
            {status === 'sent' && <p className="form-success">Thank you! We will get back to you soon.</p>}
            {status === 'error' && (
              <p className="form-error">
                Sorry, we could not send your message. Please email us at{' '}
                <a href={`mailto:${CONTACT_FALLBACK_EMAIL}`}>{CONTACT_FALLBACK_EMAIL}</a>.
              </p>
            )}
          </form>

          <aside className="contact-wrap" data-anim="right">
            <h3 className="contact-wrap-title">Contact Details</h3>
            <p className="contact-wrap-sub">Reach out to us directly. We usually reply soon.</p>

            <div className="contact-card">
              <span className="contact-icon"><MailIcon /></span>
              <div>
                <small>Email</small>
                <a href="mailto:forolytechnologies@gmail.com">forolytechnologies@gmail.com</a>
              </div>
            </div>

            <div className="contact-card">
              <span className="contact-icon"><PhoneIcon /></span>
              <div>
                <small>Phone</small>
                <a href="tel:+919408074713">+91 9408074713</a>
              </div>
            </div>

            <div className="contact-card">
              <span className="contact-icon"><GlobeIcon /></span>
              <div>
                <small>Website</small>
                <a href="https://forolytechnologies.com">forolytechnologies.com</a>
                <a href="https://foroly.in">foroly.in</a>
              </div>
            </div>

            <div className="contact-card contact-follow">
              <div>
                <small>Follow us</small>
                <ul className="contact-social">
                  <li>
                    <a href={socialLinks.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><FaFacebookF /></a>
                  </li>
                  <li>
                    <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
                  </li>
                  <li>
                    <a href={socialLinks.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
                  </li>
                  <li>
                    <a href={socialLinks.skype} aria-label="Skype"><FaSkype /></a>
                  </li>
                  <li>
                    <a href={socialLinks.twitter} target="_blank" rel="noreferrer" aria-label="Twitter"><FaTwitter /></a>
                  </li>
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}

export default Contact
