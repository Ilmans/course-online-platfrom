import React, { useEffect } from "react";
import { Modal } from "react-bootstrap";
import RatingStar from "../RatingStar";
import { __ } from "../../Libs/Lang";
import axios from "axios";
function AllReviews({ show, setShow, data, type = "course" }) {
    const [loading, setLoading] = React.useState(false);
    const [loaded, setLoaded] = React.useState(1);
    const [loadingLoadMore, setLoadingLoadMore] = React.useState(false);
    const [reviews, setReviews] = React.useState([]);
    const [total, setTotal] = React.useState(0);

    const getReviews = () => {
        setLoadingLoadMore(true);
        axios
            .get(route("reviews.get", { id: data.id, type: type }), {
                params: { page: loaded },
            })
            .then((res) => {
                //    add data to reviews
                setTotal(res.data.total);

                setReviews([...reviews, ...res.data.data]);
                //    set loaded
                setLoaded(loaded + 1);
                setLoading(false);
                setLoadingLoadMore(false);
            })
            .catch((err) => {
                console.log(err);
            });
    };

    useEffect(() => {
        setLoading(true);
        if (show) {
            getReviews();
        }
    }, [show]);

    return (
        <>
            <Modal
                contentClassName="content"
                show={show}
                onHide={() => {
                    setShow(false);
                    setReviews([]);
                    setLoaded(1);
                }}
                size="md"
                className="modal-review"
                centered
            >
                <Modal.Body className="">
                    <div className="header">
                        <h5 className="title">
                            {type == "course" ? (
                                <>
                                {data.name} {" "} memiliki {" "}
                                    {data.rating} Rating Dari{" "}
                                    {data.summary.total_reviews} Ulasan
                                </>
                            ) : (
                                <>
                                    {" "}
                                    {data.name}{" "} memiliki {" "}
                                    {data.rating} Rating dari{" "}
                                    {data.total_reviews} Ulasan
                                </>
                            )}
                        </h5>
                        <button
                            className="close-btn"
                            onClick={() => {
                                setShow(false);
                                setReviews([]);
                                setLoaded(1);
                            }}
                        >
                            <i className="fa fa-times"></i>
                        </button>
                    </div>
                    <div className="body">
                        {loading ? (
                            <>
                                <i className="fa fa-spinner fa-spin"></i>
                            </>
                        ) : (
                            <>
                                <div className="review-list">
                                    {reviews.map((review, i) => (
                                        <>
                                            <div className="review-top">
                                                <img
                                                    className="reviewer-image"
                                                    src="https://i.pravatar.cc/150?img=1"
                                                    alt=""
                                                />

                                                <div className="reviewer-info">
                                                    <div className="name">
                                                        <h6>
                                                            {review.user.name}
                                                        </h6>
                                                    </div>
                                                    <div className="ok">
                                                        <RatingStar
                                                            rating={5}
                                                        />
                                                        <p className="date">
                                                            {review.created_at}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="review-content">
                                                <p>{review.review}</p>
                                                <button>
                                                    {/* report */}
                                                    <i className="fa fa-flag"></i>
                                                    Laporkan
                                                </button>
                                            </div>
                                        </>
                                    ))}
                                    <button
                                        disabled={
                                            loadingLoadMore ||
                                            total <= reviews.length
                                        }
                                        style={{
                                            opacity: `${
                                                loadingLoadMore ||
                                                total <= reviews.length
                                                    ? 0.5
                                                    : 1
                                            }`,
                                        }}
                                        className="load-more"
                                        onClick={() => {
                                            getReviews(loaded);
                                        }}
                                    >
                                        {loadingLoadMore ? (
                                            <>
                                                <i className="fa fa-spinner fa-spin"></i>
                                                Loading...
                                            </>
                                        ) : (
                                            <>Load More</>
                                        )}
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default AllReviews;
