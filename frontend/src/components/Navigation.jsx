import { useState } from 'react'

const Navigation = () => {

    const [menuOpen, setMenuOpen] = useState(false)

    const closeMenu = () => {
        setMenuOpen(false)
    }

    return (
        <header className="navigation">

            <nav className="nav-container">

                <img
                    src="/images/logo.jpg"
                    alt="Logo"
                    className="logo-image"
                />

                <button
                    className="menu-button"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    ☰
                </button>

                <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>

                    <li>
                        <a href="#home" onClick={closeMenu}>
                            Home
                        </a>
                    </li>

                    <li>
                        <a href="#about" onClick={closeMenu}>
                            About
                        </a>
                    </li>

                    <li>
                        <a href="#skills" onClick={closeMenu}>
                            Skills
                        </a>
                    </li>

                    <li>
                        <a href="#projects" onClick={closeMenu}>
                            Projects
                        </a>
                    </li>

                    <li>
                        <a href="#experience" onClick={closeMenu}>
                            Experience
                        </a>
                    </li>

                    <li>
                        <a href="#contact" onClick={closeMenu}>
                            Contact
                        </a>
                    </li>

                </ul>

                <a
                    href="#contact"
                    className="nav-button"
                >
                    Let's Talk
                </a>

            </nav>

        </header>
    )
}

export default Navigation