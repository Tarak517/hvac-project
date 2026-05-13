import project1a from "../assets/project1a.jpg";
import project1b from "../assets/project1b.jpg";
import project1c from "../assets/project1c.jpg";

import project2a from "../assets/project2a.jpg";
import project2b from "../assets/project2b.jpg";
import project2c from "../assets/project2c.jpg";

export const projects = [
  {
    id: 1,
    title: "Commercial HVAC Installation",
    location: "Hyderabad",
    description:
      "Complete HVAC installation for modern commercial buildings with energy efficient systems.",

    details: {
      location: "Jayabheri Trendset Connect",
      value: "48 Lacs",
      scope:
        "scope:
  "Total covered area of 9800 Sqft with 8100 Sqft air-conditioned zone. Designed with centralized HVAC system based on heat load calculations and building orientation. Includes high-efficiency ducted air distribution, VRF/VRV systems, FAHU for fresh air, and zoned airflow control. Integrated thermostat-based automation with insulation, noise control, and energy-optimized system balancing for efficient and reliable performance."",
    },

    images: [project1a, project1b, project1c],
  },

  {
    id: 2,
    title: "Industrial Ventilation System",
    location: "Bangalore",
    description:
      "Advanced ventilation and ducting solutions designed for industrial safety and airflow control.",

    details: {
      location: "Industrial Zone, Bangalore",
      value: "62 Lacs",
      scope:
        "Designed and implemented full ventilation system for industrial factory ensuring safety, airflow efficiency, and energy optimization.",
    },

    images: [project2a, project2b, project2c],
  },
];