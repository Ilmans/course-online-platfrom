import React, { useEffect, useState } from "react";
import App from "@/Layouts/App";
import { __ } from "../../../Libs/Lang";
import { Link, router } from "@inertiajs/react";
import SkeletonCourse from "@/Components/SkeletonCourse";
import SingleEnrolledCourse from "../../../Components/SingleEnrolledCourse";
import NoData from "../../../Components/NoData";
import LeftBar from "../../../Layouts/Student/LeftBar";
import FormReview from "./FormReview";
import LiTab from "../../../Components/LiTab";
import Toaster from "../../../Components/Libs/Toaster";

function Courses({activeCourses,completedCourses}) {
    // const [activeCourses, setActiveCourses] = useState([]);
    // const [completedCourses, setCompletedCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    // get data
    // const getData = () => {
    //     setLoading(true);
    //     router.reload({
    //         only: ["activeCourses", "completedCourses"],
    //         onSuccess: (results) => {
    //             setActiveCourses(results.props.activeCourses);
    //             setCompletedCourses(results.props.completedCourses);
    //             console.log(results.props);
    //             setLoading(false);
    //         },
    //     });
    // };
    // get data on first render
    useEffect(() => {
       setTimeout(() => {
        setLoading(false)
       },500)
    }, []);

    // popup review
    const [showPopup, setShowPopup] = useState(false);
    const [review, setReview] = useState({
        rating: 0,
        review: "",
        name: null,
        reviewable_id: null,
    });

    const onReviewClick = (course) => {
        setReview({
            rating: course.reviews.length > 0 ? course.reviews[0].rating : 0,
            review: course.reviews.length > 0 ? course.reviews[0].review : "",
            name: course.name,
            reviewable_id: course.id,
        });
        setShowPopup(true);
    };

    return (
        <>
            <Toaster />
            <div>
                {/* popup review */}
                <FormReview
                    review={review}
                    showPopup={showPopup}
                    setShowPopup={setShowPopup}
                  
                    setReview={setReview}
                />
                {/* end popup review */}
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
                                                        <LiTab
                                                            title={
                                                                "Kursus Aktif"
                                                            }
                                                            active={true}
                                                            target={
                                                                "#profile-4"
                                                            }
                                                        />
                                                        <LiTab
                                                            title={
                                                                "Kursus Selesai"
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
                                                                        <NoData message="Tidak ada kursus aktif" />
                                                                    )}
                                                                    {activeCourses.data.map(
                                                                        (
                                                                            course,
                                                                            i
                                                                        ) => (
                                                                            <SingleEnrolledCourse
                                                                                onReviewClick={
                                                                                    onReviewClick
                                                                                }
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
                                                                                onReviewClick={
                                                                                    onReviewClick
                                                                                }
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
