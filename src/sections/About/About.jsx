import "./About.css";

const details = {
    firstContent: "About Us",
    name: "Vishal Choudhary",
    description: "Frontend-focused Developer with building scalable and high-performing web applications. Skilled in creating dynamic user interfaces, integrating REST APIs, and delivering client- centric solutions. Holds a Computer Science degree with a specialization in Cyber Security,with a strong understanding of secure coding practices and web application fundamentals",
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
            <div className="profilecard__container__info__heading">
                <h1 className="profilecard__container__info__heading__text">Crafting Seamless
                    <br />User <span>Experiences</span>
                </h1>
            </div>
            <div className="profilecard__container__info__description">
                <h3>{name}</h3>
                <p>{description}</p>
            </div>
        </div>
    )
}               

export default About;