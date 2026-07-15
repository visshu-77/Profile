import { motion } from "framer-motion";
import "./About.css";

const details = {
    firstContent: "About Us",
}

const About = () => {
    const {
        firstContent,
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
                <h1 className="profilecard__container__info__heading__text">Where Creativity
                    <br />Meets <span>Code</span>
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
                {/* <h3>{name}</h3> */}
                <p>
                    I'm Vishal Choudhary, an Associate Software Engineer passionate about building modern, responsive, and user-friendly web applications. With professional experience in React.js, Shopify, JavaScript, Node.js, Express.js, and MongoDB, I enjoy transforming ideas into scalable digital solutions that deliver real business value.<br /><br />
                    Over the course of my career, I've worked on client-focused projects ranging from custom web applications to Shopify stores, integrating REST APIs and creating seamless user experiences. I thrive in collaborative environments, enjoy solving complex problems, and continuously explore new technologies to enhance my development skills.<br /><br />
                    Holding a Bachelor's degree in Computer Science with a specialization in Cyber Security, I combine strong frontend expertise with secure coding practices and a solid understanding of web application architecture. My goal is to create high-performance applications that are clean, efficient, and impactful.<br /><br />
                    Beyond coding, I'm someone who believes in continuous growth, discipline, and staying active. Cricket has always been one of my favorite sports, and it has taught me valuable lessons about teamwork, patience, leadership, and performing under pressure. These qualities influence the way I approach software development and collaborate with teams.<br /><br />
                    I come from a rural background, where agriculture has been an important part of my family's life. Growing up in a farming environment taught me the value of hard work, consistency, and perseverance. Watching my family work with dedication every day shaped my mindset and inspired me to approach challenges with resilience and determination, both in my personal life and professional career.<br /><br />
                    Outside of work, I enjoy exploring new technologies, contributing to personal projects, and continuously improving my skills as a developer. I believe every project is an opportunity to learn something new and create meaningful solutions. My long-term goal is to build innovative products that positively impact people's lives while continuing to grow as a software engineer<br /><br />
                </p>
            </motion.div>
        </div>
    )
}

export default About;