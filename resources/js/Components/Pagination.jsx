import { Link } from "@inertiajs/react";
import React from "react";

function Pagination({ meta, links }) {
 console.log(links);
    return (
        <>
            <div className="col-lg-12 mt--60">
                <nav>
                    <ul className="rbt-pagination">
                        {meta.links.map((link, index) => (
                            <li
                                key={index}
                                disabled={!link.url}
                                aria-label={link.label}
                                className={link.active ? "active" : ""}
                            >
                                <Link href={link.url ? link.url : "#"}>
                                    <span
                                        dangerouslySetInnerHTML={{
                                            __html: link.label,
                                        }}
                                    />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </>
    );
}

export default Pagination;
