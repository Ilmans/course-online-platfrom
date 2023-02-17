import { router, useForm, usePage } from "@inertiajs/react";
import React, { useEffect } from "react";
import Popup from "reactjs-popup";
import AlertBootstrap from "../../../Components/AlertBootstrap";
import { __ } from "../../../Libs/Lang";
import AbsoluteLoad from "../../../Components/AbsoluteLoad";

function FormReview({
    showPopup,
    setShowPopup,
    review,
    setReview,
    type = "course",
}) {
    const { flash } = usePage().props;
    const clickStar = (rating) => {
        setReview({ ...review, rating });
    };

    const { data, setData, processing, post } = useForm({
        review: "",
        rating: 0,
        reviewable_id: review.reviewable_id,
        reviewable_type:
            type === "instructor" ? "App\\Models\\User" : "App\\Models\\Course",
    });

    useEffect(() => {
        setData({
            ...data,
            rating: review.rating,
            review: review.review,
            reviewable_id: review.reviewable_id,
        });
    }, [review]);

    const submitReview = () => {
        post(route("review.store"), {
            only : ['instructor','flash','info_review_user',"completedCourses","activeCourses"],
            preserveState: true,
            preserveScroll: true,
            onSuccess: () => {
                setShowPopup(false)
            },
        });
    };
    return (
        <Popup
            modal
            open={showPopup}
            onClose={() => setShowPopup(false)}
            position=" center"
        >
            <div className="modall">
                <div className="card">
                    <div className="card-body">
                        <div className="card-header">
                            <p className="card-title">Review {review.name}</p>
                        </div>
                        <div>
                            {!processing && flash && flash.message && (
                                <AlertBootstrap
                                    className="mt-4 mb-4"
                                    variant={flash.type}
                                    isShow={true}
                                    dismissable={false}
                                >
                                    <p>{flash.message}</p>
                                </AlertBootstrap>
                            )}
                            {/* icon spinner */}
                            {processing ? (
                                <div className="col-12 text-center mt-4 mb-4">
                                    <i className="fas fa-spinner fa-spin" />
                                </div>
                            ) : (
                                <>
                                    <label htmlFor="">Rating</label>
                                    <div className="rating">
                                        <i
                                            onClick={() => clickStar(1)}
                                            className={`fas fa-star  ${
                                                review.rating >= 1 ? "" : "off"
                                            }`}
                                        />
                                        <i
                                            onClick={() => clickStar(2)}
                                            className={`fas fa-star ${
                                                review.rating >= 2 ? "" : "off"
                                            }`}
                                        />
                                        <i
                                            onClick={() => clickStar(3)}
                                            className={`fas fa-star ${
                                                review.rating >= 3 ? "" : "off"
                                            }`}
                                        />
                                        <i
                                            onClick={() => clickStar(4)}
                                            className={`fas fa-star ${
                                                review.rating >= 4 ? "" : "off"
                                            }`}
                                        />
                                        <i
                                            onClick={() => clickStar(5)}
                                            className={`fas fa-star ${
                                                review.rating >= 5 ? "" : "off"
                                            }`}
                                        />
                                    </div>
                                    <label htmlFor=""> Review</label>
                                    <textarea
                                        onChange={(e) => {
                                            setReview({
                                                ...review,
                                                review: e.target.value,
                                            });
                                        }}
                                        name=""
                                        id=""
                                        cols="30"
                                        rows="10"
                                    >
                                        {review.review}
                                    </textarea>
                                    <button
                                        onClick={() => {
                                            submitReview();
                                        }}
                                        className="btn btn-primary"
                                    >
                                        {__("Kirim Review")}
                                    </button>
                                    <button
                                        onClick={() => {
                                            setShowPopup(false);
                                        }}
                                        className="btn btn-danger"
                                    >
                                        {__("Batal")}
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </Popup>
    );
}

export default FormReview;
