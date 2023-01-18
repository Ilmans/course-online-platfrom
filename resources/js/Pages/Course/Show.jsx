import { Head, Link } from "@inertiajs/react";
import React from "react";
import ContentList from "../../Components/Course/ContentList";
import CourseRating from "../../Components/Course/CourseRating";
import FeaturedReviews from "../../Components/Course/FeaturedReviews";
import InstructorArea from "../../Components/Course/InstructorArea";
import Overview from "../../Components/Course/Overview";
import SingleCourse from "../../Components/SingleCourse";

import VideoPreview from "../../Components/VideoPreview";
import App from "../../Layouts/App";
import { __ } from "../../Libs/lang";
import Breadcrumb from "./Breadcrumb";
function Show({ course,content,instructor,moreCourse }) {
    const { data } = course;
console.log(moreCourse.data);
    return (
        <>
            <Head title={data.name} />
            <Breadcrumb data={data} instructor={instructor.data} />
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
                                    <VideoPreview data={data} />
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
                                <ContentList content={content} data={data} />
                                {/* Start Course Feature Box  */}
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
                                                    <li>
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
                                                    Goals
                                                </h4>
                                            </div>
                                            <ul className="rbt-list-style-1">
                                                <li>
                                                    <i className="feather-check" />
                                                    Use the Jupyter Notebook
                                                    Environment. JavaScript
                                                    developer from scratch.
                                                </li>
                                            </ul>
                                        </div>
                                        {/* End Feture Box  */}
                                    </div>
                                </div>
                                {/* End Course Feature Box  */}
                                <InstructorArea instructor={instructor.data} />
                                {/* Start Edu Review List  */}
                                <CourseRating rating={data.rating} />
                                {/* End Edu Review List  */}
                                {/* featured review */}
                                <FeaturedReviews />
                                {/* end featured review */}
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
                            <div className="course-sidebar sticky-top rbt-shadow-box course-sidebar-top rbt-gradient-border">
                                <div className="inner">
                                    <VideoPreview data={data} />
                                    <div className="content-item-content">
                                        <div className="rbt-price-wrapper d-flex flex-wrap align-items-center justify-content-between">
                                            <div className="rbt-price">
                                                <span className="current-price">
                                                    $60.99
                                                </span>
                                                <span className="off-price">
                                                    $84.99
                                                </span>
                                            </div>
                                            <div className="discount-time">
                                                <span className="rbt-badge color-danger bg-color-danger-opacity">
                                                    <i className="feather-clock" />{" "}
                                                    3 days left!
                                                </span>
                                            </div>
                                        </div>
                                        <div className="add-to-card-button mt--15">
                                            <a
                                                className="rbt-btn btn-gradient icon-hover w-100 d-block text-center"
                                                href="#"
                                            >
                                                <span className="btn-text">
                                                    Add to Cart
                                                </span>
                                                <span className="btn-icon">
                                                    <i className="feather-arrow-right" />
                                                </span>
                                            </a>
                                        </div>
                                        <div className="buy-now-btn mt--15">
                                            <a
                                                className="rbt-btn btn-border icon-hover w-100 d-block text-center"
                                                href="#"
                                            >
                                                <span className="btn-text">
                                                    Buy Now
                                                </span>
                                                <span className="btn-icon">
                                                    <i className="feather-arrow-right" />
                                                </span>
                                            </a>
                                        </div>
                                        <span className="subtitle">
                                            <i className="feather-rotate-ccw" />{" "}
                                            30-Day Money-Back Guarantee
                                        </span>
                                        <div className="rbt-widget-details has-show-more">
                                            <ul className="has-show-more-inner-content rbt-course-details-list-wrapper">
                                                <li>
                                                    <span>Start Date</span>
                                                    <span className="rbt-feature-value rbt-badge-5">
                                                        5 Hrs 20 Min
                                                    </span>
                                                </li>
                                                <li>
                                                    <span>Enrolled</span>
                                                    <span className="rbt-feature-value rbt-badge-5">
                                                        100
                                                    </span>
                                                </li>
                                                <li>
                                                    <span>Lectures</span>
                                                    <span className="rbt-feature-value rbt-badge-5">
                                                        50
                                                    </span>
                                                </li>
                                                <li>
                                                    <span>Skill Level</span>
                                                    <span className="rbt-feature-value rbt-badge-5">
                                                        Basic
                                                    </span>
                                                </li>
                                                <li>
                                                    <span>Language</span>
                                                    <span className="rbt-feature-value rbt-badge-5">
                                                        English
                                                    </span>
                                                </li>
                                                <li>
                                                    <span>Quizzes</span>
                                                    <span className="rbt-feature-value rbt-badge-5">
                                                        10
                                                    </span>
                                                </li>
                                                <li>
                                                    <span>Certificate</span>
                                                    <span className="rbt-feature-value rbt-badge-5">
                                                        Yes
                                                    </span>
                                                </li>
                                                <li>
                                                    <span>Pass Percentage</span>
                                                    <span className="rbt-feature-value rbt-badge-5">
                                                        95%
                                                    </span>
                                                </li>
                                            </ul>
                                            <div className="rbt-show-more-btn">
                                                Show More
                                            </div>
                                        </div>
                                        <div className="social-share-wrapper mt--30 text-center">
                                            <div className="rbt-post-share d-flex align-items-center justify-content-center">
                                                <ul className="social-icon social-default transparent-with-border justify-content-center">
                                                    <li>
                                                        <a href="https://www.facebook.com/">
                                                            <i className="feather-facebook" />
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a href="https://www.twitter.com">
                                                            <i className="feather-twitter" />
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a href="https://www.instagram.com/">
                                                            <i className="feather-instagram" />
                                                        </a>
                                                    </li>
                                                    <li>
                                                        <a href="https://www.linkdin.com/">
                                                            <i className="feather-linkedin" />
                                                        </a>
                                                    </li>
                                                </ul>
                                            </div>
                                            <hr className="mt--20" />
                                            <div className="contact-with-us text-center">
                                                <p>
                                                    For details about the course
                                                </p>
                                                <p className="rbt-badge-2 mt--10 justify-content-center w-100">
                                                    <i className="feather-phone mr--5" />{" "}
                                                    Call Us:{" "}
                                                    <a href="#">
                                                        <strong>
                                                            +444 555 666 777
                                                        </strong>
                                                    </a>
                                                </p>
                                            </div>
                                        </div>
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
