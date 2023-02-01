
import React, { useState } from "react";
import "../../scss/instructor.scss";
function Instructor({ children }) {
    const [toggled, setToggled] = useState(false);
    return (
        <>
            <div id="wrapper" className={toggled ? "toggled" : ""}>
                <aside id="sidebar-wrapper">
                    <div className="sidebar-brand">
                        <h2>Logo</h2>
                    </div>
                    <ul className="sidebar-nav">
                        <li className="active">
                            <a href="#">
                                <i className="fa fa-home" />
                                Home
                            </a>
                        </li>
                    </ul>
                </aside>
                <div id="navbar-wrapper">
                    <nav className="navbar navbar-inverse">
                        <div className="container-fluid">
                            <div className="navbar-header">
                                <button
                                    href="#"
                                    onClick={() => setToggled(!toggled)}
                                    className="navbar-brand"
                                    id="sidebar-toggle"
                                >
                                    <i className="fa fa-bars" />
                                </button>
                            </div>
                        </div>
                    </nav>
                </div>
                <section id="content-wrapper">{children}</section>
            </div>
        </>
    );
}

export default Instructor;
