import "./Home.css";

import arrowIcon from "../../assets/icons/arrow1.svg";

const details = {
        firstContent: "Hi, I’m Alex, a dedicated UI/UX Designer",
        secondContent: "Your gateway to innovative design, seamless user experiences, and impactful solutions. Turning complex ideas into user-friendly designs.",
        experience: "10 YEARS OF EXPERIENCE",
        contactText: "Lets Work Together"
};


const Home = () => {
    const {
        firstContent,
        secondContent,
        experience,
        contactText,
    } = details;

    return (
        <div className="home__container" id="home">
            <div className="profilecard__container__info__text">
                <p>{firstContent}</p>
            </div>
            <div className="profilecard__container__info__heading">
                <h1 className="profilecard__container__info__heading__text">Designing Intuitive
                    <br />Experiences <span>Inspire</span>
                </h1>
            </div>
            <div className="profilecard__container__info__description">
                <p>{secondContent}</p>
            </div>
            <div className="profilecard__container__info__experience">
                <a href="#" className="experience-circle">
                    <svg viewBox="0 0 200 200" width="180" height="180">
                        <defs>
                            <path
                                id="textCircle"
                                d="M100,100
                   m-70,0
                   a70,70 0 1,1 140,0
                   a70,70 0 1,1 -140,0" />
                        </defs>

                        <text font-size="14" font-weight="600" letter-spacing="3">
                            <textPath href="#textCircle">
                                {experience} • {experience} •
                            </textPath>
                        </text>
                    </svg>
                </a>
            </div>
            <div className="profilecard__container__info__contact">
                <a>{contactText} <span><img src={arrowIcon} alt="Arrow" className="arrow-icon" width="40" height="40"/></span></a>
            </div>
        </div>
    )
}

export default Home;