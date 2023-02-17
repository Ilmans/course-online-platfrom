import { Link, router, usePage } from "@inertiajs/react";
import React from "react";
import { __ } from "../../Libs/Lang";
import VideoPreview from "../VideoPreview";

function CourseSidebar({ url_preview, course, can }) {
    const { user } = usePage().props;
    const buyOrLearn = () => {
        if (can.learn) {
            if (user && user.id == course.user_id) {
                //    new window
                window.open(
                    route("instructor.course.basics", course.id),
                    "_blank"
                );
            } else {
               
                window.location.href = route("course.learn", course.slug);
            }
        } else {
            window.location.href = route("course.checkout", course.slug);
        }
    };

    return (
        <>
            <div className="course-sidebar sticky-top rbt-shadow-box course-sidebar-top rbt-gradient-border">
                <div className="inner">
                    <VideoPreview url_preview={url_preview} data={course} />
                    <div className="content-item-content">
                        <div className="rbt-price-wrapper d-flex flex-wrap align-items-center justify-content-between">
                            <div className="rbt-price">
                                <span className="current-price">
                                    Rp.{" "}
                                    {course.discount != null
                                        ? course.discount.price.toLocaleString()
                                        : course.price.toLocaleString()}
                                </span>
                                <span className="off-price">
                                    {course.discount != null
                                        ? course.price
                                        : ""}
                                </span>
                            </div>
                            <div className="discount-time">
                                <span className="rbt-badge color-danger  bg-color-danger-opacity">
                                    <i className="feather-clock" />{" "}
                                    {course.discount != null
                                        ? course.discount.discount_end
                                        : ""}
                                </span>
                            </div>
                        </div>
                        {/* <div className="add-to-card-button mt--15">
                            {!can.learn && (
                                <Link
                                    className="rbt-btn btn-gradient icon-hover w-100 d-block text-center"
                                    href="#"
                                >
                                    <span className="btn-text">
                                        {__("Whistlist")}
                                    </span>
                                    <span className="btn-icon">
                                        <i className="feather-arrow-right" />
                                    </span>
                                </Link>
                            )}
                        </div> */}
                        <div className="buy-now-btn mt--15">
                            <button
                                onClick={buyOrLearn}
                                className={`rbt-btn ${
                                    can.learn ? "btn-gradient" : "btn-border"
                                }  icon-hover w-100 d-block text-center`}
                            >
                                <span className="btn-text">
                                    {can.learn ? (
                                        <>
                                            {user &&
                                            user.id == course.user_id ? (
                                                <>{__("Kelola Kursus")}</>
                                            ) : (
                                                <>{__("Pelajari Sekarang")}</>
                                            )}
                                        </>
                                    ) : (
                                        <>
                                            {course.price === 0 ? (
                                                <>{__("Pelajari Gratis")}</>
                                            ) : (
                                                <> {__("Beli Sekarang")}</>
                                            )}
                                        </>
                                    )}
                                </span>
                                <span className="btn-icon">
                                    <i className="feather-arrow-right" />
                                </span>
                            </button>
                        </div>
                        <span className="subtitle">
                            {/* <i className="feather-rotate-ccw" /> 30-Day Money-Back
                          Guarantee */}
                        </span>
                        <div className="rbt-widget-details ">
                            <ul className="has-show-more-inner-content rbt-course-details-list-wrapper">
                                <li>
                                    <span>{__("Total Video")}</span>
                                    <span className="rbt-feature-value rbt-badge-5">
                                        {course.summary.total_videos}
                                    </span>
                                </li>
                                <li>
                                    <span>{__("Durasi")}</span>
                                    <span className="rbt-feature-value rbt-badge-5">
                                        {course.summary.total_duration}
                                    </span>
                                </li>

                                <li>
                                    <span> Level</span>
                                    <span className="rbt-feature-value rbt-badge-5">
                                        {course.level}
                                    </span>
                                </li>
                                <li>
                                    <span>{__("Bahasa")}</span>
                                    <span className="rbt-feature-value rbt-badge-5">
                                        {course.language}
                                    </span>
                                </li>

                                <li>
                                    <span>Certificate</span>
                                    <span className="rbt-feature-value rbt-badge-5">
                                        Yes
                                    </span>
                                </li>
                                <li>
                                    <span>Certificate</span>
                                    <span className="rbt-feature-value rbt-badge-5">
                                        Yes
                                    </span>
                                </li>
                            </ul>
                            {/* <div className="rbt-show-more-btn">Show More</div> */}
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
                                <p>For details about the course</p>
                                <p className="rbt-badge-2 mt--10 justify-content-center w-100">
                                    <i className="feather-phone mr--5" /> Call
                                    Us:{" "}
                                    <a href="#">
                                        <strong>+444 555 666 777</strong>
                                    </a>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default CourseSidebar;
