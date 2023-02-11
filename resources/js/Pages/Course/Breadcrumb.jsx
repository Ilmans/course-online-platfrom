import React from 'react'
import Skeleton from "react-loading-skeleton";

import RatingStar from '../../Components/RatingStar';
import useLoading from '../../Hooks/UseLoading';
function Breadcrumb({ data, instructor, label }) {
    const loading = useLoading(data);

    return (
        <>
            {/* Start breadcrumb Area */}
            <div className="rbt-breadcrumb-default rbt-breadcrumb-style-3">
                {loading ? (
                    <Skeleton
                        style={{
                            position: "absolute",
                            top: 0,
                            margin: "10px",
                        }}
                        count={1}
                        height={600}
                    />
                ) : (
                    <div className="breadcrumb-inner">
                        <img
                            src="/images/bg/bg-image-10.jpg"
                            alt="Education Images"
                        />
                    </div>
                )}

                <div className="container">
                    {loading ? (
                        <></>
                    ) : (
                        <div className="row">
                            <div className="col-lg-8">
                                <div className="content text-start">
                                    <ul className="page-list">
                                        <li className="rbt-breadcrumb-item">
                                            <a href="index.html">Kursus</a>
                                        </li>
                                        <li>
                                            <div className="icon-right">
                                                <i className="feather-chevron-right" />
                                            </div>
                                        </li>
                                        <li className="rbt-breadcrumb-item active">
                                            {data.category}
                                        </li>
                                    </ul>
                                    <h2 className="title">{data.name}</h2>
                                    <p className="description">{data.about}</p>
                                    <div className="d-flex align-items-center mb--20 flex-wrap rbt-course-details-feature">
                                        {label != null && (
                                            <div className="feature-sin best-seller-badge">
                                                <span className="rbt-badge-2">
                                                    <span className="image">
                                                        <i
                                                            className={`${label.icon} text-danger`}
                                                        />
                                                    </span>{" "}
                                                    {label.text}
                                                </span>
                                            </div>
                                        )}
                                        <div className="feature-sin rating">
                                            <div className="d-flex gap-2">
                                                {data.rating}

                                                <RatingStar
                                                    rating={data.rating}
                                                />
                                            </div>
                                        </div>
                                        <div className="feature-sin total-rating">
                                            <a className="rbt-badge-4" href="#">
                                                ( {data.summary.total_reviews}{" "}
                                                Reviews )
                                            </a>
                                        </div>
                                        <div className="feature-sin total-student">
                                            <span>
                                                {data.summary.total_students}{" "}
                                                students
                                            </span>
                                        </div>
                                    </div>
                                    <div className="rbt-author-meta mb--20">
                                        <div className="rbt-avater">
                                            <a href="#">
                                                <img
                                                    src={instructor.image}
                                                    alt="Sophia Jaymes"
                                                />
                                            </a>
                                        </div>
                                        <div className="rbt-author-info">
                                            Oleh{" "}
                                            <a href="profile.html">
                                                {instructor.name}
                                            </a>{" "}
                                            Di <a href="#">{data.category}</a>
                                        </div>
                                    </div>
                                    <ul className="rbt-meta">
                                        <li>
                                            <i className="feather-calendar" />
                                            Last updated {data.updated_at}
                                        </li>
                                        <li>
                                            <i className="feather-globe" />
                                            {data.language}
                                        </li>
                                        {data.certificate ? (
                                            <li>
                                                <i className="feather-award" />
                                                Certified Course
                                            </li>
                                        ) : (
                                            ""
                                        )}
                                        <li>
                                            <i
                                                className={`${
                                                    data.level == "beginner"
                                                        ? "feather-activity"
                                                        : data.level ==
                                                          "intermediate"
                                                        ? "feather-activity"
                                                        : "feather-activity"
                                                }`}
                                            />
                                            {data.level}
                                        </li>
                                    </ul>
                                    <ul className="d-flex gap-4 mt-2 ">
                                        {data.subcategories.map(
                                            (subcategory, index) => (
                                                <li
                                                    key={index}
                                                    className="rbt-badge-5 text-sm"
                                                >
                                                    {subcategory}
                                                </li>
                                            )
                                        )}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
            {/* End Breadcrumb Area */}
        </>
    );
}

export default Breadcrumb