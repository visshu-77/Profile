import { motion } from "framer-motion";
import "./About.css";

const details = {
    firstContent: "About Us",
    name: "Vishal Choudhary",
    description: "Associate Software Engineer with building scalable and high-performing web applications. Skilled in creating dynamic user interfaces, integrating REST APIs, and delivering client- centric solutions. Holds a Computer Science degree with a specialization in Cyber Security,with a strong understanding of secure coding practices and web application fundamentals",
}

const About = () => {
    const {
        firstContent,
        name,
        description
    } = details;
    return (
        <div className="about__container" id="about">
            <div className="profilecard__container__info__text">
                <p>{firstContent}</p>
            </div>
            <motion.div className="profilecard__container__info__heading"
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{
                    duration: 1.7,
                    ease: "easeOut",
                }}
            >
                <h1 className="profilecard__container__info__heading__text">Crafting Seamless
                    <br />User <span>Experiences</span>
                </h1>
            </motion.div>
            <motion.div className="profilecard__container__info__description"
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{
                    duration: 1.7,
                    ease: "easeOut",
                }}
            >
                <h3>{name}</h3>
                <p>{description}</p>
            </motion.div>
        </div>
    )
}

export default About;