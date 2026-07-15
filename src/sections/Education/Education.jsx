import { motion } from "framer-motion";

import "./Education.css";

const educationData = [
    {
        time: "01/07/2021 - 01/07/2025",
        title: "B.Tech in Computer Science",
        company: "Cyber Security",
        description: "Graduated with expertise in software engineering, secure coding practices, and modern web development technologies.",
        location: "Shree Vaishnav Vidyapeeth Vishwavidyalaya, Indore, Mp",
        cgpa: "7.5"
    },
    {
        time: "01/01/2025 - 01/08/2025",
        title: "Senior Secondary Education",
        company: "PCM",
        description: "Completed higher secondary education with a focus on science, strengthening analytical thinking and problem-solving skills that sparked my interest in technology.",
        location: "Gaurav Vaibhav School, Indore, Mp",
        cgpa: "6.8"
    },
    {
        time: "01/09/2024 - 31/12/2024",
        title: "Secondary Education",
        company: "CBSE",
        description: "Established a solid academic foundation while developing curiosity, discipline, and a passion for learning that inspired my journey into software development.",
        location: "Indore Public School, Sanwer, Mp",
        cgpa: "6.7"
    },

];

const Education = () => {
    return (
        <div className="education-container" id="education">
            <div className="education-content">
                <div className="education-title">
                    <h3>Education</h3>
                </div>
                <div className="education-item-container">
                    <div className="education-item-main">
                        {educationData.map((edu, index) => (
                            <motion.div
                                key={index}
                                className="education-item"
                                initial={{ opacity: 0, x: -100 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: false, amount: 0.3 }}
                                transition={{
                                    duration: 0.8,
                                    delay: index * 0.2,
                                    ease: "easeOut",
                                }}
                            >
                                <div>
                                    <p className="text-time">{edu.time}</p>
                                    <h2 className="text-title">
                                        {edu.title} - <span>{edu.company}</span>
                                    </h2>
                                    <p className="text-description">{edu.description}</p>
                                    <p className="text-location">Location: {edu.location}</p>
                                    <p className="text-cgpa">CGPA: {edu.cgpa}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Education;