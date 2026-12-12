import { Link } from 'react-router-dom'

const icon = (children) => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
)

const services = [
  {
    title: 'Web Design',
    href: '/services/web-design',
    summary: 'Clean, responsive and attractive interfaces for every screen.',
    items: ['HTML', 'HTML 5', 'CSS', 'CSS 3', 'Bootstrap', 'jQuery', 'SASS', 'SCSS', 'LESS'],
    icon: icon(
      <>
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M3 9h18M8 21h8M12 18v3" />
      </>,
    ),
  },
  {
    title: 'Web Development',
    href: '/services/web-development',
    summary: 'Secure, scalable web applications built around your business.',
    items: ['ASP.NET MVC', 'ASP.NET Core', 'ASP.NET Rest API', 'ASP.NET Web Forms', 'Angular', 'React'],
    icon: icon(
      <>
        <path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14" />
      </>,
    ),
  },
  {
    title: 'Mobile Application Development',
    href: '/services/app-development',
    summary: 'Fast, user-friendly apps for Android and iOS.',
    items: ['Android', 'iOS', 'Flutter', 'React Native'],
    icon: icon(
      <>
        <rect x="7" y="2" width="10" height="20" rx="2" />
        <path d="M11 18h2" />
      </>,
    ),
  },
  {
    title: 'Other Services',
    href: '/services/digital-marketing',
    summary: 'Grow your reach with marketing, SEO and creative content.',
    items: ['SEO', 'Digital Marketing', 'Post Creation', 'AI Videos'],
    icon: icon(
      <>
        <path d="M3 11v2a1 1 0 001 1h3l6 4V6L7 10H4a1 1 0 00-1 1zM17 9a4 4 0 010 6" />
      </>,
    ),
  },
]

function Services() {
  return (
    <section className="services">
      <div className="container services-inner">
        <h2 className="section-title" data-anim="up">Services</h2>
        <div className="service-rows">
          {services.map((service) => (
            <Link className="service-row" to={service.href} key={service.title} data-anim="up">
              <div className="service-main">
                <span className="service-icon">{service.icon}</span>
                <div className="service-text">
                  <h3>{service.title}</h3>
                  <p>{service.summary}</p>
                </div>
              </div>
              <ul className="service-tags">
                {service.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <span className="service-arrow" aria-label="Read more">&rarr;</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
