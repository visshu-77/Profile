import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";

import './navbar.css';

import logo from "../../assets/images/logo.png";

const data = [
    {
        name: "Vishal Choudhary",
        ThemeText: "Change Theme",
        buttonText: "Hire Me",
    }
]

const Navbar = () => {

    const { toggleTheme, theme } = useContext(ThemeContext);

    return (
        <header className="navbar">
            <div className="navbar-container page-width">
                <div className="logo_name">
                    <div className="image__logo">
                        <img src={logo} alt="Vishal Choudhary" />
                    </div>
                    {/* <h2 className="logo">Vishal</h2> */}
                </div>
                <div className="navbar-buttons">
                    <div className="theme-button">
                        {/* <button onClick={toggleTheme}>
                            {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
                        </button> */}
                    </div>
                    <div className="hire-me-button">
                        <div className="hire-me">
                            <a href='mailto:vishal676570@gmail.com'>Hire Me</a>
                        </div>
                        {/* <div className='hireButton'>
                            <h1>whatsapp</h1>
                            <h2>Email</h2>
                        </div> */}
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Navbar;