import React from "react";
import emailjs from "@emailjs/browser";
import { useRef, useState, useEffect } from "react";
import { useLocation } from 'react-router-dom';


function Contact(){
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const location = useLocation();
    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }, [location.pathname]);

    const form = useRef();
    const sendEmail = (e) => {
        e.preventDefault();

        setSubmitted(true);

        if (!form.current.checkValidity()) {
            return;
        }

        setLoading(true);
        setSuccess("");
        setError("");

        emailjs.sendForm(
            "service_hkuv2mh",
            "template_n2eqkas",
            form.current,
            {
                publicKey: "86WABuG0Fvbt4M-I5",
            }
        )
        .then(() => {
            setSuccess("Message sent successfully!");
            form.current.reset();
            setSubmitted(false);
        })
        .catch((error) => {
            console.error("EmailJS Error:", error);
            setError(`Message Failed: ${error.text || error.message}`);
        })
        .finally(() => {
            setLoading(false);
        });
    };
    return(
        <div>
            <section className="contact" id="contact">

                <h1>Contact <span>Me</span></h1>

                <p className="contact-subtitle">
                    Feel free to contact me for any work or collaboration.
                </p>

                <div className="contact-container">

                    {/* Left Side */}
                    <div className="contact-info">

                        <h2>Let's Talk</h2>

                        <p>
                            I am always open to discussing new projects,
                            creative ideas and opportunities.
                        </p>

                        <div className="contact-detail">
                            <h3>Email</h3>
                            <p>dk1630725@gmail.com</p>
                        </div>

                        <div className="contact-detail">
                            <h3>Phone</h3>
                            <p>+91 8934049568</p>
                        </div>

                        <div className="contact-detail">
                            <h3>Location</h3>
                            <p>India</p>
                        </div>
                    </div>

                    <div className="contact-form">
                        <form ref={form} onSubmit={sendEmail} className={submitted ? "submitted" : ""}>
                            <input type="text" name="from_name" placeholder="Your Name" required/>
                            <input type="email" name="from_email" placeholder="Your Email" required/>
                            <input type="text" name="subject" placeholder="Subject"/>
                            <textarea placeholder="Your Message" rows="6" name="message" required></textarea>
                            <button type="submit" disabled={loading}>{loading ? "Sending..." : "Send Message"}
                            </button>
                        </form>
                        {success && <p className="success-msg">{success}</p>}
                        {error && <p className="error-msg">{error}</p>}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
// Template ID:template_n2eqkas
// 86WABuG0Fvbt4M-I5
// Service ID:service_hkuv2mh