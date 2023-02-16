import { usePage } from "@inertiajs/react";
import "../css/admin.css";
import "../css/admin-light-theme.css";
import "../css/admin-header-colors.css";
import "../css/admin-dark-theme.css";
import "../css/bootstrap-extended.css";
import React from "react";
import Aside from "./Dashboard/Aside";
import Header from "./Dashboard/Header";

function Admin({ children }) {
    const [sidebarHovered, setSidebarHovered] = React.useState(false);
    const [sidebarToggled, setSidebarToggled] = React.useState(false);
    return (
        <div
            className={`wrapper ${sidebarToggled ? "toggled" : ""} ${
                sidebarHovered ? "sidebar-hovered" : ""
            }`}
        >
            <Header
                sidebarToggled={sidebarToggled}
                setSidebarToggled={setSidebarToggled}
            />

            <Aside
                setSidebarHovered={setSidebarHovered}
                setSidebarToggled={setSidebarToggled}
                sidebarHovered={sidebarHovered}
                sidebarToggled={sidebarToggled}
            />

            <main className="page-content">{children}</main>
        </div>
    );
}

export default Admin;
