import "./Home.css";
import { Link } from "react-router-dom";
import visionImg from "../assets/vision.png";
import missionImg from "../assets/mission.png";
function Home() {
  return (
    <div className="home-container">

      {/* ================= HERO SECTION ================= */}

      <section className="hero-section">
        <div className="overlay">

          <div className="hero-content">

            <div className="welcome-wrapper">
              <span className="welcome-text">
                WELCOME TO
              </span>

              <h1>ALPHA PROJECTS</h1>
            </div>

            <p className="hero-description">
              Your Trusted HVAC Solutions Partner for
              <b> Installation, Maintenance,</b> and
              <b> Turnkey HVAC</b> Projects.
            </p>

            <div className="hero-buttons">
              <button>Explore Services</button>

                          <a
  href="https://wa.me/919392603146?text=Hello%20Alpha%20Projects,%20I%20am%20interested%20in%20your%20HVAC%20services."
  target="_blank"
  rel="noopener noreferrer"
>
  <button className="secondary-btn">
    Contact Us
  </button>
</a>
            </div>

          </div>

        </div>
      </section>

      {/* ================= ABOUT SECTION ================= */}

      <section className="about-section">

        <div className="section-header" >
          <span > <h2>Who We Are</h2> </span>

        
        </div>

        <div className="about-content">
          <br></br>
          <p>
            Established in 2019 in Hyderabad, ALPHA PROJECTS
            is a professional and disciplined HVAC organization
            with nearly 5 years of experience in delivering
            real-time HVAC solutions for commercial,
            industrial, and institutional projects.
          </p>
          <br></br>
          <p>
            We specialize in designing, engineering,
            installation, testing, commissioning, servicing,
            and maintenance of customized HVAC systems on
            projects of every scale.
          </p>
          <br></br>
          <p>
            By adopting advanced technologies and innovative
            engineering practices, we deliver energy-efficient
            HVAC systems that provide exceptional performance,
            operational reliability, and long-term value.
          </p>
          <br></br>
          <div className="industry-grid">

  <div className="industry-box">
    Manufacturing Facilities
  </div>

  <div className="industry-box">
    Hospitals
  </div>

  <div className="industry-box">
    Hotels
  </div>

  <div className="industry-box">
    IT Companies
  </div>

  <div className="industry-box">
    Pharmaceutical Industries
  </div>

  <div className="industry-box">
    Educational Institutions
  </div>

  <div className="industry-box">
    Shopping Malls
  </div>

  <div className="industry-box">
    Retail Showrooms
  </div>

  <div className="industry-box">
    Offices
  </div>

  <div className="industry-box">
    Commercial Establishments
  </div>

</div>

        </div>

      </section>

      {/* ================= WHY CHOOSE US ================= */}

<section className="why-section">

  <div className="section-header">

    <span className="section-tag">
      WHY CHOOSE US
    </span>

    <h2>
      Trusted HVAC Expertise You Can Rely On
    </h2>

    <p className="section-subtitle">
      Delivering innovative, energy-efficient, and
      reliable HVAC solutions with a commitment to
      engineering excellence and customer satisfaction.
    </p>

  </div>

  <div className="why-grid">

    <div className="why-card">

      <div className="why-icon">01</div>

      <h3>5+ Years Experience</h3>

      <p>
        Proven expertise in executing HVAC projects
        across commercial and industrial sectors.
      </p>

    </div>

    <div className="why-card">

      <div className="why-icon">02</div>

      <h3>Certified Professionals</h3>

      <p>
        Highly skilled engineers and technicians
        committed to quality workmanship.
      </p>

    </div>

    <div className="why-card">

      <div className="why-icon">03</div>

      <h3>Energy Efficient Solutions</h3>

      <p>
        Advanced HVAC systems designed for
        sustainability and optimized performance.
      </p>

    </div>

    <div className="why-card">

      <div className="why-icon">04</div>

      <h3>Reliable Technical Support</h3>

      <p>
        Prompt after-sales support and dependable
        maintenance services for long-term reliability.
      </p>

    </div>

  </div>

</section>

      {/* ================= VISION & MISSION ================= */}

<section className="vision-section">

  <div className="section-header">

    <h2>Building The Future Of HVAC Excellence</h2>
  </div>

  <div className="vision-wrapper">

    {/* Vision */}

    <div className="vision-row">

      <div className="vision-text">

        <h3>Our Vision</h3>

        <p>
          To be the trusted authority for premium HVAC
          and air conditioning solutions by setting
          industry benchmarks through innovation,
          engineering excellence, and sustainable
          practices.
        </p>

      </div>

      <div className="vision-image">
        <img src={visionImg} alt="Vision" />
      </div>

    </div>

    {/* Mission */}

    <div className="vision-row reverse-row">

      <div className="vision-text">

        <h3>Our Mission</h3>

        <p>
          Leveraging expertise in design, engineering,
          installation, and maintenance to create
          efficient and comfortable indoor environments
          across commercial, industrial, and
          institutional sectors throughout India.
        </p>

      </div>

      <div className="vision-image">
        <img src={missionImg} alt="Mission" />
      </div>

    </div>

  </div>

<section className="management-section">

  <div className="management-box">


    <p className="management-quote">
      Alpha guarantees the delivery of the best quality,
      on time, within budget, while utilizing advanced
      technology across all projects. We are committed
      to creating long-term value for our Clients,
      Employees, and Society.
    </p>

    <div className="management-line"></div>


<h3 className="management-name">
  Akbar, <span>Managing Director</span>
</h3>

  </div>

</section>

</section>
     {/* ================= CONTACT SECTION ================= */}

<section className="contact-section">

  <div className="contact-overlay">

    <div className="contact-content">

      <span className="contact-tag">
        LET'S CONNECT
      </span>

      <h2>
        Let’s Build Better Indoor Environments
      </h2>

      <p>
        Partner with ALPHA PROJECTS for reliable,
        energy-efficient, and high-performance HVAC
        solutions tailored to your commercial and
        industrial requirements.
      </p>

      <div className="contact-buttons">

      <a
  href="https://wa.me/919392603146?text=Hello%20Alpha%20Projects,%20I%20am%20interested%20in%20your%20HVAC%20services."
  target="_blank"
  rel="noopener noreferrer"
>
  <button className="contact-btn">
    Get In Touch
  </button>
</a>

        <Link to="/projects">
  <button className="contact-secondary-btn">
    View Projects
  </button>
</Link>

      </div>

    </div>

  </div>

</section>

    </div>
  );
}

export default Home;