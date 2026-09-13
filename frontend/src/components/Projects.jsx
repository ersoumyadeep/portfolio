import { useEffect, useState } from "react";
import API from "../api";

const Projects = () => {

    const projects = [
        {
            number: "01",
            title: "Student Management System",
            description:
                "A web-based application for managing student records with CRUD functionality, database integration and a clean user interface.",
            technologies:
                "Python • Django • PostgreSQL • HTML • CSS"
        },
        {
            number: "02",
            title: "AI Chatbot",
            description:
                "An AI-powered chatbot interface built with Django, designed to handle user messages and provide intelligent responses.",
            technologies:
                "Python • Django • JavaScript • AI"
        },
        {
            number: "03",
            title: "Fake News Detection",
            description:
                "A machine learning project focused on identifying potentially misleading or fake news using text-based machine learning techniques.",
            technologies:
                "Python • Machine Learning • NLP"
        },
        {
            number: "04",
            title: "Mehendi Website",
            description:
                "A responsive service website designed to showcase mehendi designs, services and contact information.",
            technologies:
                "HTML • CSS • JavaScript • Responsive Design"
        },
        {
            number: "05",
            title: "Django CRUD Application",
            description:
                "A complete Django CRUD application featuring students, subjects, CSV import/export and database operations.",
            technologies:
                "Python • Django • PostgreSQL • JavaScript"
        },
        {
            number: "06",
            title: "Python PostgreSQL Application",
            description:
                "A backend-oriented Python application demonstrating database connectivity, SQL operations and structured data management.",
            technologies:
                "Python • PostgreSQL • SQL"
        }
    ]

    return (
        <section className="section projects-section" id="projects">

            <div className="section-container">

                <div className="section-heading">

                    <p className="section-label">
                        MY PROJECTS
                    </p>

                    <h2>
                        Things I've
                        <span> built.</span>
                    </h2>

                </div>

                <div className="projects-grid">

                    {projects.map((project) => (

                        <article
                            className="project-card"
                            key={project.number}
                        >

                            <div className="project-top">

                                <span className="project-number">
                                    {project.number}
                                </span>

                                <span className="project-arrow">
                                    ↗
                                </span>

                            </div>

                            <h3>
                                {project.title}
                            </h3>

                            <p>
                                {project.description}
                            </p>

                            <div className="project-tech">
                                {project.technologies}
                            </div>

                        </article>

                    ))}

                </div>

            </div>

        </section>
    )
}

export default Projects