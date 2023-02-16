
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

function Home({
    courses,
    most_searched_courses,
    recomendedCourses,
    newestCourses,
}) {
    const mostSearchRef = React.useRef();

    const reload = (only) => {
        router.reload({
            only: only,
            preserveScroll: true,
            preserveState: true,
        });
    };
    useEffect(() => {
        setTimeout(() => {
            reload(["courses", "newestCourses"]);
        }, 0);
    }, []);

    useEffect(() => {
        if (courses !== undefined && most_searched_courses === undefined) {
            setTimeout(() => {
                reload(["most_searched_courses"]);
            }, 1000);
        }
        if (
            most_searched_courses !== undefined &&
            recomendedCourses === undefined
        ) {
            setTimeout(() => {
                reload(["recomendedCourses"]);
            }, 1000);
        }
    }, [courses, most_searched_courses]);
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
                                                "Kursus Populer Berdasarkan Rating dan Peminat "
                                            )}
                                            <span className="color-primary"></span>
                                        </h4>
                                    </>
                                )}
                            </div>
                        </div>
                        {/* <div className="col-lg-6 col-md-6 col-12">
                            <div className="load-more-btn text-start text-md-end">
                                <a
                                    className="rbt-btn rbt-switch-btn bg-primary-opacity"
                                    href="course.html"
                                >
                                    <span data-text="View All Course">
                                        Lihat Semua Kursus
                                    </span>
                                </a>
                            </div>
                        </div> */}
                    </div>

                    <div
                        className="row"
                        style={{
                            marginTop: "-100px",
                        }}
                    >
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
                                                            only={[
                                                                "courses",
                                                                "flash",
                                                            ]}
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

                    {/*  */}
                    {most_searched_courses !== null && (
                        <>
                            <div
                                //
                                className="row mb--55 g-5 align-items-end "
                                style={{
                                    marginTop: "100px",
                                }}
                            >
                                <div className="col-lg-6 col-md-6 col-12">
                                    <div className="section-title text-start">
                                        <h4 className="title text-xl">
                                            {most_searched_courses ===
                                            undefined ? (
                                                <Skeleton count={2} />
                                            ) : (
                                                <>
                                                    {__(
                                                        "Karna anda mencari : "
                                                    )}
                                                    <span className="color-primary">
                                                        {most_searched_courses.usersearch_for_display.substring(
                                                            0,
                                                            20
                                                        )}
                                                    </span>
                                                </>
                                            )}
                                            <span className="color-primary"></span>
                                        </h4>
                                    </div>
                                </div>
                            </div>

                            <div
                                className="row"
                                style={{
                                    marginTop: "-100px",
                                }}
                            >
                                {most_searched_courses == undefined ? (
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
                                                        {most_searched_courses.courses.data.map(
                                                            (course, index) => (
                                                                <SingleCourse
                                                                    only={[
                                                                        "datac",
                                                                        "flash",
                                                                    ]}
                                                                    key={index}
                                                                    className={
                                                                        "m-4"
                                                                    }
                                                                    course={
                                                                        course
                                                                    }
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
                        </>
                    )}
                    {/* recomended courses */}
                    {recomendedCourses !== null && (
                        <>
                            <div
                                //
                                className="row mb--55 g-5 align-items-end "
                                style={{
                                    marginTop: "100px",
                                }}
                            >
                                <div className="col-lg-6 col-md-6 col-12">
                                    <div className="section-title text-start">
                                        <h4 className="title text-xl">
                                            {recomendedCourses === undefined ? (
                                                <Skeleton count={2} />
                                            ) : (
                                                <>
                                                    {__(
                                                        "Rekomendasi kursus untuk anda : "
                                                    )}
                                                </>
                                            )}
                                            <span className="color-primary"></span>
                                        </h4>
                                    </div>
                                </div>
                            </div>

                            <div
                                className="row"
                                style={{
                                    marginTop: "-100px",
                                }}
                            >
                                {recomendedCourses == undefined ? (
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
                                                        {recomendedCourses.data.map(
                                                            (course, index) => (
                                                                <SingleCourse
                                                                    key={index}
                                                                    only={[
                                                                        "datac",
                                                                        "flash",
                                                                    ]}
                                                                    className={
                                                                        "m-4"
                                                                    }
                                                                    course={
                                                                        course
                                                                    }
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
                        </>
                    )}

                    <div
                        //
                        className="row mb--55 g-5 align-items-end "
                        style={{
                            marginTop: "100px",
                        }}
                    >
                        <div className="row mb--55 g-5 align-items-end">
                            <div className="col-lg-6 col-md-6 col-12">
                                <div className="section-title text-start">
                                    {newestCourses == undefined ? (
                                        <>
                                            <Skeleton height={35} width={150} />
                                            <h4 className="title text-xl">
                                                <Skeleton count={2} />
                                            </h4>
                                        </>
                                    ) : (
                                        <>
                                            <h4 className="title text-xl">
                                                {__(
                                                    "Kursus terbaru yang mungkin anda sukai : "
                                                )}
                                                <span className="color-primary"></span>
                                            </h4>
                                        </>
                                    )}
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-6 col-12">
                                <div className="load-more-btn text-start text-md-end">
                                    <a
                                        className="rbt-btn rbt-switch-btn bg-primary-opacity"
                                        href={route("courses.search")}
                                    >
                                        <span data-text="View All Course">
                                            Lihat Semua Kursus
                                        </span>
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-6 col-12">
                            <div className="section-title text-start">
                                <h4 className="title text-xl">
                                    {newestCourses === undefined ? (
                                        <Skeleton count={2} />
                                    ) : (
                                        <>{__("Kursus terbaru : ")}</>
                                    )}
                                    <span className="color-primary"></span>
                                </h4>
                            </div>
                        </div>
                    </div>

                    <div
                        className="row"
                        style={{
                            marginTop: "-100px",
                        }}
                    >
                        {newestCourses === undefined ? (
                            <CourseLoad count={4} />
                        ) : (
                            <div className="row ">
                                {newestCourses.data.map((course, index) => (
                                    <SingleCourse
                                        responsive={`col-lg-3 col-md-6 col-12 mt-4`}
                                        key={index}
                                        only={["datac", "flash"]}
                                        className={"m-4"}
                                        course={course}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
                {/*  */}
            </div>

            {/* Start Single Course  */}
        </>
    );
}
Home.layout = page => <App children={page} />
export default Home