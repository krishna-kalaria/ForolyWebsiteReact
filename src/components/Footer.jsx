import { Link } from 'react-router-dom'
import { FaFacebookF, FaLinkedinIn, FaInstagram, FaSkype, FaTwitter } from 'react-icons/fa'
import logo from '../assets/new-logo.webp'
import heart from '../assets/heart.webp'
import whatsapp from '../assets/WhatsApp.svg'
import { socialLinks } from '../data/social'
import { MailIcon, GlobeIcon, PhoneIcon } from './icons'

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us' },
  { label: 'Contact Us', href: '/contact-us' },
  { label: 'Terms & Conditions', href: '/terms-and-conditions' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Community Guidelines', href: '/community-guidelines' },
  { label: 'Copyright', href: '/copyright' },
]

const serviceLinks = [
  { label: 'Web Design', href: '/services/web-design' },
  { label: 'Web Development', href: '/services/web-development' },
  { label: 'App Development', href: '/services/app-development' },
  { label: 'Digital Marketing', href: '/services/digital-marketing' },
  { label: 'SEO', href: '/services/seo' },
]

const inviteAppLinks = [
  { label: 'Privacy Policy', href: '/inviteapp/privacy-policy' },
  { label: 'Terms of Service', href: '/inviteapp/terms' },
  { label: 'Refund Policy', href: '/inviteapp/refund-policy' },
  { label: 'Support', href: '/inviteapp/support' },
  { label: 'Delete Account', href: '/inviteapp/delete-account' },
]

const projects = [
  { label: 'Nidhi Engineering', href: 'https://nidhiengineerings.com/' },
  { label: 'Kashyap Technologies', href: 'https://kashyaptechnology.com/' },
  { label: 'Jayraj Grinding', href: 'http://jayrajgrinding.com/' },
  { label: 'JayYogeshwar Grinding', href: 'https://jayyogeshwargrinding.com/' },
  { label: 'Kashyap Bio', href: 'https://kashyapbio.com/' },
  { label: 'Usha Taxation', href: 'https://www.ushataxation.com/' },
  { label: 'Ujas Engineering', href: 'https://uiepvtltd.com/' },
]

const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-grid">
          <div className="footer-col footer-brand" data-anim="up" data-delay="0">
            <Link to="/" className="footer-logo" aria-label="Foroly Technologies">
              <img src={logo} alt="Foroly Technologies" />
            </Link>
            <p>
              Web and mobile application development company with Indian roots,
              building digital solutions that help businesses grow.
            </p>
            <ul className="footer-contact">
              <li>
                <MailIcon />
                <a href="mailto:forolytechnologies@gmail.com">forolytechnologies@gmail.com</a>
              </li>
              <li>
                <PhoneIcon />
                <a href="tel:+919408074713">+91 9408074713</a>
              </li>
              <li>
                <GlobeIcon />
                <span>
                  <a href="https://forolytechnologies.com">forolytechnologies.com</a>
                  <a href="https://foroly.in">foroly.in</a>
                </span>
              </li>
            </ul>
            <ul className="footer-social">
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

          <div className="footer-col" data-anim="up" data-delay="100">
            <h3 className="footer-header">Quick Links</h3>
            <ul className="footer-links">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link to={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col" data-anim="up" data-delay="200">
            <h3 className="footer-header">Services</h3>
            <ul className="footer-links">
              {serviceLinks.map((l) => (
                <li key={l.href}>
                  <Link to={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col" data-anim="up" data-delay="300">
            <h3 className="footer-header">InviteApp</h3>
            <ul className="footer-links">
              {inviteAppLinks.map((l) => (
                <li key={l.href}>
                  <Link to={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-projects" data-anim="up">
          <h3 className="footer-header">Our Projects</h3>
          <ul>
            {projects.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="copyright-text" data-anim="fade">
        Copyright &copy;{currentYear}. All Rights Reserved. Made with{' '}
        <img src={heart} alt="love" /> by Foroly Technologies
      </p>

      <a
        id="whatsapp"
        className="whatsapp"
        href="https://wa.me/919408074713"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <img src={whatsapp} alt="" width="40" height="40" />
      </a>
    </footer>
  )
}

export default Footer
