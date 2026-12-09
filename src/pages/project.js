import React from "react";


function Projet(){
    return(
        <div>
            <section className="project">
                <h1>My <span>Projects</span></h1>

                <p className="project-subtitle">
                    Some of my recent frontend development projects
                </p>

                <div className="project-container">

                    <div className="project-card">
                        <h2>E-Commerce Website</h2>
                        <p>Responsive online shopping website using React.</p>
                        <button>View Project</button>
                    </div>

                    <div className="project-card">
                        <h2>Employee Dashboard</h2>
                        <p>Employee management dashboard with a clean UI.</p>
                        <button>View Project</button>
                    </div>

                    <div className="project-card">
                        <h2>Expense Tracker</h2>
                        <p>Application to manage income and daily expenses.</p>
                        <button>View Project</button>
                    </div>

                    <div className="project-card">
                        <h2>Food Ordering Website</h2>
                        <p>Modern food ordering website interface.</p>
                        <button>View Project</button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Projet;