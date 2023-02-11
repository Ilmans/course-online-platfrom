import { Link } from "@inertiajs/react";
import React from "react";
import Toaster from "../../../Components/Libs/Toaster";
import LiTab from "../../../Components/LiTab";
import RatingStar from "../../../Components/RatingStar";
import App from "../../../Layouts/App";
import LeftBar from "../../../Layouts/Student/LeftBar";
import { __ } from "../../../Libs/Lang";
import Pagination from "../../../Components/Pagination";
function ListReviews({ instructor_review, course_review }) {
    console.log(instructor_review);
    return (
        <>
            <Toaster />
            <div>
                <div className="rbt-dashboard-area mt-4 t rbt-section-overlayping-top rbt-section-gapBottom">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-12">
                                {/* Start Dashboard Top  */}

                                {/* End Dashboard Top  */}
                                <div className="row g-5">
                                    {/* leftbar */}
                                    <LeftBar />
                                    {/*  */}

                                    <div className="col-lg-9">
                                        {/* Start Enrole Course  */}
                                        <div className="rbt-dashboard-content bg-color-white rbt-shadow-box">
                                            <div className="content">
                                                <div className="section-title">
                                                    <h4 className="rbt-title-style-3">
                                                        {__(
                                                            "Daftar Review Anda"
                                                        )}
                                                    </h4>
                                                </div>
                                                <div className="advance-tab-button mb--30">
                                                    <ul
                                                        className="nav nav-tabs tab-button-style-2 justify-content-start"
                                                        id="myTab-4"
                                                        role="tablist"
                                                    >
                                                        <LiTab
                                                            title={
                                                                "Kursus Review"
                                                            }
                                                            active={true}
                                                            target={
                                                                "#profile-4"
                                                            }
                                                        />
                                                        <LiTab
                                                            title={
                                                                "Instuktur Review"
                                                            }
                                                            target={
                                                                "#contact-4"
                                                            }
                                                        />
                                                    </ul>
                                                </div>
                                                <div className="tab-content">
                                                    <div
                                                        className="tab-pane fade active show"
                                                        id="profile-4"
                                                        role="tabpanel"
                                                        aria-labelledby="profile-tab-4"
                                                    >
                                                        <div className="row g-5">
                                                            <table className="rbt-table table table-borderless">
                                                                <thead>
                                                                    <tr>
                                                                        <th>
                                                                            {__(
                                                                                "Kursus"
                                                                            )}
                                                                        </th>
                                                                        <th>
                                                                            {__(
                                                                                "Rating"
                                                                            )}
                                                                        </th>
                                                                        <th>
                                                                            {__(
                                                                                "Terakhir Diperbarui"
                                                                            )}
                                                                        </th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    {course_review.data.map(
                                                                        (
                                                                            item
                                                                        ) => (
                                                                            <tr>
                                                                                <td>
                                                                                    <Link href="#">
                                                                                        {
                                                                                            item
                                                                                                .reviewable
                                                                                                .name
                                                                                        }
                                                                                    </Link>
                                                                                </td>
                                                                                <td>
                                                                                    <RatingStar
                                                                                        rating={
                                                                                            item.rating
                                                                                        }
                                                                                    />
                                                                                </td>
                                                                                <td>
                                                                                    {
                                                                                        item.updated_at
                                                                                    }
                                                                                </td>
                                                                            </tr>
                                                                        )
                                                                    )}
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                        <Pagination
                                                            preservedState={
                                                                true
                                                            }
                                                            preserverScroll={
                                                                true
                                                            }
                                                            meta={course_review}
                                                        />
                                                    </div>
                                                    <div
                                                        className="tab-pane fade"
                                                        id="contact-4"
                                                        role="tabpanel"
                                                        aria-labelledby="contact-tab-4"
                                                    >
                                                        <div className="row g-5">
                                                            <table className="rbt-table table table-borderless">
                                                                <thead>
                                                                    <tr>
                                                                        <th>
                                                                            {__(
                                                                                "Instuktur"
                                                                            )}
                                                                        </th>
                                                                        <th>
                                                                            {__(
                                                                                "Rating"
                                                                            )}
                                                                        </th>
                                                                        <th>
                                                                            {__(
                                                                                "Terakhir Diperbarui"
                                                                            )}
                                                                        </th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    {instructor_review.data.map(
                                                                        (
                                                                            item
                                                                        ) => (
                                                                            <tr>
                                                                                <td>
                                                                                    <Link href="#">
                                                                                        {
                                                                                            item
                                                                                                .reviewable
                                                                                                .first_name
                                                                                        }{" "}
                                                                                        {
                                                                                            item
                                                                                                .reviewable
                                                                                                .last_name
                                                                                        }
                                                                                    </Link>
                                                                                </td>
                                                                                <td>
                                                                                    <RatingStar
                                                                                        rating={
                                                                                            item.rating
                                                                                        }
                                                                                    />
                                                                                </td>
                                                                                <td>
                                                                                    {
                                                                                        item.updated_at
                                                                                    }
                                                                                </td>
                                                                            </tr>
                                                                        )
                                                                    )}
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                        <Pagination
                                                            preservedState={
                                                                true
                                                            }
                                                            preserverScroll={
                                                                true
                                                            }
                                                            meta={
                                                                instructor_review
                                                            }
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        {/* End Enrole Course  */}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* End Card Style */}
            </div>
        </>
    );
}

ListReviews.layout = (page) => <App children={page} />;
export default ListReviews;
