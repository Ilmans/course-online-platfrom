import { Link, router } from "@inertiajs/react";
import React from "react";
import RatingStar from "./RatingStar";

function SingleCourse({ course, responsive, ...props }) {
    return (
        <div
            {...props}
            className={`${
                responsive ? responsive : "col-lg-4 col-md-6 col-sm-12 col-12"
            }`}
        >
            <div className="rbt-card variation-01 rbt-hover">
                <div className="rbt-card-img" id="rbt-card-img">
                    <Link href={route("course.show", course.slug)}>
                        <img src={course.thumbnail} alt={course.name} />
                    </Link>

                    {course.discount != null ? (
                        <div className="rbt-badge-3 bg-white">
                            <span>-{course.discount.percentage} %</span>
                            <span>Off</span>
                        </div>
                    ) : (
                        ""
                    )}
                </div>
                <div className="rbt-card-body">
                    <div className="rbt-card-top">
                        <div className="rbt-review">
                            <RatingStar rating={course.rating} />
                            <span className="rating-count">
                                {" "}
                                ({course.summary.total_reviews}) Review
                            </span>
                        </div>
                        <div className="rbt-bookmark-btn">
                            <button
                                className="rbt-round-btn a"
                                title="Bookmark"
                                onClick={() => {
                                    router.post(
                                        route(
                                            "course.add_or_remove_wishlist",
                                            course.id
                                        ),
                                        {},
                                        {
                                            replace: true,
                                            preserveScroll: true,
                                            preserveState: true,

                                            only: ["courses",'results'],
                                        }
                                    );
                                }}
                                //   href={route(
                                //       "course.add_or_remove_wishlist",
                                //       course.id
                                //   )}
                            >
                                {/* bookmark filled and no */}
                                {course.is_wishlist ? (
                                    <i className="fa fa-bookmark" />
                                ) : (
                                    <i className="feather-bookmark " />
                                )}
                            </button>
                        </div>
                    </div>
                    <h4 className="rbt-card-title">
                        <Link
                            className="a"
                            href={route("course.show", course.slug)}
                        >
                            {course.name}
                        </Link>
                    </h4>
                    <ul className="rbt-meta">
                        <li>
                            <i className="feather-book" />
                            {course.summary.total_videos} Video
                        </li>
                        <li>
                            <i className="feather-users" />
                            {course.summary.total_students} Pelajar
                        </li>
                    </ul>
                    {/* <p className="rbt-card-text">
                      {course.about.substring(0, 50)}...
                  </p> */}
                    <div className="rbt-author-meta mb--10">
                        <div className="rbt-avater">
                            <a href="#">
                                <img
                                    src={course.instructor.image}
                                    alt="Sophia Jaymes"
                                />
                            </a>
                        </div>
                        <div className="rbt-author-info">
                            By{" "}
                            <Link
                                className="a"
                                href={route(
                                    "user.show",
                                    course.instructor.username
                                )}
                            >
                                {course.instructor.name}
                            </Link>{" "}
                            In{" "}
                            <Link className="a" href="#">
                                {course.category}
                            </Link>
                        </div>
                    </div>
                    <div className="rbt-card-bottom">
                        <div className="rbt-price">
                            Rp.{" "}
                            <span className="current-price">
                                {course.discount != null
                                    ? course.discount.price.toLocaleString()
                                    : course.price.toLocaleString()}
                            </span>
                            <span className="off-price">
                                {course.discount != null
                                    ? course.price.toLocaleString()
                                    : ""}
                            </span>
                        </div>
                        <Link
                            className="rbt-btn-link a"
                            href={route("course.show", course.slug)}
                        >
                            Lihat Kursus
                            <i className="feather-arrow-right" />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SingleCourse;
