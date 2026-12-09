import React, { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { NavLink, useNavigate } from "react-router-dom";
import { shoot } from "./photo";

function Header() {

    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <div className="navbar">

            <div className="logo">
                <h2><img src={shoot.MYS} alt="logo" className="logoes"/></h2>
                <h3>Mithun Sharma</h3>
            </div>

            {/* Hamburger Icon */}
            <div
                className="menu-icon"
                onClick={() => setMenuOpen(!menuOpen)}
            >
                {menuOpen ? <FiX /> : <FiMenu />}
            </div>

            <div className={`main_head ${menuOpen ? "active" : ""}`}>
                <ul>
                    <li>
                        <NavLink className="nav-link" to="/" onClick={closeMenu}>
                            HOME
                        </NavLink>
                    </li>

                    <li>
                        <NavLink className="nav-link" to="about" onClick={closeMenu}>
                            ABOUT
                        </NavLink>
                    </li>

                    <li>
                        <NavLink className="nav-link" to="projet" onClick={closeMenu}>
                            PROJECT
                        </NavLink>
                    </li>

                    <li>
                        <a
                            href="/contact"
                            className="nav-link"
                            onClick={(e) => {
                                e.preventDefault();
                                navigate("/contact");
                                closeMenu();
                            }}
                        >
                            CONTACT
                        </a>
                    </li>
                </ul>
            </div>

        </div>
    );
}

export default Header;
