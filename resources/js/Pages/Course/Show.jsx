import { Head, Link, router } from "@inertiajs/react";
import React, { useEffect, useState } from "react";
import ContentList from "@/Components/Course/ContentList";
import CourseRating from "../../Components/Course/CourseRating";
import CourseSidebar from "../../Components/Course/CourseSidebar";
import FeaturedReviews from "../../Components/Course/FeaturedReviews";
import InstructorArea from "../../Components/Course/InstructorArea";
import Overview from "../../Components/Course/Overview";
import SingleCourse from "../../Components/SingleCourse";
import VideoPreview from "../../Components/VideoPreview";
import App from "../../Layouts/App";
import { __ } from "../../Libs/Lang";
import Breadcrumb from "./Breadcrumb";
import CourseLoad from "../../Components/CourseLoad";
function Show({
    course,
    content,
    instructor,
    moreCourse,
    reviews,
    can,
    url_preview,
    label,
    similiarCourses,
}) {
    const { data } = course;

    // const [similiarCourses, setSimiliarCourses] = useState([]);
const [loadedSimiliar,setLoadedSimiliar] = useState(false);
    useEffect(() => {
        // detect scroll if to #similiarCourses
        const similiarCourses = document.getElementById("similiarcourses");
        const similiarCoursesTop = similiarCourses.offsetTop;
        const similiarCoursesHeight = similiarCourses.offsetHeight;
        const similiarCoursesBottom =
            similiarCoursesTop + similiarCoursesHeight;
        const similiarCoursesOffset = similiarCoursesBottom - 100;

        const handleScroll = () => {
            const scrollY = window.scrollY;
            if (scrollY >= similiarCoursesOffset) {

            if(loadedSimiliar === false){

                router.reload({
                    only: ["similiarCourses"],
                    onSuccess: (data) => {
                        setLoadedSimiliar(true)
                    }
                });
            }
            } else {
                // similiarCourses.classList.remove("sticky");
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [loadedSimiliar]);

    return (
        <>
            <Head title={data.name} />

            <Breadcrumb
                data={data}
                instructor={instructor.data}
                label={label}
            />
            <div className="rbt-course-details-area ptb--60">
                <div className="container">
                    <div className="row g-5">
                        <div className="col-lg-8">
                            <div className="course-details-content">
                                {/* <div className="rbt-course-feature-box rbt-shadow-box thuumbnail">
                                  <img
                                      className="w-100"
                                      src={data.thumbnail}
                                      alt="Card image"
                                  />
                              </div> */}
                                <div className="preview-video-mobile">
                                    <VideoPreview
                                        url_preview={url_preview}
                                        data={data}
                                    />
                                </div>
                                <div className="rbt-inner-onepage-navigation sticky-top mt--30">
                                    <nav className="mainmenu-nav onepagenav">
                                        <ul className="mainmenu">
                                            <li className="current">
                                                <a href="#overview">Overview</a>
                                            </li>
                                            <li>
                                                <Link href="#coursecontent">
                                                    {__("Konten Kursus")}
                                                </Link>
                                            </li>
                                            <li>
                                                <a href="#details">Details</a>
                                            </li>
                                            <li>
                                                <a href="#intructor">
                                                    Intructor
                                                </a>
                                            </li>
                                            <li>
                                                <a href="#review">Review</a>
                                            </li>
                                        </ul>
                                    </nav>
                                </div>
                                <Overview data={data} />
                                <div
                                    className="course-content rbt-shadow-box coursecontent-wrapper mt--30"
                                    id="coursecontent"
                                >
                                    <ContentList
                                        content={content}
                                        data={data}
                                    />
                                </div>

                                <div
                                    className="rbt-course-feature-box rbt-shadow-box details-wrapper mt--30"
                                    id="details"
                                >
                                    <div className="row g-5">
                                        {/* Start Feture Box  */}
                                        <div className="col-lg-6">
                                            <div className="section-title">
                                                <h4 className="rbt-title-style-3 mb--20">
                                                    Requirements
                                                </h4>
                                            </div>
                                            <ul className="rbt-list-style-1">
                                                {JSON.parse(
                                                    data.requirements
                                                ).map((item, i) => (
                                                    <li key={i}>
                                                        <i className="feather-check" />
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        {/* End Feture Box  */}
                                        {/* Start Feture Box  */}
                                        <div className="col-lg-6">
                                            <div className="section-title">
                                                <h4 className="rbt-title-style-3 mb--20">
                                                    {__("Yang Akan Dipelajari")}
                                                </h4>
                                            </div>
                                            <ul className="rbt-list-style-1">
                                                {JSON.parse(
                                                    data.will_learn
                                                ).map((item, index) => (
                                                    <li key={index}>
                                                        <i className="feather-check" />
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        {/* End Feture Box  */}
                                    </div>
                                </div>

                                <InstructorArea instructor={instructor.data} />

                                <CourseRating
                                    percentage={reviews.percentage}
                                    rating={data.rating}
                                />

                                <FeaturedReviews
                                    reviews={reviews.featured}
                                    course={course.data}
                                />
                            </div>
                            <div className="related-course mt--60">
                                <div className="row g-5 align-items-end mb--40">
                                    <div className="col-lg-8 col-md-8 col-12">
                                        <div className="section-title">
                                            <span className="subtitle bg-pink-opacity">
                                                Top Course
                                            </span>
                                            <h4 className="title">
                                                More Course By{" "}
                                                <strong className="color-primary">
                                                    {instructor.data.name}
                                                </strong>
                                            </h4>
                                        </div>
                                    </div>
                                    <div className="col-lg-4 col-md-4 col-12">
                                        <div className="read-more-btn text-start text-md-end">
                                            <a
                                                className="rbt-btn rbt-switch-btn btn-border btn-sm"
                                                href="#"
                                            >
                                                <span data-text="View All Course">
                                                    View All Course
                                                </span>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                                <div className="row  g-5">
                                    {moreCourse.data.map((item, index) => (
                                        <SingleCourse
                                            responsive="col-lg-6 col-md-6 col-sm-6 col-12"
                                            key={index}
                                            course={item}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4">
                            <CourseSidebar
                                url_preview={url_preview}
                                can={can}
                                course={data}
                            />
                        </div>

                        {/* similiar courses */}
                        <div id="similiarcourses">
                            <div className="rbt-separator-mid">
                                <div className="container">
                                    <hr className="rbt-separator m-0" />
                                </div>
                            </div>
                            <div className="rbt-related-course-area bg-color-white pt--60 rbt-section-gapBottom">
                                <div className="container">
                                    <div className="section-title mb--30">
                                        <span className="subtitle bg-primary-opacity">
                                            {__("Kursus serupa lainnya")}
                                        </span>
                                        <h4 className="title">
                                            Kursus serupa dengan{" "}
                                            <strong className="color-primary">
                                                {" "}
                                                {data.name}
                                            </strong>
                                        </h4>
                                    </div>
                                    <div className="row g-5">
                                        {similiarCourses == undefined && (
                                            <CourseLoad count={4} />
                                        )}
                                        {similiarCourses !== undefined &&
                                            similiarCourses.data.map(
                                                (item, index) => (
                                                    <SingleCourse
                                                        responsive="col-lg-3 col-md-6 col-sm-6 col-12"
                                                        key={index}
                                                        course={item}
                                                    />
                                                )
                                            )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

Show.layout = (page) => <App children={page} />;
export default Show;
