const About = () => {

    return (
        <section className="section about-section" id="about">

            <div className="section-container">

                <div className="section-heading">

                    <p className="section-label">
                        ABOUT ME
                    </p>

                    <h2>
                        Building solutions with
                        <span> code & creativity.</span>
                    </h2>

                </div>

                <div className="about-grid">

                    <div className="about-text">

                        <p>
                            I'm Soumyadeep Mridha, a developer interested
                            in building modern and practical software
                            applications.
                        </p>

                        <p>
                            My primary focus is Python and Django backend
                            development. I also work with PostgreSQL,
                            HTML, CSS, JavaScript and React to create
                            complete web applications.
                        </p>

                        <p>
                            I'm continuously improving my knowledge of
                            Artificial Intelligence and Machine Learning
                            and exploring how AI can be integrated into
                            real-world applications.
                        </p>

                        <a
                            href="#contact"
                            className="text-link"
                        >
                            Let's build something →
                        </a>

                    </div>

                    <div className="about-stats">

                        <div className="stat-card">
                            <strong>Python</strong>
                            <span>Core Technology</span>
                        </div>

                        <div className="stat-card">
                            <strong>Django</strong>
                            <span>Backend Development</span>
                        </div>

                        <div className="stat-card">
                            <strong>React</strong>
                            <span>Frontend Development</span>
                        </div>

                        <div className="stat-card">
                            <strong>AI / ML</strong>
                            <span>Growing Expertise</span>
                        </div>

                    </div>

                </div>

            </div>

        </section>
    )
}

export default About