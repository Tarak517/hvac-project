import "./Contact.css";

import {
  FaWhatsapp,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Contact() {
  return (
    <div className="contact-page">

      {/* HERO */}
      <section className="contact-hero">

        <div className="contact-overlay">

          <div className="contact-hero-content">

            <p>CONTACT US</p>

            <h1>
              Let’s Build Better
              <span> Indoor Environments</span>
            </h1>

            <h3>
              Connect with ALPHA PROJECTS for reliable HVAC solutions,
              technical support, and project discussions.
            </h3>

          </div>

        </div>

      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section">

        <div className="contact-grid">

          {/* LEFT */}
          <div className="contact-info">

            <div className="section-top">
              <p>GET IN TOUCH</p>

              <h2>We’re Ready To Assist You</h2>
            </div>

            <div className="info-card">

              <FaPhoneAlt className="info-icon" />

              <div>
                <h3>Phone</h3>

                <a href="tel:+919999999999">
                  +91 99999 99999
                </a>
              </div>

            </div>

            <div className="info-card">

              <FaEnvelope className="info-icon" />

              <div>
                <h3>Email</h3>

                <a href="mailto:alphaprojects@gmail.com">
                  alphaprojects@gmail.com
                </a>
              </div>

            </div>

            <div className="info-card">

              <FaMapMarkerAlt className="info-icon" />

              <div>
                <h3>Location</h3>

                <p>
                  Hyderabad, Telangana, India
                </p>
              </div>

            </div>

            {/* WHATSAPP */}
            <a
              href="https://wa.me/919392603146"
              target="_blank"
              rel="noreferrer"
              className="whatsapp-btn"
            >
              <FaWhatsapp />

              More Questions? Chat On WhatsApp
            </a>

          </div>

          {/* RIGHT */}
          <div className="contact-form-box">

            <div className="section-top">
              <p>SEND MESSAGE</p>

              <h2>Request A Consultation</h2>
            </div>

            <form
  className="contact-form"
  onSubmit={(e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const phone = e.target.phone.value;
    const message = e.target.message.value;

    window.location.href =
      `mailto:jampanitarak62@gmail.com?subject=HVAC Inquiry from ${name}` +
      `&body=Name: ${name}%0D%0A` +
      `Email: ${email}%0D%0A` +
      `Phone: ${phone}%0D%0A%0D%0A` +
      `Message:%0D%0A${message}`;
  }}
>

  <input
    type="text"
    name="name"
    placeholder="Your Name"
    required
  />

  <input
    type="email"
    name="email"
    placeholder="Email Address"
    required
  />

  <input
    type="text"
    name="phone"
    placeholder="Phone Number"
  />

  <textarea
    rows="6"
    name="message"
    placeholder="Tell us about your HVAC requirement"
    required
  ></textarea>

  <button type="submit">
    Send Inquiry
  </button>

</form>

          </div>

        </div>

      </section>

      {/* FAQ */}
<section className="faq-section">

  <div className="section-top center">
    <p>FAQ</p>

    <h2>Frequently Asked Questions</h2>
  </div>

  <div className="faq-container">

    <details className="faq-item">
      <summary>
        What HVAC services do you provide?
      </summary>

      <p>
        We provide HVAC design, installation, testing,
        commissioning, servicing, and maintenance solutions.
      </p>
    </details>

    <details className="faq-item">
      <summary>
        Do you handle industrial projects?
      </summary>

      <p>
        Yes, we execute commercial, industrial, institutional,
        pharmaceutical, and retail HVAC projects.
      </p>
    </details>

    <details className="faq-item">
      <summary>
        Do you provide maintenance support?
      </summary>

      <p>
        Yes, we provide annual maintenance contracts and
        long-term HVAC servicing support.
      </p>
    </details>

    <details className="faq-item">
      <summary>
        How can I contact your team quickly?
      </summary>

      <p>
        You can directly reach us through WhatsApp,
        email, or phone support.
      </p>
    </details>

  </div>

</section>

    </div>
  );
}