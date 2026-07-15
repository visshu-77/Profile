import { motion } from "framer-motion";
import "./Experience.css";

const experienceData = [
    {
        time: "01/09/2025 - Present",
        title: "Associate Software Engineer",
        company: "Techinfini Solutions",
        description: "Developing scalable React.js, shopify and wordpress applications with REST API integration while collaborating with clients to deliver high-performance, user-centric web solutions.",
        location: "Indore, Mp"
    },
    {
        time: "01/01/2025 - 01/08/2025",
        title: "Web Developer",
        company: "Appzeto pvt. ltd.",
        description: "Built and customized Shopify stores, implemented theme enhancements, and integrated third-party APIs to create seamless e-commerce experiences.",
        location: "Indore, Mp"
    },
    {
        time: "01/09/2024 - 31/12/2024",
        title: "Web Developer Intern",
        company: "Logical Softech",
        description: "Developed full-stack MERN applications with secure JWT authentication and RESTful APIs while gaining hands-on experience in modern web development.",
        location: "Indore, Mp"
    },

];

const Experience = () => {
    return (
        <div className="experience-container" id="experience">
            <div className="experience-content">
                <div className="experience-title">
                    <h3>Work Experience</h3>
                </div>
                <div className="experience-item-container">
                    <div className="experience-item-main">
                        {experienceData.map((exp, index) => (
                            <motion.div className="experience-item"
                                key={index}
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
                                    <p className="text-time">{exp.time}</p>
                                    <h2 className="text-title">{exp.title} - <span>{exp.company}</span></h2>
                                    <p className="text-description">{exp.description}</p>
                                    <p className="text-location">Location: {exp.location}</p>
                                </div>
                                <div className="currently__working">
                                    {index === 0 && <span>Currently Working</span>}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Experience;