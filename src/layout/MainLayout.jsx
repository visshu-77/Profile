import ProfileCard from "../components/profilecard/profilecard";

import "./MainLayout.css";

import Home from "../sections/Home/Home";
import About from "../sections/About/About";
import Project from "../sections/Project/Project";
import Contact from "../sections/Contact/Contact";
import Experience from "../sections/Experience/Experience";
import Education from  "../sections/Education/Education";
import Skills from "../sections/Skills/Skills";

const MainLayout = () =>{
    return (
        <main className="main-layout page-width">
            <aside className="main-layout__sidebar">
                <ProfileCard />
            </aside>

            <section className="main-layout__content">
                <Home />
                <About />
                <Skills />
                <Experience />
                <Project />
                <Education />
                <Contact />
            </section>
        </main>
    )
}

export default MainLayout;