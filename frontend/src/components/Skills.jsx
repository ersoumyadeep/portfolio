const Skills = () => {

    const skills = [
        {
            title: "Python",
            description: "Core Python, OOP, decorators, exception handling and data structures."
        },
        {
            title: "Django",
            description: "CRUD applications, REST APIs, authentication and backend development."
        },
        {
            title: "PostgreSQL",
            description: "Database design, SQL queries, CRUD operations and Django integration."
        },
        {
            title: "React",
            description: "Components, props, state, hooks and responsive frontend interfaces."
        },
        {
            title: "HTML & CSS",
            description: "Responsive layouts, modern UI design and semantic web development."
        },
        {
            title: "JavaScript",
            description: "DOM manipulation, events, API requests and frontend functionality."
        },
        {
            title: "AI / ML",
            description: "Machine learning concepts and AI-powered application development."
        },
        {
            title: "Git & GitHub",
            description: "Version control, repositories, collaboration and project deployment."
        }
    ]

    return (
        <section className="section skills-section" id="skills">

            <div className="section-container">

                <div className="section-heading center">

                    <p className="section-label">
                        MY SKILLS
                    </p>

                    <h2>
                        Technologies I
                        <span> work with.</span>
                    </h2>

                </div>

                <div className="skills-grid">

                    {skills.map((skill, index) => (

                        <div
                            className="skill-card"
                            key={index}
                        >

                            <div className="skill-number">
                                0{index + 1}
                            </div>

                            <h3>
                                {skill.title}
                            </h3>

                            <p>
                                {skill.description}
                            </p>

                        </div>

                    ))}

                </div>

            </div>

        </section>
    )
}

export default Skills