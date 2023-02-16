import { Link } from "@inertiajs/react";
import React from "react";
import { __ } from "../../Libs/Lang";

function AsideInstructor({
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
                <div></div>
                <div
                    style={{
                        cursor: "pointer",
                    }}
                    onClick={() => {
                        window.location.href = route("home");
                    }}
                >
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
                    className={` ${
                        route().current("instructor.dashboard")
                            ? "mm-active"
                            : ""
                    }`}
                >
                    <Link href={route("instructor.dashboard")}>
                        <div className="parent-icon">
                            <i className="bi bi-speedometer" />
                        </div>
                        <div className="menu-title">{__("Dashboard")}</div>
                    </Link>
                </li>
                <li
                    className={` ${
                        route().current("instructor.courses") ? "mm-active" : ""
                    }`}
                >
                    <Link href={route("instructor.courses")}>
                        <div className="parent-icon">
                            <i className="bi bi-book" />
                        </div>
                        <div className="menu-title">{__("Kursus Saya")}</div>
                    </Link>
                </li>
                <li
                    className={` ${
                        route().current("instructor.payouts") ? "mm-active" : ""
                    }`}
                >
                    <Link href={route("instructor.payouts")}>
                        <div className="parent-icon">
                            <i className="bi bi-cash" />
                        </div>
                        <div className="menu-title">{__("Penarikan Dana")}</div>
                    </Link>
                </li>
            </ul>
            {/*end navigation*/}
        </aside>
    );
}

export default AsideInstructor;
