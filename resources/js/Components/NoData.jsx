import { Link } from "@inertiajs/react";
import React from "react";
import { __ } from "../Libs/lang";

function NoData() {
    return (
        <div className="col-8 offset-3">
            <img src="/images/icons/empty_course.svg" alt="" />
            <h4 className="text-center">
                {__("Belum ada kursus yang selesai")}
            </h4>
            <div className="col-8 offset-4">
                <Link className="btn btn-primary">
                    {" "}
                    <i className="fa fa-search"></i> {__("Cari kursus")}{" "}
                </Link>
            </div>
        </div>
    );
}

export default NoData;
