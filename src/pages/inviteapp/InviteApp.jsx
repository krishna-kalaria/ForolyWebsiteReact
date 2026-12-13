import { Link } from 'react-router-dom'
import Meta from '../../components/Meta'
import banner from '../../assets/inviteapp-banner.webp'
import addName from '../../assets/add-name.webp'
import guestList from '../../assets/guest-list.webp'
import preview from '../../assets/preview.webp'
import StoreButtons from '../../components/StoreButtons'
import FaqAccordion from '../../components/FaqAccordion'
import { steps, features, languages, faqs, SUPPORT_EMAIL } from '../../data/inviteapp'

function PhoneShot({ src, label, alt, delay = 0 }) {
  return (
    <figure className="phone-shot" data-anim="up" data-delay={delay}>
      <div className="phone-frame">
        <img src={src} alt={alt} loading="lazy" width="720" height="1600" />
      </div>
      <figcaption>{label}</figcaption>
    </figure>
  )
}

function InviteApp() {
  return (
    <div className="inviteapp-page">
      <Meta
        title="InviteApp | Personalised Invitation PDFs for Every Guest | Foroly Technologies"
        description="InviteApp by Foroly Technologies creates personalised wedding and event invitation PDFs for every guest in minutes, with guest names printed in 13 languages."
        path="/inviteapp"
      />

      <section className="container inviteapp-banner">
        <h1 className="visually-hidden">
          InviteApp: personalised wedding and event invitation PDFs for every guest. Available for iPhone and Android.
        </h1>
        <img
          src={banner}
          alt="InviteApp: create personalised wedding invitations at scale. Add a guest list, customise the invitation and generate a PDF for each guest."
          data-anim="up"
        />
      </section>

      <section className="container inviteapp-section">
        <h2 className="section-title" data-anim="up">How it works</h2>
        <ol className="steps">
          {steps.map((step, i) => (
            <li key={step.title} data-anim={i % 2 === 0 ? 'left' : 'right'}>
              <span className="step-number">{i + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="container inviteapp-section">
        <h2 className="section-title" data-anim="up">See it in action</h2>
        <div className="phone-row">
          <PhoneShot
            src={addName}
            label="Place the name"
            alt="InviteApp screen showing a sample name on the invitation that you can drag into position"
          />
          <PhoneShot
            src={guestList}
            label="Add your guest list"
            alt="InviteApp guest list screen with the invite option chosen for each guest"
            delay={150}
          />
          <PhoneShot
            src={preview}
            label="Preview and generate"
            alt="InviteApp preview screen with controls for text size, weight and colour"
            delay={300}
          />
        </div>
      </section>

      <section className="container inviteapp-section">
        <h2 className="section-title" data-anim="up">Features</h2>
        <div className="feature-grid">
          {features.map((f, i) => (
            <div className="feature-card" key={f.title} data-anim="up" data-delay={(i % 3) * 120}>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container inviteapp-section">
        <h2 className="section-title" data-anim="up">Supported languages</h2>
        <p data-anim="up">Print guest names, and use the app itself, in any of these 13 languages and scripts:</p>
        <ul className="language-list" data-anim="up">
          {languages.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </section>

      <section className="container inviteapp-section">
        <h2 className="section-title" data-anim="up">Pricing</h2>
        <div className="pricing-card" data-anim="up">
          <h3>Monthly Plan</h3>
          <p className="price">Rs 699</p>
          <ul>
            <li>Valid for 30 days from purchase</li>
            <li>10 invitation generations</li>
            <li>Unlimited guests in every generation</li>
            <li>One-time purchase, no automatic renewal</li>
          </ul>
          <p className="price-note">
            Bought inside the app through the Apple App Store or Google Play. Your store may show local
            pricing and taxes.
          </p>
        </div>
      </section>

      <section className="container inviteapp-section">
        <h2 className="section-title" data-anim="up">Frequently asked questions</h2>
        <FaqAccordion items={faqs} />
      </section>

      <section className="container inviteapp-section inviteapp-cta">
        <h2 className="section-title" data-anim="up">Ready to send your invitations?</h2>
        <p data-anim="up">Create a personalised invitation for every guest with InviteApp.</p>
        <StoreButtons />
        <p className="cta-support" data-anim="up">
          Questions? Visit <Link to="/inviteapp/support">Support</Link> or email{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
        </p>
      </section>
    </div>
  )
}

export default InviteApp
