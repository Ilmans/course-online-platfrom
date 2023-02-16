import { Link } from "@inertiajs/react";
import React from "react";
import Skeleton from "react-loading-skeleton";

function CourseLoad({ count, responsive = null }) {
    return (
        <>
            {[...Array(count)].map((e, i) => (
                <div
                key={i}
                    className={` ${
                        responsive != null
                            ? responsive
                            : " col-md-3 col-sm-12 col-12"
                    }
                                                     
                                                `}
                >
                    <div className="rbt-card variation-01 rbt-hover">
                        <div className="rbt-card-img">
                            <Skeleton
                                style={{
                                    borderRadius: "10px",
                                }}
                                height={140}
                            />
                        </div>
                        <div className="rbt-card-body">
                            <div className="rbt-card-top">
                                <div className="rbt-review">
                                    <Skeleton height={20} width={100} />
                                </div>
                                <div className="rbt-bookmark-btn">
                                    <Skeleton height={20} width={20} />
                                </div>
                            </div>
                            <h4 className="rbt-card-title">
                                <Skeleton />
                            </h4>
                            <ul className="rbt-meta">
                                <li>
                                    <Skeleton width={75} />
                                </li>
                                <li>
                                    <Skeleton width={75} />
                                </li>
                            </ul>

                            <div className="rbt-author-meta mb--10">
                                <div className="rbt-avater">
                                    <Skeleton
                                        style={{
                                            borderRadius: "50%",
                                        }}
                                        width={40}
                                        height={40}
                                    />
                                </div>
                                <div className="rbt-author-info">
                                    <Skeleton width={100} />
                                </div>
                            </div>
                            <div className="rbt-card-bottom">
                                <div className="rbt-price">
                                    <Skeleton width={100} />
                                </div>
                                <Link className="rbt-btn-link a">
                                    <Skeleton width={100} />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </>
    );
}

export default CourseLoad;
