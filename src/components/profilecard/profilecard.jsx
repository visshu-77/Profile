import { motion } from "framer-motion";
import "./profilecard.css";

import profileImage from "../../assets/images/hero-img1.png";

import HomeIcon from "../icons/HomeIcon.jsx";
import ExperienceIcon from "../icons/ExperienceIcon.jsx";
import ProjectIcon from "../icons/ProjectIcon.jsx";
import ContactIcon from "../icons/ContactIcon.jsx";
import EducationIcon from "../icons/EducationIcon.jsx";
import SkillsIcon from "../icons/SkillsIcon.jsx";
import AboutIcon from "../icons/AboutIcon.jsx";

import socialIcon1 from "../../assets/icons/s-icon1.svg";
import socialIcon2 from "../../assets/icons/s-icon2.svg";
import socialIcon3 from "../../assets/icons/s-icon3.svg";
import socialIcon4 from "../../assets/icons/s-icon4.svg";
import socialIcon5 from "../../assets/icons/s-icon5.svg";

import downloadIcon from "../../assets/icons/download1.svg";

import resume from "../../assets/resume/VishalChoudharyResume.pdf";

// Social Icons with individual links
const socialIcons = [
    {
        icon: socialIcon1,
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/your-profile"
    },
    {
        icon: socialIcon2,
        name: "GitHub",
        url: "https://github.com/your-profile"
    },
    {
        icon: socialIcon3,
        name: "Twitter",
        url: "https://twitter.com/your-profile"
    },
    {
        icon: socialIcon4,
        name: "Instagram",
        url: "https://instagram.com/your-profile"
    },
    {
        icon: socialIcon5,
        name: "Email",
        url: "mailto:your-email@example.com"
    }
];

const details = [
    {
        name: "Vishal Choudhary",
        description: "Hi I'm Vishal Choudhary",
        socialIcons: socialIcons,
        downloadLink: resume,
        downloadText: "Download Now",
        content: "copyright @ 2026 Your Name. All rights reserved."
    }
];

const menuItems = [
    {
        label: "Home",
        icon: HomeIcon,
        className: "profilecard__container__svg__home",
        url: "#home",
    },
    {
        label: "About",
        icon: AboutIcon,
        className: "profilecard__container__svg__about",
        url: "#about",
    },
    {
        label: "Skills",
        icon: SkillsIcon,
        className: "profilecard__container__svg__skills",
        url: "#skills",
    },
    {
        label: "Experience",
        icon: ExperienceIcon,
        className: "profilecard__container__svg__experience",
        url: "#experience",
    },
    {
        label: "Project",
        icon: ProjectIcon,
        className: "profilecard__container__svg__project",
        url: "#project",
    },
    {
        label: "Education",
        icon: EducationIcon,
        className: "profilecard__container__svg__education",
        url: "#education",
    },
    {
        label: "Contact",
        icon: ContactIcon,
        className: "profilecard__container__svg__contact",
        url: "#contact",
    },
];

const Profilecard = () => {
    return (
        <section className="profilecard">
            <motion.div
                className="profilecard__container page-width"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{
                    duration: 0.8,
                    ease: "easeOut",
                }}
            >
                <div className="profilecard__container__svg__main__conatiner">
                    {menuItems.map(({ label, icon: Icon, className, url }) => (
                        <a
                            href={url}
                            className={`profilecard__container__svg ${className}`}
                            key={label}
                        >
                            <Icon />
                            <div className={`profilecard__container__svg__text ${className}`}>
                                <div className="icon__text">
                                    <p>{label}</p>
                                </div>
                            </div>
                        </a>
                    ))}
                </div>
                <div className="profilecard__container__info">
                    <div className="profilecard__container__info__image">
                        <img src={profileImage} alt="Vishal Choudhary" />
                    </div>
                    <div className="profilecard__container__info__text">
                        <h1>{details[0].name}</h1>
                        <p>
                            {details[0].description}
                        </p>
                        <div className="profilecard__container__info__text__socials">
                            <div className="social__icons">
                                {details[0].socialIcons.map((social) => (
                                    <a
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        key={social.name}
                                        aria-label={social.name}
                                    >
                                        <img
                                            src={social.icon}
                                            alt={social.name}
                                        />
                                    </a>
                                ))}
                            </div>
                        </div>
                        <div className="profilecard__container__info__text__buttons">
                            <a
                                href={details[0].downloadLink}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {details[0].downloadText}
                                <span>
                                    <img
                                        src={downloadIcon}
                                        alt="Download"
                                        className="download-icon"
                                        width="20"
                                        height="20"
                                    />
                                </span>
                            </a>
                        </div>
                        <div className="profilecard__container__info__text__lineContent">
                            <p>
                                {details[0].content}
                            </p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};


export default Profilecard;