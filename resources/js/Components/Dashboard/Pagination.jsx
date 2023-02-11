import { Link } from "@inertiajs/react";
import React from "react";

function Pagination({ meta }) {
    return (
        <nav className="float-end mt-0" aria-label="Page navigation">
            <ul className="pagination">
                {meta.map((link, index) => (
                    <li
                        key={index}
                        aria-label={link.label}
                        className={`page-item ${link.active ? "active" : ""}  ${
                            link.url === null ? "disabled" : ""
                        }`}
                    >
                        <Link
                            href={link.url}
                            className="page-link"
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    </li>
                ))}
            </ul>
        </nav>
    );
}

export default Pagination;
