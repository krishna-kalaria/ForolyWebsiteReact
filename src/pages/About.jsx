import { Link } from 'react-router-dom'
import Breadcrumb from '../components/Breadcrumb'
import mission from '../assets/mission.png'
import vision from '../assets/vision.png'

const facts = [
  { value: 'June 2020', label: 'When we started' },
  { value: 'Ahmedabad', label: 'Where we are based' },
  { value: 'Web & Mobile', label: 'What we build' },
  { value: 'India & Global', label: 'Who we serve' },
]

const values = [
  { title: 'Honest Work', text: 'We stay true to our word and are transparent in everything we deliver.' },
  { title: 'User-Friendly Design', text: 'Attractive, simple interfaces that people enjoy using.' },
  { title: 'Secure Solutions', text: 'Reliable, secure IT solutions that you can depend on.' },
  { title: 'Client Satisfaction', text: 'Your satisfaction is the measure of our success.' },
]

function About() {
  return (
    <div className="about-page">
      <Breadcrumb title="About Us" />

      <section className="container about-intro">
        <div className="about-intro-head" data-anim="left">
          <span className="about-eyebrow">Who we are</span>
          <h2>Digital solutions with Indian roots</h2>
        </div>
        <div className="about-intro-text" data-anim="right">
          <p>
            Foroly Technologies is a web and mobile application development
            company with Indian roots specializing in offering various IT
            services and digital solutions, including professional online
            services to multiple tech organizations and digital marketing
            firms. We have expertise in web development, web design, and
            mobile app development.
          </p>
          <p>
            We are a group of capable and skilled professionals continually
            working on expanding our network and community reach. Even in
            digital marketing and SEO strategies, we prioritize client
            satisfaction and strive to provide excellent services, always
            honest to our work and true to our mission and vision.
          </p>
        </div>
      </section>

      <section className="container about-facts" data-anim="up">
        {facts.map((f) => (
          <div className="about-fact" key={f.label}>
            <strong>{f.value}</strong>
            <span>{f.label}</span>
          </div>
        ))}
      </section>

      <section className="container about-mv">
        <div className="about-mv-block" data-anim="left">
          <img src={mission} alt="" />
          <h3>Our Mission</h3>
          <p>
            To provide digital solutions that have user-friendly and attractive
            UI. Additionally, its functionality must help web design and mobile
            app development companies' business growth in India and worldwide.
          </p>
        </div>
        <div className="about-mv-block" data-anim="right">
          <img src={vision} alt="" />
          <h3>Our Vision</h3>
          <p>
            To understand our customers' requirements and provide secure IT
            solutions. We believe in providing the utmost satisfaction to our
            clients, and aim to become one of India's top-notch web design and
            mobile app development companies.
          </p>
        </div>
      </section>

      <section className="container about-values">
        <h2 className="section-title" data-anim="up">What We Stand For</h2>
        <div className="about-values-grid">
          {values.map((v, i) => (
            <div className="about-value" key={v.title} data-anim="up">
              <span>{String(i + 1).padStart(2, '0')}</span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container cta-box" data-anim="up">
        <h2>Have a project in mind?</h2>
        <p>Let's talk about how we can help your business grow.</p>
        <Link className="btn" to="/contact-us">Contact Us</Link>
      </section>
    </div>
  )
}

export default About
