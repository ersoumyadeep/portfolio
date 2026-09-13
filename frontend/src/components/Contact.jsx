import { useState } from "react"
import API from "../api"


const Contact = () => {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    })


    const [success, setSuccess] = useState(false)


    const handleChange = (event) => {

        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        })

    }


    const handleSubmit = async (event) => {

        event.preventDefault()

        try {

            await API.post(
                "contact/",
                formData
            )

            setSuccess(true)

            setFormData({
                name: "",
                email: "",
                message: ""
            })

        } catch (error) {

            console.log(error)

        }

    }


    return (

        <section
            className="section contact-section"
            id="contact"
        >

            <div className="section-container">

                <div className="contact-wrapper">

                    <div className="contact-info">

                        <p className="section-label">
                            CONTACT
                        </p>

                        <h2>
                            Let's work
                            <span> together.</span>
                        </h2>

                        <p>
                            Have a project idea, job opportunity
                            or simply want to connect?
                        </p>

                    </div>


                    <form
                        className="contact-form"
                        onSubmit={handleSubmit}
                    >

                        <div className="form-group">

                            <label>
                                Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Your name"
                                required
                            />

                        </div>


                        <div className="form-group">

                            <label>
                                Email
                            </label>

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="your@email.com"
                                required
                            />

                        </div>


                        <div className="form-group">

                            <label>
                                Message
                            </label>

                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                rows="6"
                                placeholder="Your message..."
                                required
                            />

                        </div>


                        <button
                            type="submit"
                            className="primary-button form-button"
                        >
                            Send Message →
                        </button>


                        {success && (

                            <p className="success-message">
                                Message sent successfully!
                            </p>

                        )}

                    </form>

                </div>

            </div>

        </section>

    )

}


export default Contact