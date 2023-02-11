import { Link } from "@inertiajs/react";
import React from "react";
import { __ } from "../Libs/lang";

function NoData({ message = "No Data", button = true }) {
    return (
        <div className="col-8 offset-3">
            <img src="/images/icons/empty_course.svg" alt="" />
            <h4 className="text-center">{__(message)}</h4>
            <div className="col-8 offset-4">
                {button && (
                    <Link className="btn btn-primary">
                        {" "}
                        <i className="fa fa-search"></i> {__("Cari kursus")}{" "}
                    </Link>
                )}
            </div>
        </div>
    );
}

export default NoData;
