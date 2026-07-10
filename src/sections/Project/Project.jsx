import { useState } from "react";
import "./Project.css";

import lotusProject from "../../assets/images/Projects/lotus_md.png";
import daphensProject from "../../assets/images/Projects/Daphens.png";


const projectData = [
  {
    title: "Lotus",
    description: "Description of the Lotus Project",
    image: lotusProject,
    link: "#",
  },
  {
    title: "Daphen's",
    description: "Description of the Daphen's Project",
    image: daphensProject,
    link: "#",
  },
  {
    title: "Lotus Project",
    description: "Description of the Lotus Project",
    image: lotusProject,
    link: "#",
  },
  {
    title: "Lotus Project",
    description: "Description of the Lotus Project",
    image: lotusProject,
    link: "#",
  },
  {
    title: "Lotus Project",
    description: "Description of the Lotus Project",
    image: lotusProject,
    link: "#",
  },
  {
    title: "Lotus Project",
    description: "Description of the Lotus Project",
    image: lotusProject,
    link: "#",
  },
  {
    title: "Lotus Project",
    description: "Description of the Lotus Project",
    image: lotusProject,
    link: "#",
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
          <div className="project-item" key={index}>
            <img src={project.image} alt={project.title} />
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <button>View Project</button>
          </div>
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