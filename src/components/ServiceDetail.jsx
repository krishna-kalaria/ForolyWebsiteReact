import { Link } from 'react-router-dom'
import Breadcrumb from './Breadcrumb'
import { otherServices, process } from '../data/services'

function ServiceDetail({
  title,
  image,
  imageAlt,
  paragraphs,
  imageRight = false,
  offerings = [],
  technologies = [],
  href,
}) {
  return (
    <div className="service-page">
      <Breadcrumb title={title} parent={{ label: 'Services' }} />
      <section className="container page-content">
        <h2 className="section-title" data-anim="left">{title}</h2>
        <div className="description service-description">
          <img
            className={`service-image${imageRight ? ' right' : ''}`}
            src={image}
            alt={imageAlt || title}
            data-anim={imageRight ? 'right' : 'left'}
          />
          {paragraphs.map((text) => (
            <p key={text} data-anim="up">
              {text}
            </p>
          ))}
        </div>
      </section>

      {offerings.length > 0 && (
        <section className="container service-block">
          <h2 className="section-title" data-anim="up">What We Offer</h2>
          <div className="offer-grid">
            {offerings.map((o, i) => (
              <div className="offer-item" key={o.title} data-anim="up">
                <span>{String(i + 1).padStart(2, '0')}</span>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {technologies.length > 0 && (
        <section className="container service-block">
          <h2 className="section-title" data-anim="up">Technologies We Use</h2>
          <ul className="tech-tags" data-anim="up">
            {technologies.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="container service-block">
        <h2 className="section-title" data-anim="up">How We Work</h2>
        <ol className="process-steps">
          {process.map((step, i) => (
            <li key={step.title} data-anim="up">
              <span className="process-num">{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container cta-box" data-anim="up">
        <h2>Ready to get started with {title}?</h2>
        <p>Tell us about your project and we'll get back to you.</p>
        <Link className="btn" to="/contact-us">Contact Us</Link>
      </section>

      <section className="container service-block other-services">
        <h2 className="section-title" data-anim="up">Explore Other Services</h2>
        <div className="other-links" data-anim="up">
          {otherServices
            .filter((s) => s.href !== href)
            .map((s) => (
              <Link key={s.href} to={s.href}>
                {s.title} <span aria-hidden="true">&rarr;</span>
              </Link>
            ))}
        </div>
      </section>
    </div>
  )
}

export default ServiceDetail
