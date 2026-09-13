const Hero = () => {

    return (
        <section className="hero" id="home">

            <div className="hero-container">

                <div className="hero-content">

                    <p className="hero-small">
                        HELLO, I'M
                    </p>

                    <h1>
                        SOUMYADEEP
                        <span> MRIDHA</span>
                    </h1>

                    <h2>
                       Python & Django Developer | Backend Development | PostgreSQL | REST APIs | AI/ML Enthusiast | Building Real-World Applications
                    </h2>

                    <p className="hero-description">
                        I build modern web applications using Python,
                        Django, PostgreSQL, React and AI technologies.
                        I enjoy turning ideas into clean, functional
                        and scalable software.
                    </p>

                    <div className="hero-buttons">

                        <a
                            href="#projects"
                            className="primary-button"
                        >
                            View My Work
                        </a>

                        <a
                            href="#contact"
                            className="secondary-button"
                        >
                            Contact Me
                        </a>

                    </div>

                    <div className="social-links">

                        <a
                            href="https://github.com/ersoumyadeep/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            GitHub
                        </a>

                        <a
                            href="https://www.linkedin.com/in/soumyadeepmridha/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            LinkedIn
                        </a>

                    </div>

                </div>

                <div className="hero-card">

                    <div className="code-window">

                        <div className="window-header">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>

                        <div className="code-content">

                            <p>
                                <span className="code-purple">
                                    className
                                </span>{' '}
                                Developer:
                            </p>

                            <p className="code-indent">
                                name = <span className="code-green">
                                    "Soumyadeep"
                                </span>
                            </p>

                            <p className="code-indent">
                                role = <span className="code-green">
                                    "Python Developer"
                                </span>
                            </p>

                            <p className="code-indent">
                                skills = [
                            </p>

                            <p className="code-indent-2">
                                <span className="code-green">
                                    "Python"
                                </span>,
                            </p>

                             <p className="code-indent-2">
                                <span className="code-green">
                                    "AI / ML"
                                </span>
                            </p>

                            <p className="code-indent-2">
                                <span className="code-green">
                                    "Django"
                                </span>,
                            </p>

                            <p className="code-indent-2">
                                <span className="code-green">
                                    "PostgreSQL"
                                </span>,
                            </p>

                            <p className="code-indent-2">
                                <span className="code-green">
                                    "React"
                                </span>
                            </p>

                            <p className="code-indent-2">
                                <span className="code-green">
                                    "Html & CSS"
                                </span>
                            </p>

                            <p className="code-indent-2">
                                <span className="code-green">
                                    "JavaScript"
                                </span>
                            </p>
                             <p className="code-indent-2">
                                <span className="code-green">
                                    "PostgreSQL"
                                </span>
                            </p>

                           

                            <p className="code-indent">
                                ]
                            </p>

                            <p>
                                <span className="code-purple">
                                    status
                                </span> = <span className="code-green">
                                    "Building..."
                                </span>
                            </p>

                        </div>

                    </div>

                </div>

            </div>

            <div className="scroll-indicator">
                <span></span>
                Scroll to explore
            </div>

        </section>
    )
}

export default Hero