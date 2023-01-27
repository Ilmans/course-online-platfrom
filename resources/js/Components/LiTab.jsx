import { Link } from "@inertiajs/react";
import React from "react";
import { __ } from "../Libs/Lang";

function LiTab({ title, href = "#", active, target }) {
    return (
        <li role="presentation">
            <Link
                href={href}
                className={`tab-button ${active ? "active" : ""}`}
                id="profile-tab"
                data-bs-toggle="tab"
                data-bs-target={target}
                role="tab"
            >
                <span className="title">{__(title)}</span>
            </Link>
        </li>
    );
}

export default LiTab;
