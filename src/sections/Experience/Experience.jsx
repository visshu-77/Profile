import "./Experience.css";

const experienceData = [
    {
        time: "01/09/2025 - Present",
        title: "Associate Software Engineer",
        company: "Techinfini Solutions",
        description: "Developed and maintained web applications using React and Node.js. Developed and maintained web applications using React and Node.js. Developed and maintained web applications using React and Node.js.",
        location: "Indore, Mp"
    },
    {
        time: "01/01/2025 - 01/08/2025",
        title: "Web Developer",
        company: "Appzeto pvt. ltd.",
        description: "Developed and maintained web applications using React and Node.js.",
        location: "Indore, Mp"
    },
    {
        time: "01/09/2024 - 31/12/2024",
        title: "Web Developer Intern",
        company: "Logical Softech",
        description: "Developed and maintained web applications using React and Node.js.",
        location: "Indore, Mp"
    },
    
];

const Experience = () =>{
    return(
        <div className="experience-container" id="experience">
            <div className="experience-content">
                <div className="experience-title">
                    <h3>Work Experience</h3>
                </div>
                <div className="experience-item-container">
                    <div className="experience-item-main">
                        {experienceData.map((exp, index) => (
                            <div className="experience-item" key={index}>
                                <div>
                                <p className="text-time">{exp.time}</p>
                                <h2 className="text-title">{exp.title} - <span>{exp.company}</span></h2>
                                <p className="text-description">{exp.description}</p>
                                <p className="text-location">Location: {exp.location}</p>
                                </div>
                                <div className="currently__working">
                                    {index === 0 && <span>Currently Working</span>}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Experience;