import "./Projects.css";
import { useState, useEffect } from "react";

import project1a from "../assets/project1a.jpg";
import project1b from "../assets/project1b.jpg";
import project1c from "../assets/project1c.jpg";

import project2a from "../assets/project2a.jpg";
import project2b from "../assets/project2b.jpg";
import project2c from "../assets/project2c.jpg";

import project3a from "../assets/project3a.jpg";
import project3b from "../assets/project3b.jpg";
import project3c from "../assets/project3c.jpg";

import project4a from "../assets/project4a.jpg";
import project4b from "../assets/project4b.jpg";
import project4c from "../assets/project4c.jpg";

function Projects() {
const [openId, setOpenId] = useState(null);
 const projects = [
  {
    id: 1,
    title: "INNOVAN IT SOLUTION",
    location: "Hyderabad",
    description:
      "Complete HVAC installation for modern commercial buildings with energy efficient systems.",
    details: {
      location: "Jayabheri Trendset Connect,Hyderabad",
      scope:
        "Total covered area of 9800 Sqft with 8100 Sqft air-conditioned zone...",
    },
    images: [project1a, project1b, project1c],
  },
  {
    id: 2,
    title: "INFOSERVICES Phase-2",
    location: "Hyderabad",
    description: "Advanced ventilation systems.",
    details: {
      location: "Jayabheri Trendset Connect,Hyderabad",
      scope: "Large scale IT infrastructure project.",
    },
    images: [project2a, project2b, project2c],
  },
  {
    id: 3,
    title: "EMPRADA MINES AND MINERALS",
    location: "Hyderabad",
    details: {
      location: "Jayabheri Trendset Connect, Hyderabad",
      scope: "A fully designed 8,900 Sqft air-conditioned commercial workspace equipped with advanced HVAC integration. The system was engineered to ensure optimized air distribution, precise temperature control, and continuous operational stability. The implementation focused on energy-efficient cooling, balanced airflow zoning, and enhanced indoor environmental quality, delivering uninterrupted performance and superior occupant comfort across all functional areas.",
    },
    images: [project3a, project3b, project3c],
  },
  {
    id: 4,
    title: "TECHTIERA",
    location: "Hyderabad",
    description:
      "A modern 6,500 Sqft air-conditioned office space designed with advanced interior planning and efficient space utilization to ensure a comfortable and productive working environment.",
    details: {
      location: " Jayabheri Trendset Connect,Hyderabad",
      scope: "Design and execution of a centralized HVAC system tailored for 6,500 Sqft office space. The scope includes optimized air distribution, zoned temperature control, energy-efficient cooling operation, and integration of fresh air management systems. The system was engineered to ensure stable performance, minimal downtime, and consistent indoor comfort across all working zones.",
    },
    images: [project4a, project4b, project4c],
  },
];

  const [indexes, setIndexes] = useState([0, 0,0,0]);

 useEffect(() => {
  const interval = setInterval(() => {
    setIndexes((prev) =>
      prev.map((val, i) => {
        const len = projects[i]?.images?.length || 1;
        return (val + 1) % len;
      })
    );
  }, 3500);

  return () => clearInterval(interval);
}, []);

  return (
    <div className="projects-page">

      {/* HEADER */}
      <section className="projects-header">
        <h1> Projects Gallery</h1>
        <p>
          Explore our completed HVAC installations,
          industrial ventilation systems, and turnkey
          commercial engineering solutions delivered
          with precision and quality.
        </p>
      </section>

      {/* PROJECT BOXES */}
      <section className="projects-list">

        {projects.map((project, index) => (
          <div className="project-box" key={index}>

            {/* IMAGE */}
            <div className="project-image">
              <img
  src={project.images?.[indexes[index]]}
  alt={project.title}
/>
            </div>

            {/* CONTENT */}
            <div className="project-info">

              <h2>{project.title}</h2>

              <h4>{project.location}</h4>

              <p>{project.description}</p>

              {/* KNOW MORE BUTTON */}
        <button
  className="know-more-btn"
  onClick={() =>
    setOpenId(openId === project.id ? null : project.id)
  }
>
  {openId === project.id ? "Show Less" : "Read More"} <span className="arrow">→</span>
</button>
{openId === project.id && (
  <div className="project-details">

    <p><b>Project Details</b></p>

    <p><b>Location:</b> {project.details.location}</p>

    <p><b>Scope:</b> {project.details.scope}</p>

  </div>
)}

            </div>

          </div>
        ))}

      </section>
   <section className="projects-ending">

  <h2>
    Delivering Engineering Excellence Across Every Project
  </h2>

  <p>
    From commercial HVAC installations to industrial
    ventilation systems, our projects showcase precision,
    reliability, and energy-efficient engineering solutions.
  </p>

  <a
    href="https://wa.me/919392603146?text=Hello%20Alpha%20Projects,%20I%20am%20interested%20in%20your%20HVAC%20services."
    target="_blank"
    rel="noopener noreferrer"
    className="enquiry-btn"
  >
    Enquiry More
    <span className="btn-arrow">→</span>
  </a>

</section>

    </div>
  );
}

export default Projects;