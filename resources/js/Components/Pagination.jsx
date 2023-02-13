import { Link } from "@inertiajs/react";
import React from "react";

function Pagination({
    meta,
    preservedState = false,
    preserverScroll = false,
    onSuccess = false,
  
}) {
    return (
        <>
            <div className="col-lg-12 mt--60">
                <nav>
                    <ul className="rbt-pagination">
                        {meta.links.map((link, index) => (
                            <li
                                key={index}
                                disabled={link.url === null}
                                aria-label={link.label}
                                className={link.active ? "active" : ""}
                            >
                                <Link
                                    preserveScroll={preserverScroll}
                                    preserveState={preservedState}
                                    onSuccess={() => {
                                        if (onSuccess) {
                                            onSuccess();
                                        }
                                    }}
                                    href={link.url != null ? link.url : "#"}
                                >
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
