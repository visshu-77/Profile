import './navbar.css';

const navbar = () => {
    return(
        <header className="navbar">
            <div className="navbar-container page-width">
                <div className="logo_name">
                    <h2 className="logo">Name</h2>
                </div>
                <div className="navbar-buttons">
                    <div className="theme-button">
                        <a>change theme</a>
                    </div>
                    <div className="hire-me-button">
                        <div className="hire-me"><a>Hire Me</a></div>
                        <div className="menu">menu</div>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default navbar;