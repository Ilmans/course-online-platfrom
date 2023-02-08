import React from "react";

function BreadCrumb({ page, subpage }) {
    return (
        <div className="page-breadcrumb d-none d-sm-flex align-items-center mb-3">
            <div className="breadcrumb-title pe-3">{page}</div>
            <div className="ps-3">
                <nav aria-label="breadcrumb">
                    <ol className="breadcrumb mb-0 p-0">
                        <li className="breadcrumb-item">
                            <i className="bi bi-house-fill"></i>{" "}
                        </li>
                        <li
                            className="breadcrumb-item "
                            aria-current="page"
                        >
                            {subpage}
                        </li>
                    </ol>
                </nav>
            </div>
        </div>
    );
}

export default BreadCrumb;
