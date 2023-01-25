import React from "react";
import Skeleton from "react-loading-skeleton";

function SkeletonCourse(count = 1) {
    return (
        <>
            {Array(count)
                .fill()
                .map((item, index) => (
                    <div key={index} className="col-lg-4 col-md-6 col-12">
                        <div className="rbt-card variation-01 rbt-hover ">
                            <Skeleton height={150} />
                            <div className="rbt-card-body">
                                <div className="rbt-card-top">
                                    <div className="rbt-review">
                                        <Skeleton width={150} />
                                    </div>
                                    <Skeleton width={50} height={30} />
                                </div>
                                <h4 className="rbt-card-title">
                                    <Skeleton height={30} className />
                                </h4>
                                <ul className="rbt-meta">
                                    <li>
                                        <Skeleton width={100} height={30} />
                                    </li>
                                    <li>
                                        <Skeleton width={100} height={30} />
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                ))}
        </>
    );
}

export default SkeletonCourse;
