import React from "react";
import { know } from "../component/photo";

function About(){
    return(
        <section className="about">
            <div className="about-img">
                <img src={know.BARE} alt="My Profile" />
            </div>
            <div className="about-test">
                <h1>About <span>Me</span></h1>
                <h3>Frontend Developer</h3>

                <p>
                    I am a passionate frontend developer.
                    I enjoy creating modern and responsive
                    websites using React and JavaScript, Framwork.
                </p>

                <p>
                    I work with HTML, CSS, JavaScript, and React
                    to turn ideas into interactive web experiences.
                    I am continuously learning and improving my
                    skills to become a better developer.
                </p>
            </div>
        </section>
    );
};

export default About;