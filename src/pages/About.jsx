import "./About.css";

import aboutImg from "../assets/about-hvac.jpg";

import client1 from "../assets/client1.jpg";
import client2 from "../assets/client2.jpg";
import client3 from "../assets/client3.jpg";
import client4 from "../assets/client4.jpg";
import client5 from "../assets/client5.jpg";

export default function About() {

  return (
    <div className="about-page">

      {/* HERO */}
      <section className="about-hero">
        <div className="about-overlay">

          <div className="about-hero-content">

            <h1>
              Engineering Comfort With
              <span> Precision & Innovation</span>
            </h1>

            <p>
              ALPHA PROJECTS delivers reliable HVAC solutions for
              commercial, industrial, and institutional spaces with
              engineering excellence and long-term performance.
            </p>

          </div>

        </div>
      </section>

      {/* ABOUT */}
      <section className="about-section">

        <div className="section-top">
          <p>ABOUT US</p>
          <h2>Smart HVAC Solutions Built Around Performance</h2>
        </div>

        <div className="about-grid">

          <div className="about-content">
            <p>
              ALPHA PROJECTS is a Hyderabad-based HVAC engineering company
              specializing in modern climate control systems designed for
              efficiency, sustainability, and reliability.
            </p>

            <p>
              Our experienced team combines technical expertise with advanced
              engineering practices to deliver dependable HVAC solutions for
              projects of every scale.
            </p>
          </div>

          <img
            src={aboutImg}
            alt="HVAC"
          />

        </div>
      </section>

      
      {/* CLIENTS */}
<section className="about-section clients-section">

  <div className="section-top">
    <p>TRUSTED BY</p>
    <h2>Our Clients</h2>
  </div>

  <div className="logo-slider">

    <div className="logo-track">

     <img src={client1} alt="client" />
      <img src={client2} alt="client" />
      <img src={client3} alt="client" />
      <img src={client4} alt="client" />
      <img src={client5} alt="client" />

      {/* Duplicate for smooth animation */}
      <img src={client1} alt="client" />
      <img src={client2} alt="client" />
     <img src={client3} alt="client" />
      <img src={client4} alt="client" />
      <img src={client5} alt="client" />

    </div>

  </div>

</section>

    </div>
  );
}