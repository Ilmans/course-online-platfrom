import { Link, router } from "@inertiajs/react";
import React from "react";
import Toaster from "../../../Components/Libs/Toaster";
import RatingStar from "../../../Components/RatingStar";
import App from "../../../Layouts/App";
import LeftBar from "../../../Layouts/Student/LeftBar";
import { __ } from "../../../Libs/Lang";
import ButtonWithConfirm from "../../../Components/ButtonWithConfirm";
import NoData from "../../../Components/NoData";
function Wishlists({ wishlists }) {
    return (
        <>
            <Toaster />
            <div>
                <div className="rbt-dashboard-area mt-4 t rbt-section-overlayping-top rbt-section-gapBottom">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-12">
                                {/* Start Dashboard Top  */}

                                {/* End Dashboard Top  */}
                                <div className="row g-5">
                                    {/* leftbar */}
                                    <LeftBar />
                                    {/*  */}

                                    <div className="col-lg-9">
                                        {/* Start Enrole Course  */}
                                        <div className="rbt-dashboard-content bg-color-white rbt-shadow-box">
                                            <div className="content">
                                                <div className="section-title">
                                                    <h4 className="rbt-title-style-3">
                                                        {__("Daftar Keinginan")}
                                                    </h4>
                                                </div>
                                                <div className="row g-5">
                                                    {/* Start Single Course  */}
                                                    {wishlists.data.length ==
                                                        0 && (
                                                        <NoData
                                                            button={false}
                                                        />
                                                    )}
                                                    {wishlists.data.map(
                                                        (wishlist) => (
                                                            <div
                                                                key={
                                                                    wishlist.id
                                                                }
                                                                className="col-lg-4 col-md-6 col-12"
                                                            >
                                                                <div className="rbt-card variation-01 rbt-hover">
                                                                    <div className="rbt-card-img">
                                                                        <Link
                                                                            href={route(
                                                                                "course.show",
                                                                                wishlist
                                                                                    .course
                                                                                    .slug
                                                                            )}
                                                                        >
                                                                            <img
                                                                                src={
                                                                                    wishlist
                                                                                        .course
                                                                                        .thumbnail
                                                                                }
                                                                                alt={
                                                                                    wishlist
                                                                                        .course
                                                                                        .name
                                                                                }
                                                                            />
                                                                        </Link>
                                                                    </div>
                                                                    <div className="rbt-card-body">
                                                                        <div className="rbt-card-top">
                                                                            <div className="rbt-review">
                                                                                <div className="rating">
                                                                                    <RatingStar
                                                                                        rating={
                                                                                            wishlist
                                                                                                .course
                                                                                                .reviews_avg_rating
                                                                                        }
                                                                                    />
                                                                                </div>
                                                                                <span className="rating-count">
                                                                                    {" "}
                                                                                    ({" "}
                                                                                    {
                                                                                        wishlist
                                                                                            .course
                                                                                            .reviews_count
                                                                                    }{" "}
                                                                                    Reviews)
                                                                                </span>
                                                                            </div>
                                                                            <div className="rbt-bookmark-btn">
                                                                                <ButtonWithConfirm
                                                                                    text={
                                                                                        "Anda yakin ingin menghapus wishlist ini?"
                                                                                    }
                                                                                    title={
                                                                                        "Hapus Wishlist"
                                                                                    }
                                                                                    onConfirm={() => {
                                                                                        router.post(
                                                                                            route(
                                                                                                "course.add_or_remove_wishlist",
                                                                                                wishlist
                                                                                                    .course
                                                                                                    .id
                                                                                            ),
                                                                                            {
                                                                                                
                                                                                            },{
                                                                                                preserveScroll : true,
                                                                                                preserveState : true,
                                                                                            }
                                                                                        );
                                                                                    }}
                                                                                >
                                                                                    <button
                                                                                        className="rbt-round-btn"
                                                                                        title="delete"
                                                                                    >
                                                                                        <i className="feather-trash-2" />
                                                                                    </button>
                                                                                </ButtonWithConfirm>
                                                                            </div>
                                                                        </div>
                                                                        <h4 className="rbt-card-title">
                                                                            <Link
                                                                                href={route(
                                                                                    "course.show",
                                                                                    wishlist
                                                                                        .course
                                                                                        .slug
                                                                                )}
                                                                            >
                                                                                {
                                                                                    wishlist
                                                                                        .course
                                                                                        .name
                                                                                }
                                                                            </Link>
                                                                        </h4>
                                                                        <ul className="rbt-meta">
                                                                            <li>
                                                                                <i className="feather-book" />
                                                                                {
                                                                                    wishlist
                                                                                        .course
                                                                                        .videos_count
                                                                                }{" "}
                                                                                Videos
                                                                            </li>
                                                                            <li>
                                                                                <i className="feather-users" />
                                                                                {
                                                                                    wishlist
                                                                                        .course
                                                                                        .students_count
                                                                                }{" "}
                                                                                Students
                                                                            </li>
                                                                        </ul>
                                                                        <div className="rbt-card-bottom">
                                                                            <div className="rbt-price">
                                                                                Rp.{" "}
                                                                                <span className="current-price">
                                                                                    {wishlist
                                                                                        .course
                                                                                        .discount !=
                                                                                    null
                                                                                        ? wishlist
                                                                                              .course
                                                                                              .discount
                                                                                              .price &&
                                                                                          wishlist.course.discount.price.toLocaleString()
                                                                                        : wishlist
                                                                                              .course
                                                                                              .price &&
                                                                                          wishlist.course.price.toLocaleString()}
                                                                                </span>
                                                                                <span className="off-price">
                                                                                    {wishlist
                                                                                        .course
                                                                                        .discount !=
                                                                                    null
                                                                                        ? wishlist.course.price.toLocaleString()
                                                                                        : ""}
                                                                                </span>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        )
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                        {/* End Enrole Course  */}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* End Card Style */}
            </div>
        </>
    );
}

Wishlists.layout = (page) => <App children={page} />;
export default Wishlists;
