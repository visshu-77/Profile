import "./About.css";

const details = {
    firstContent:"About Us",
    name:"Alex Carry",
    description:"Hi, I’m Alex Carry, a dedicated UI/UX Designer with 10 years of experience creating meaningful digital experiences. I specialize in crafting user-centered designs that enhance engagement and drive results. By combining research, creativity, and technical skills, I deliver solutions that not only look great but also function seamlessly."
}

const About = () => {
    const {
        firstContent,
        name,
        description
     } = details;
    return (
        <div className="about__container">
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