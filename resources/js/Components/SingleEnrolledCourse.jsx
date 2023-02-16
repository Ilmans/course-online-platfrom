import React from "react";
import RatingStar from "@/Components/RatingStar";
import { Link } from "@inertiajs/react";
import { __ } from "../Libs/lang";
function SingleEnrolledCourse({ course, onReviewClick, ...props }) {

    return (
        <div {...props} className="col-lg-4 col-md-6 col-12">
            <div className="rbt-card variation-01 rbt-hover">
                <div className="rbt-card-img">
                    <Link href={route("course.learn", course.slug)}>
                        <img src={course.thumbnail} alt={course.name} />
                    </Link>
                </div>
                <div className="rbt-card-body">
                    <div className="rbt-card-top">
                        <div className="rbt-review">
                            <div
                                className="rating"
                                onClick={() => onReviewClick(course)}
                            >
                                <RatingStar
                                    rating={
                                        course.reviews.length > 0
                                            ? course.reviews[0].rating
                                            : 0
                                    }
                                />
                            </div>
                            <span className="rating-count text-muted">
                                {" "}
                                {__("Review anda")}
                            </span>
                        </div>
                    </div>
                    <h4 className="rbt-card-title">
                        <Link href={route("course.learn", course.slug)}>
                            {course.name}
                        </Link>
                    </h4>
                    <ul className="rbt-meta">
                        <li>
                            <i className="feather-book" />
                            {course.videos_count} Lessons
                        </li>
                        <li>
                            <i className="feather-user" />
                            {course.instructor.first_name}{" "}
                            {course.instructor.last_name}
                        </li>
                    </ul>
                    <div>
                        <div className="rbt-progress-style-1 mb--20 mt--10">
                            <div className="single-progress">
                                <h6 className="rbt-title-style-2 mb--10">
                                    Progress
                                </h6>
                                <div className="progress">
                                    <div
                                        className="progress-bar wow fadeInLeft bar-color-success"
                                        data-wow-duration="0.5s"
                                        data-wow-delay=".3s"
                                        role="progressbar"
                                        style={{
                                            width: `${course.pivot.progress}%`,
                                        }}
                                        aria-valuenow={90}
                                        aria-valuemin={0}
                                        aria-valuemax={100}
                                    ></div>
                                    <span className="rbt-title-style-2 progress-number">
                                        {course.pivot.progress}%
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className="rbt-card-bottom">
                            <button
                                onClick={() => {
                                    window.location.href = route(
                                        "certificate",
                                        course.enrollment_id
                                    );
                                }}
                                className="rbt-btn btn-sm bg-primary-opacity w-100 text-center"
                            >
                                Download Certificate
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SingleEnrolledCourse;
