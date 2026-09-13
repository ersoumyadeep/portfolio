const Experience = () => {

    return (
        <section
            className="section experience-section"
            id="experience"
        >

            <div className="section-container">

                <div className="section-heading">

                    <p className="section-label">
                        EXPERIENCE & EDUCATION
                    </p>

                    <h2>
                        My professional
                        <span> journey.</span>
                    </h2>

                </div>

                <div className="timeline">

                    <div className="timeline-item">

                        <div className="timeline-dot"></div>

                        <div className="timeline-content">

                            <span className="timeline-date">
                                2026
                            </span>

                            <h3>
                                AI / ML Internship
                            </h3>

                            <p>
                                Worked on concepts related to Artificial
                                Intelligence and Machine Learning while
                                developing practical programming and
                                problem-solving skills.
                            </p>

                        </div>

                    </div>

                    <div className="timeline-item">

                        <div className="timeline-dot"></div>

                        <div className="timeline-content">

                            <span className="timeline-date">
                                Current
                            </span>

                            <h3>
                                Full Stack Development
                            </h3>

                            <p>
                                Developing skills in Python, Django,
                                PostgreSQL, React and modern web
                                development.
                            </p>

                        </div>

                    </div>

                    <div className="timeline-item">

                        <div className="timeline-dot"></div>

                        <div className="timeline-content">

                            <span className="timeline-date">
                                Education
                            </span>

                            <h3>
                                Brainware University
                            </h3>

                            <p>
                                Developing a strong foundation in
                                programming, software development and
                                emerging technologies.
                            </p>

                        </div>

                    </div>

                </div>

                <div className="resume-box">

                    <div>

                        <p className="section-label">
                            WANT TO KNOW MORE?
                        </p>

                        <h3>
                            Download my resume.
                        </h3>

                    </div>

                    <a
                        href="./images/Soumyadeep_Mridha_Resume.pdf"
                        download
                        className="primary-button"
                    >
                        Download CV
                    </a>

                </div>

            </div>

        </section>
    )
}

export default Experience