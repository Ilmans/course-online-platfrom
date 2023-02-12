import { Link } from "@inertiajs/react";
import React, { useEffect, useState } from "react";
import { __ } from "../../Libs/lang";
import FormReview from "../../Pages/User/Student/FormReview";
import RatingStar from "../RatingStar";
import AllReviews from "./AllReviews";

function InstructorArea({
    instructor,
    withSummary = true,
    isStudent = false,
    userreview = null,
    reload = false,
}) {
    const [show, setShow] = React.useState(false);
    const [review, setReview] = useState({
        rating: 0,
        review: "",
        name: null,
        reviewable_id: null,
    });

    const [showPopupReview, setShowPopupReview] = useState(false);
    const setFormReview = () => {
        setReview({
            ...review,
            rating: userreview ? userreview.rating : 0,
            review: userreview ? userreview.review : "",
            name: instructor == undefined ? null : instructor.name,
            reviewable_id: instructor == undefined ? null : instructor.id,
        });
    };



    return (
        <>
            {instructor == undefined ? (
                <>
                    <div className="d-flex justify-content-center">
                        <i className="fa fa-spinner fa-spin" />
                    </div>
                </>
            ) : (
                <>
                    <AllReviews
                        data={instructor}
                        type={"instructor"}
                        setShow={setShow}
                        show={show}
                    />
                    {/* Popup form review */}
                    <FormReview
                        showPopup={showPopupReview}
                        setShowPopup={setShowPopupReview}
                        review={review}
                        setReview={setReview}
                        type={"instructor"}
                    />
                    <div
                        className="rbt-instructor rbt-shadow-box intructor-wrapper mt--30"
                        id="intructor"
                    >
                        <div className="about-author border-0 pb--0 pt--0">
                            <div className="section-title mb--30">
                                <h4 className="rbt-title-style-3">
                                    {__("Instruktur")}
                                </h4>
                            </div>
                            <div className="media align-items-center">
                                <div className="thumbnail">
                                    <Link href="#">
                                        <img
                                            src={instructor.image}
                                            alt="Author Images"
                                        />
                                    </Link>
                                </div>
                                <div className="media-body">
                                    <div className="author-info">
                                        <h5 className="title">
                                            <Link
                                                className="a hover-flip-item-wrapper"
                                                href={route(
                                                    "user.show",
                                                    instructor.username
                                                )}
                                            >
                                                {/* to capital */}
                                                {(
                                                    instructor.name ||
                                                    instructor.first_name +
                                                        " " +
                                                        instructor.last_name
                                                ).replace(/\b\w/g, (l) =>
                                                    l.toUpperCase()
                                                )}
                                            </Link>
                                        </h5>
                                        <span className="b3 subtitle">
                                            {instructor.work_as}
                                        </span>
                                        {withSummary && (
                                            <>
                                                <ul className="rbt-meta mb--20 mt--10">
                                                    <li>
                                                        <RatingStar
                                                            rating={
                                                                instructor.rating
                                                            }
                                                        />
                                                        <span className="rbt-badge-5 ml--5">
                                                            {instructor.rating}{" "}
                                                            Rating
                                                        </span>
                                                        ({" "}
                                                        {
                                                            instructor.total_reviews
                                                        }{" "}
                                                        Reviews )
                                                    </li>
                                                    <li>
                                                        <i className="feather-users" />
                                                        {
                                                            instructor.total_students
                                                        }{" "}
                                                        Students
                                                    </li>
                                                    <li>
                                                        <Link href="#">
                                                            <i className="feather-video" />
                                                            {
                                                                instructor.total_courses
                                                            }{" "}
                                                            Courses
                                                        </Link>
                                                    </li>
                                                </ul>
                                                <button
                                                    style={{
                                                        marginBottom: "10px",
                                                        backgroundColor:
                                                            "transparent",
                                                        border: "none",
                                                        color: "#007bff",
                                                    }}
                                                    onClick={() => {
                                                        setShow(true);
                                                    }}
                                                    href="#"
                                                >
                                                    <i className="feather-eye" />{" "}
                                                    {__(
                                                        "Lihat Review Instruktur"
                                                    )}
                                                </button>
                                                {isStudent && (
                                                    <button
                                                        onClick={() => {
                                                            setFormReview();
                                                            setShowPopupReview(
                                                                true
                                                            );
                                                        }}
                                                        className="d-flex gap-2"
                                                        style={{
                                                            marginBottom:
                                                                "10px",
                                                            backgroundColor:
                                                                "transparent",
                                                            border: "none",
                                                        }}
                                                        href="#"
                                                    >
                                                        <RatingStar
                                                            rating={
                                                                userreview
                                                                    ? userreview.rating
                                                                    : 0
                                                            }
                                                        />
                                                        {__("Review Anda")}
                                                    </button>
                                                )}
                                            </>
                                        )}
                                    </div>
                                    <div className="content">
                                        <p className="description">
                                            {instructor.bio.substring(0, 100)}
                                        </p>
                                        <ul className="a social-icon social-default icon-naked justify-content-start">
                                            <li>
                                                <a
                                                    className="a"
                                                    href={
                                                        instructor.social_links
                                                            .facebook || "#"
                                                    }
                                                >
                                                    <i className="feather-facebook" />
                                                </a>
                                            </li>

                                            <li>
                                                <a
                                                    href={
                                                        instructor.social_links
                                                            .instagram || "#"
                                                    }
                                                >
                                                    <i className="feather-instagram" />
                                                </a>
                                            </li>
                                            <li>
                                                <a
                                                    href={
                                                        instructor.social_links
                                                            .website || "#"
                                                    }
                                                >
                                                    <i className="feather-globe" />
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}
            {/* modal all reviews instructor */}

            {/* End Intructor Area  */}
            {/* audantium vel velit et. Mollitia quo aliquid modi qui. Nisi nulla
            non doloremque porro qui aliquid */}
        </>
    );
}

export default InstructorArea;
