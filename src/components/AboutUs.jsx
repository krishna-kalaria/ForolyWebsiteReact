import mission from '../assets/mission.png'
import vision from '../assets/vision.png'

function AboutUs() {
  return (
    <section className="about-us home-page">
      <div className="container about-us-inner">
        <h2 className="section-title" data-anim="up">About Us</h2>
        <div className="about-us-wrapper">
          <div className="about mission-wrap" data-anim="left">
            <h3>
              <img src={mission} alt="" />
              Mission
            </h3>
            <p>
              Provide digital solutions which have user friendly UI and
              functionality which helps in customer's business growth.
            </p>
            <p>
              We design and build websites and mobile apps that look great,
              are simple to use, and help businesses in India and worldwide
              reach more customers.
            </p>
            <ul>
              <li>Clean, attractive and easy-to-use interfaces</li>
              <li>Functionality built around your business goals</li>
              <li>Honest work, delivered on time</li>
            </ul>
          </div>
          <div className="about" data-anim="right">
            <h3>
              <img src={vision} alt="" />
              Vision
            </h3>
            <p>
              Understand customer needs and requirements and provide good and
              secure IT solutions/services with customer satisfaction.
            </p>
            <p>
              We want to become one of India's top web design and mobile app
              development companies, by being the best in everything we do,
              for our clients and for ourselves.
            </p>
            <ul>
              <li>Listen first, then build what you actually need</li>
              <li>Secure and reliable solutions you can depend on</li>
              <li>Long-term relationships built on client satisfaction</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutUs
