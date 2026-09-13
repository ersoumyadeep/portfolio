const Footer = () => {

    return (
        <footer className="footer">

            <div className="footer-container">

                <img
                    src="/images/logo.jpg"
                    alt="Logo"
                    className="logo-image"
                />

                <p>
                    Designed & developed by Soumyadeep Mridha
                </p>

                <div className="footer-links">

                    <a href="#home">
                        Home
                    </a>

                    <a href="#about">
                        About
                    </a>

                    <a href="#projects">
                        Projects
                    </a>

                    <a href="#contact">
                        Contact
                    </a>

                </div>

            </div>

            <div className="copyright">
                © 2026 Soumyadeep Mridha. All rights reserved.
            </div>

        </footer>
    )
}

export default Footer