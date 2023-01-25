import React, { useEffect, useState } from "react";
import App from "@/Layouts/App";
import { __ } from "../../../Libs/lang";
import { Link, router } from "@inertiajs/react";
import SkeletonCourse from "@/Components/SkeletonCourse";
import useLoading from "@/Hooks/useLoading";
import SingleEnrolledCourse from "../../../Components/SingleEnrolledCourse";
import NoData from "../../../Components/NoData";
import LeftBar from "../../../Layouts/Student/LeftBar";

function Courses() {
    const [activeCourses, setActiveCourses] = useState([]);
    const [completedCourses, setCompletedCourses] = useState([]);
    const loading = useLoading(activeCourses);

    useEffect(() => {
        router.reload({
            only: ["activeCourses", "completedCourses"],
            onSuccess: (results) => {
                setActiveCourses(results.props.activeCourses);
                setCompletedCourses(results.props.completedCourses);
            },
        });
    }, []);

    return (
        <>
            <div>
                {/* Start Card Style */}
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
                                                            "Kursus yang diikuti"
                                                        )}
                                                    </h4>
                                                </div>
                                                <div className="advance-tab-button mb--30">
                                                    <ul
                                                        className="nav nav-tabs tab-button-style-2 justify-content-start"
                                                        id="myTab-4"
                                                        role="tablist"
                                                    >
                                                        <li role="presentation">
                                                            <a
                                                                href="#"
                                                                className="tab-button active"
                                                                id="profile-tab-4"
                                                                data-bs-toggle="tab"
                                                                data-bs-target="#profile-4"
                                                                role="tab"
                                                                aria-controls="profile-4"
                                                                aria-selected="true"
                                                            >
                                                                <span className="title">
                                                                    Active
                                                                    Courses
                                                                </span>
                                                            </a>
                                                        </li>
                                                        <li role="presentation">
                                                            <a
                                                                href="#"
                                                                className="tab-button"
                                                                id="contact-tab-4"
                                                                data-bs-toggle="tab"
                                                                data-bs-target="#contact-4"
                                                                role="tab"
                                                                aria-controls="contact-4"
                                                                aria-selected="false"
                                                            >
                                                                <span className="title">
                                                                    Completed
                                                                    Courses
                                                                </span>
                                                            </a>
                                                        </li>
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
                                                            {loading ? (
                                                                <SkeletonCourse
                                                                    count={3}
                                                                />
                                                            ) : (
                                                                <>
                                                                    {activeCourses
                                                                        .data
                                                                        .length ===
                                                                        0 && (
                                                                        <NoData />
                                                                    )}
                                                                    {activeCourses.data.map(
                                                                        (
                                                                            course,
                                                                            i
                                                                        ) => (
                                                                            <SingleEnrolledCourse
                                                                                course={
                                                                                    course
                                                                                }
                                                                                key={
                                                                                    i
                                                                                }
                                                                            />
                                                                        )
                                                                    )}
                                                                </>
                                                            )}
                                                            {/* Start Single Course  */}
                                                        </div>
                                                    </div>
                                                    <div
                                                        className="tab-pane fade"
                                                        id="contact-4"
                                                        role="tabpanel"
                                                        aria-labelledby="contact-tab-4"
                                                    >
                                                        <div className="row g-5">
                                                            {loading ? (
                                                                <SkeletonCourse
                                                                    count={3}
                                                                />
                                                            ) : (
                                                                <>
                                                                    {completedCourses
                                                                        .data
                                                                        .length ==
                                                                        0 && (
                                                                        <NoData />
                                                                    )}
                                                                    {completedCourses.data.map(
                                                                        (
                                                                            course,
                                                                            i
                                                                        ) => (
                                                                            <SingleEnrolledCourse
                                                                                course={
                                                                                    course
                                                                                }
                                                                                key={
                                                                                    i
                                                                                }
                                                                            />
                                                                        )
                                                                    )}
                                                                </>
                                                            )}
                                                        </div>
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
Courses.layout = (page) => <App children={page} />;
export default Courses;
