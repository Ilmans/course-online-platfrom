import React from "react";

function Aside({
    setSidebarHovered,
    setSidebarToggled,
    sidebarHovered,
    sidebarToggled,
}) {
    return (
        <aside
            onMouseEnter={() => setSidebarHovered(true)}
            onMouseLeave={() => setSidebarHovered(false)}
            className="sidebar-wrapper"
            data-simplebar="true"
        >
            <div className="sidebar-header">
                <div>
                    <img
                        src="/images/logo/MC.png"
                        className="logo-icon"
                        alt="logo icon"
                    />
                </div>
                <div>
                    <h4 className="logo-text">MP Course</h4>
                </div>
                <div
                    onClick={() => setSidebarToggled(!sidebarToggled)}
                    className="toggle-icon ms-auto"
                >
                    {" "}
                    <i className="bi bi-list" />
                </div>
            </div>
            {/*navigation*/}
            <ul className="metismenu " id="menu">
                <li
                    onClick={(e) => {
                        // find ul inside this li
                        const ul = e.target.closest("li").querySelector("ul");
                        // if ul is not null
                        if (ul) {
                            // toggle d-none class
                            ul.classList.toggle("d-none");
                        }
                    }}
                    className=" "
                >
                    <a href="javascript:;" className="has-arrow">
                        <div className="parent-icon">
                            <i className="bi bi-house-fill" />
                        </div>
                        <div className="menu-title">Dashboard</div>
                    </a>
                    <ul className="d-none">
                        <li>
                            {" "}
                            <a href="index.html">
                                <i className="bi bi-circle" />
                                Default
                            </a>
                        </li>
                        <li>
                            {" "}
                            <a href="index2.html">
                                <i className="bi bi-circle" />
                                Alternate
                            </a>
                        </li>
                    </ul>
                </li>

                <li className="menu-label">UI Elements</li>
                <li>
                    <a href="widgets.html">
                        <div className="parent-icon">
                            <i className="bi bi-droplet-fill" />
                        </div>
                        <div className="menu-title">Widgets</div>
                    </a>
                </li>
            </ul>
            {/*end navigation*/}
        </aside>
    );
}

export default Aside;
