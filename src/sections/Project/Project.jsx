import { motion } from "framer-motion";
import { useState } from "react";
import "./Project.css";

import morton_wordpress from "../../assets/images/Projects/morton_wordpress.png";
import morton_shopify from "../../assets/images/Projects/morton_shopify.png";
import lotus from "../../assets/images/Projects/lotus.png";
import daphens from "../../assets/images/Projects/daphens.png";
import jordan from "../../assets/images/Projects/jordan.png";
import gpandme from "../../assets/images/Projects/gpandme.png";
import iron_on from "../../assets/images/Projects/iron_on.png";
import warren from "../../assets/images/Projects/warren.png";
import dellaluna from "../../assets/images/Projects/dellaluna.png";
import connectingEssence from "../../assets/images/Projects/connectingEssence.png";
import shuddhsavera from "../../assets/images/Projects/shuddhsavera.png";
import srtrip from "../../assets/images/Projects/srtrip.png";
import millenium from "../../assets/images/Projects/millenium.png";
import hometutor from "../../assets/images/Projects/hometutor.png";
import sumitracargo from "../../assets/images/Projects/sumitracargo.png";
import therapidswipper from "../../assets/images/Projects/therapidswipper.png";
import shopgiftmix from "../../assets/images/Projects/shopgiftmix.png";
import greatwaxclub from "../../assets/images/Projects/greatwaxclub.png";


const projectData = [
  {
    title: "Dellaluna",
    description: "Description of the Lotus Project",
    image: dellaluna,
    link: "https://dellaluna.uk/",
  },
  {
    title: "Lotus",
    description: "Description of the Lotus Project",
    image: lotus,
    link: "https://lotusmdwellness.com/",
  },
  {
    title: "Daphen's",
    description: "Description of the Lotus Project",
    image: daphens,
    link: "https://daphnesgreekroseville.com/",
  },
  {
    title: "Jordan Water Solution",
    description: "Description of the Lotus Project",
    image: jordan,
    link: "https://jordanswatersolutions.com/",
  },
  {
    title: "Morton Service",
    description: "Description of the Lotus Project",
    image: morton_wordpress,
    link: "https://mortonstones.com",
  },
  {
    title: "GP and ME",
    description: "Description of the Lotus Project",
    image: gpandme,
    link: "https://gpandme.co.uk/",
  },
  {
    title: "Morton E-comm",
    description: "Description of the Daphen's Project",
    image: morton_shopify,
    link: "https://shop.mortonstones.com/",
  },
  {
    title: "Iron On",
    description: "Description of the Lotus Project",
    image: iron_on,
    link: "https://iron-on.com/",
  },
  {
    title: "Warren",
    description: "Description of the Lotus Project",
    image: warren,
    link: "https://wrnelchemali.com/",
  },
  {
    title: "Connecting Essence",
    description: "Description of the Lotus Project",
    image: connectingEssence,
    link: "https://connectingwithyouressence.com/",
  },
  {
    title: "Shuddh Savera",
    description: "Description of the Lotus Project",
    image: shuddhsavera,
    link: "https://shuddhsavera.com/",
  },
  {
    title: "SR Trip",
    description: "Description of the Lotus Project",
    image: srtrip,
    link: "https://srtrip555.in/",
  },
  {
    title: "Millenium Welding",
    description: "Description of the Lotus Project",
    image: millenium,
    link: "https://milleniumwelding.com/",
  },
  {
    title: "Home Tutor",
    description: "Description of the Lotus Project",
    image: hometutor,
    link: "https://hometutorpanipat.in/",
  },
  {
    title: "Shop Gift Mix",
    description: "Description of the Lotus Project",
    image: shopgiftmix,
    link: "https://shopgiftmix.com/",
  },
  {
    title: "The Rapid Swipper",
    description: "Description of the Lotus Project",
    image: therapidswipper,
    link: "https://therapidsweeper.com/",
  },
  {
    title: "Great Wax Club",
    description: "Description of the Lotus Project",
    image: greatwaxclub,
    link: "https://greatwaxclub.com/",
  },
  {
    title: "Sumitra Cargo Movers",
    description: "Description of the Lotus Project",
    image: sumitracargo,
    link: "https://sumitracargomovers.in/",
  },
];

const Project = () => {
  const [visibleProjects, setVisibleProjects] = useState(6);

  const loadMoreProjects = () => {
    setVisibleProjects((prev) => prev + 3);
  };

  return (
    <div className="project-container" id="project">
      <div className="project-heading-title">
        <p>Projects</p>
      </div>

      <div className="project-content">
        {projectData.slice(0, visibleProjects).map((project, index) => (
          <a href={project.link} target="__blank">
            <motion.div className="project-item"
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{
                duration: 0.8,
                delay: index * 0.2,
                ease: "easeOut",
              }}
            >
              <img src={project.image} alt={project.title} />
              <h2>{project.title}</h2>
              {/* <p>{project.description}</p> */}
              <button>View Project</button>
            </motion.div>
          </a>
        ))}
      </div>

      {/* Load More Button */}
      {visibleProjects < projectData.length && (
        <div className="load-more">
          <button onClick={loadMoreProjects}>Load More</button>
        </div>
      )}
    </div>
  );
};

export default Project;