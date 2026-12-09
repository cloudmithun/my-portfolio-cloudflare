import React from "react";
import { FiDownload } from "react-icons/fi"; // Clean download icon ke liye
import { FiSend } from "react-icons/fi"; 
import { FaGithub, FaLinkedinIn, FaYoutube, FaXTwitter } from "react-icons/fa6";
import { black } from "../component/photo";
import About from "./about";
import Skil from "./skill";
import Projet from "./project";
import Contact from "./contect";

function Landing(){
    return(
        <div className="main-page">
            <div className="two-part">
                <div className="bio-data">
                    <h1>Hello, I'm</h1>
                    <h2>Mithun <span>Sharma</span></h2>
                    <h3>Forntend <span>Developer</span></h3>
                    <p>I build responsive and user-friendly website using modren frontend technologies work.</p>
                    <div className="about-know">
                        {/* <button type="button" className="btn-primary">  <FiDownload/>  Download CV</button> */}
                        <a
                            href="/Mithun_Vishwakarma_Resume.pdf"
                            download="Mithun_Vishwakarma_Resume.pdf"
                            className="btn-primary"
                        > <FiDownload/>
                            Download CV
                        </a>
                        <button type="button" className="btn-primary"
                            onClick={() => {
                                document.getElementById("contact").scrollIntoView({
                                    behavior: "smooth"
                                });
                            }}
                        >  <FiSend/>  Contact Me</button>
                    </div>
                    <div className="social_icon">
                        <ul>
                            <li> <a href="https://github.com" target="_blank" rel="noreferrer"><FaGithub style={{color: "white"}}/></a></li>
                            <li> <a href="https://linkedin.com" target="_blank" rel="noreferrer"><FaLinkedinIn style={{color: "white"}}/></a></li>
                            <li><a href="https://youtube.com" target="_blank" rel="noreferrer"><FaYoutube style={{color: "white"}}/></a></li>
                            <li> <a href="https://x.com" target="_blank" rel="noreferrer"><FaXTwitter style={{color: "white"}}/></a></li>
                        </ul>
                    </div>
                </div>
                <div className="image-bio">
                    <div className="my-img">
                        <img src={black.PHOTOS} alt="my-photo" className="sharma"/>
                    </div>
                </div>
            </div>
        <About/>
        <Skil/>
        <Projet/>
        <Contact/>
        </div>
    );
};

export default Landing;
