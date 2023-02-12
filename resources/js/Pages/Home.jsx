
import React, { useEffect, useState } from "react";
import Skeleton from "react-loading-skeleton";
import SingleCourse from "../Components/SingleCourse";
import useLoading from "../Hooks/UseLoading";
import App from "../Layouts/App";
import { __ } from "../Libs/lang";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Toaster from "../Components/Libs/Toaster";
import HeadSeo from "../Components/HeadSeo";
import AbsoluteLoad from "../Components/AbsoluteLoad";
import { Link, router } from "@inertiajs/react";
import CourseLoad from "../Components/CourseLoad";

function Home({ courses }) {

    useEffect(() => {
        setTimeout(() => {
            router.reload({
                only: ["courses"],
            });
        }, 0);
    }, []);
    return (
        <>
            {/* Start Banner Area */}
            <HeadSeo title={__("Kursus Online")} />

            <Toaster />

            {/* End Banner Area */}

            <div className="rbt-course-area bg-color-white rbt-section-gap">
                <div className="container">
                    <div className="row mb--55 g-5 align-items-end">
                        <div className="col-lg-6 col-md-6 col-12">
                            <div className="section-title text-start">
                                {courses == undefined ? (
                                    <>
                                        <Skeleton height={35} width={150} />
                                        <h4 className="title text-xl">
                                            <Skeleton count={2} />
                                        </h4>
                                    </>
                                ) : (
                                    <>
                                        <span className="subtitle bg-pink-opacity">
                                            {__("Kursus Terlaris")}
                                        </span>
                                        <h4 className="title text-xl">
                                            {__(
                                                "Tingkatkan kemampuan anda dengan mengikuti kursus yang banyak di pelajari oleh orang lain "
                                            )}
                                            <span className="color-primary"></span>
                                        </h4>
                                    </>
                                )}
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-6 col-12">
                            {/* <div className="load-more-btn text-start text-md-end">
                                <a
                                    className="rbt-btn rbt-switch-btn bg-primary-opacity"
                                    href="course.html"
                                >
                                    <span data-text="View All Course">
                                        Lihat Semua Kursus
                                    </span>
                                </a>
                            </div> */}
                        </div>
                    </div>
                    {/* Start Card Area */}

                    <div className="row">
                        {courses == undefined ? (
                            <CourseLoad count={4} />
                        ) : (
                            <div className="col-lg-12">
                                <div
                                    className="tab-content mt--60"
                                    id="rbt-myTabContent"
                                >
                                    <div
                                        className="tab-pane fade show active"
                                        id="all"
                                        role="tabpanel"
                                        aria-labelledby="all"
                                    >
                                        <>
                                            <Slider
                                                dots={true}
                                                className="rbt-course-slider rbt-course-slider-1"
                                                infinite={false}
                                                accessibility={true}
                                                centerPadding={0}
                                                cssEase="linear"
                                                arrows={true}
                                                slidesToShow={4}
                                                responsive={[
                                                    {
                                                        breakpoint: 1024,
                                                        settings: {
                                                            slidesToShow: 4,
                                                            slidesToScroll: 3,
                                                            infinite: true,
                                                            dots: true,
                                                        },
                                                    },
                                                    {
                                                        breakpoint: 700,
                                                        settings: {
                                                            slidesToShow: 1,
                                                            slidesToScroll: 1,
                                                        },
                                                    },
                                                    {
                                                        breakpoint: 480,
                                                        settings: {
                                                            slidesToShow: 2,
                                                            slidesToScroll: 1,
                                                        },
                                                    },
                                                ]}
                                            >
                                                {courses.data.map(
                                                    (course, index) => (
                                                        <SingleCourse
                                                            className={"m-4"}
                                                            course={course}
                                                            key={index}
                                                        />
                                                    )
                                                )}
                                            </Slider>
                                        </>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Start Single Course  */}
                    <div className="row mb--55 g-5 mt-4 align-items-end">
                        <div className="col-lg-6 col-md-6 col-12">
                            <div className="section-title text-start">
                                {courses == undefined ? (
                                    <>
                                        <h4 className="title text-xl">
                                            <Skeleton count={2} />
                                        </h4>
                                    </>
                                ) : (
                                    <>
                                        <h4 className="title text-xl">
                                            {__(
                                                "Tingkatkan kemampuan anda dengan mengikuti kursus yang banyak di pelajari oleh orang lain "
                                            )}
                                            <span className="color-primary"></span>
                                        </h4>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Start Single Course  */}
        </>
    );
}
Home.layout = page => <App children={page} />
export default Home