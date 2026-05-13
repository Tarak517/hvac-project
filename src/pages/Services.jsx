import cassetteImg from "../assets/cassette.jpg";
import splitImg from "../assets/package.jpg";
import chillerImg from "../assets/watercool.jpg";
import ventilationImg from "../assets/Centrifugal.jpg";
function Services() {
  const products = [
    {
      title: "Cassette AC",
      image: cassetteImg,
    },
    {
      title: "Split AC",
      image: splitImg,
    },
    {
      title: "Chiller Systems",
      image: chillerImg,
    },
    {
      title: "Ventilation Systems",
      image: ventilationImg,
    },
  ];
  return (
    
    <div className="services-page">

      {/* HERO SECTION */}
      <section className="services-hero">

        <div className="services-overlay">

          <span className="services-tag">
            OUR SERVICES
          </span>

          <h1>
            Complete HVAC Engineering Solutions
          </h1>

          <p>
            Delivering professional HVAC design, installation,
            commissioning, maintenance, automation, and
            turnkey engineering solutions for commercial
            and industrial projects.
          </p>

        </div>

      </section>

      {/* SERVICES SECTION */}
      <section className="services-section">

        {/* SERVICE CARD */}
        <div className="service-card">

          <h2>HVAC Supply & Installation</h2>

          <p>
            Complete Supply, Installation, Testing &
            Commissioning (SITC) services for:
          </p>

          <ul>
            <li>Chiller Systems</li>
            <li>VRF / VRV Systems</li>
            <li>Packaged Air Conditioners</li>
            <li>Split Air Conditioners</li>
            <li>Inverter Ductable Units</li>
            <li>AHU / FCU / CSU Systems</li>
            <li>Cooling Towers</li>
          </ul>

        </div>

        {/* SERVICE CARD */}
        <div className="service-card">

          <h2>Ducting & Piping Works</h2>

          <p>
            Precision fabricated HVAC ducting and piping
            systems with advanced insulation solutions.
          </p>

          <ul>
            <li>CNC Fabricated Ducts</li>
            <li>GI Duct Fabrication</li>
            <li>Thermal Insulation</li>
            <li>Acoustic Insulation</li>
            <li>Chilled Water Piping</li>
            <li>Grills & Diffusers</li>
          </ul>

        </div>

        {/* SERVICE CARD */}
        <div className="service-card">

          <h2>HVAC Controls & Automation</h2>

          <p>
            Advanced control systems for optimized
            HVAC performance and energy efficiency.
          </p>

          <ul>
            <li>Variable Frequency Drives (VFD)</li>
            <li>Variable Air Volume (VAV)</li>
            <li>Thermostats & Sensors</li>
            <li>Actuators</li>
            <li>Airflow Zoning Systems</li>
          </ul>

        </div>

        {/* SERVICE CARD */}
        <div className="service-card">

          <h2>HVAC Maintenance Services</h2>

          <p>
            Reliable operation and maintenance services
            for long-term HVAC performance.
          </p>

          <ul>
            <li>Preventive Maintenance</li>
            <li>Breakdown Maintenance</li>
            <li>Annual Maintenance Contracts</li>
            <li>System Troubleshooting</li>
            <li>Energy Optimization</li>
          </ul>

        </div>

        {/* SERVICE CARD */}
        <div className="service-card">

          <h2>Chiller & Condenser De-Scaling</h2>

          <p>
            Professional cleaning and de-scaling solutions
            to improve cooling efficiency and reduce
            operational losses.
          </p>

          <ul>
            <li>Chiller De-Scaling</li>
            <li>Condenser Cleaning</li>
            <li>Cooling Tower Maintenance</li>
            <li>Performance Optimization</li>
          </ul>

        </div>

        {/* SERVICE CARD */}
        <div className="service-card">

          <h2>Electrical & Structural Works</h2>

          <p>
            Supporting engineering solutions for HVAC
            infrastructure and utility systems.
          </p>

          <ul>
            <li>Electrical Panel Fabrication</li>
            <li>Control Panel Supply</li>
            <li>MS Structural Works</li>
            <li>Equipment Support Structures</li>
          </ul>

        </div>

      </section>

      {/* ENDING SECTION */}
      <section className="services-ending">

        <h2>
          Delivering Reliable HVAC Solutions
        </h2>

        <p>
          From commercial HVAC installations to large-scale
          industrial ventilation systems, Alpha Projects
          delivers engineering excellence, energy-efficient
          solutions, and long-term operational reliability.
        </p>

        <a
          href="https://wa.me/919392603146?text=Hello%20Alpha%20Projects,%20I%20am%20interested%20in%20your%20HVAC%20services."
          target="_blank"
          rel="noopener noreferrer"
          className="services-btn"
        >
          Enquiry More
          <span className="btn-arrow">→</span>
        </a>

      </section>
      {/* PRODUCTS */}
            <section className="about-section">
      
              <div className="section-top">
                <p>PRODUCT RANGE</p>
                <h2>Advanced HVAC Solutions</h2>
              </div>
      
              <div className="products-grid">
      
                {products.map((product, index) => (
                  <div className="product-card" key={index}>
      
                    <img src={product.image} alt={product.title} />
      
                    <h3>{product.title}</h3>
      
                  </div>
                  
                ))}
                
      
              </div>
      
            </section>

    </div>
  );
}

export default Services;