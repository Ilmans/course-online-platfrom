import React from "react";
import { __ } from "../../Libs/Lang";

function BreadCrumb({ page, subpage, icon }) {
    return (
        <div className="page-breadcrumb d-none d-sm-flex align-items-center mb-3">
            <div className="breadcrumb-title pe-3">{__("Page")}</div>
            <div className="ps-3">
                <nav aria-label="breadcrumb">
                    <ol className="breadcrumb mb-0 p-0">
                        <li className="breadcrumb-item">
                            <i className={icon} />
                        </li>
                        <li className="breadcrumb-item " aria-current="page">
                            {__(subpage)}
                        </li>
                    </ol>
                </nav>
            </div>
        </div>
    );
}

export default BreadCrumb;
