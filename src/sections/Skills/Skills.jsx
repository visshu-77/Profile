import { motion } from "framer-motion";
import React from "react";
import { useState } from "react";
import "./Skills.css";

import htmlIcon from "../../assets/icons/html.svg";
import jsIcon from "../../assets/icons/java-script.svg";
import react from "../../assets/icons/physics.svg";
import nodejs from "../../assets/icons/nodejs.svg";
import expressjs from "../../assets/icons/programing.svg";
import shopify from "../../assets/icons/shopify.svg";
import liquid from "../../assets/icons/shopify.svg";
import woocommerce from "../../assets/icons/woocommerce.svg";
import mongodb from "../../assets/icons/server.svg";
import github from "../../assets/icons/github.svg";
import vscode from "../../assets/icons/vscode.png";
import postman from "../../assets/icons/postman.png";
import figma from "../../assets/icons/figma.png";

const skillsData = {
    tab1: [
        { name: "HTML / CSS", icon: htmlIcon, percentage: "90%" },
        { name: "JavaScript", icon: jsIcon, percentage: "80%" },
        { name: "React", icon: react, percentage: "85%" }
    ],
    tab2: [
        { name: "Node.js", icon: nodejs, percentage: "75%" },
        { name: "Express.js", icon: expressjs, percentage: "75%" }
    ],
    tab3: [
        { name: "Shopify", icon: shopify, percentage: "85%" },
        { name: "Liquid", icon: liquid, percentage: "85%" },
        { name: "WooCommerce", icon: woocommerce, percentage: "90%" }
    ],
    tab4: [
        { name: "MongoDB", icon: mongodb, percentage: "70%" }
    ],
    tab5: [
        { name: "GitHub", icon: github, percentage: "75%" },
        { name: "VsCode", icon: vscode, percentage: "80%" },
        { name: "Postman", icon: postman, percentage: "85%" },
        { name: "Figma", icon: figma, percentage: "80%" }
    ]
}

const tabs = [
    { id: "tab1", label: "Frontend" },
    { id: "tab2", label: "Backend" },
    { id: "tab3", label: "E-commerce" },
    { id: "tab4", label: "Database" },
    { id: "tab5", label: "Tools" }
]

const Skills = () => {
    const [activeTab, setActiveTab] = useState("tab1");

    return (
        <div className="skills_container" id="skills">
            <div>
                <div className="profilecard__container__info__text">
                    <p>skills</p>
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
                    <h1 className="profilecard__container__info__heading__text">The Code Behind
                        <br />Digital <span>Excellence</span>
                    </h1>
                </motion.div>
                <div className="tabs__container">
                    <div className="tabs__container__first_div">
                        <div className="tabs__container__headings">

                            {tabs.map(tab => (
                                <button
                                    key={tab.id}
                                    className={
                                        activeTab === tab.id
                                            ? "tab active"
                                            : "tab"
                                    }
                                    onClick={() => setActiveTab(tab.id)}
                                >
                                    {tab.label}
                                </button>
                            ))}

                        </div>
                        <div className="tabs__container__content">

                            <div className="skills__conatiner__skills__icons">

                                {skillsData[activeTab].map(skill => (
                                    <motion.div className="skills__icon"
                                        key={skill.name}
                                        initial={{ opacity: 0, y: 10 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: false, amount: 0.3 }}
                                        transition={{
                                            duration: 0.8,
                                            delay: { skill } * 0.2,
                                            ease: "easeOut",
                                        }}
                                    >
                                        <div className="skills__icon__img">
                                            <img src={skill.icon} alt={skill.name} width="50" height="50" loading="lazy" />
                                        </div>
                                        <div className="skills__icon__text">
                                            <p className="skills__icon__percentage">{skill.percentage}</p>
                                            <p className="skills__icon__text__content">{skill.name}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Skills;                                                                  