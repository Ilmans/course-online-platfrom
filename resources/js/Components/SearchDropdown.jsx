import { Link, router, usePage } from "@inertiajs/react";
import React, { useRef, useState } from "react";
import { __ } from "../Libs/Lang";
import RatingStar from "./RatingStar";

function SearchDropdown({ showDropdownSearch, setShowDropdownSearch }) {
    const { popularCoursesGlobal } = usePage().props;
    const [keyword, setKeyword] = useState("");
    const areasearch = useRef();

    // detect click outside the search dropdown / this e
    React.useEffect(() => {
        const handleClickOutside = (e) => {
            if (areasearch.current && !areasearch.current.contains(e.target)) {
                setShowDropdownSearch(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [areasearch]);

    return (
        <div
            ref={areasearch}
            className={`rbt-search-dropdown  ${
                showDropdownSearch ? "active" : ""
            } `}
        >
            <div className="wrapper">
                <div className="row">
                    <div className="col-lg-12">
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                setShowDropdownSearch(false);
                                router.visit(
                                    route("courses.search", { kw: keyword })
                                );
                            }}
                        >
                            <input
                                value={keyword}
                                onChange={(e) => setKeyword(e.target.value)}
                                type="text"
                                placeholder={__(
                                    "Apa yang ingin kamu pelajari?"
                                )}
                            />
                            <div className="submit-btn">
                                <button
                                    type="submit"
                                    className="rbt-btn btn-gradient btn-md"
                                >
                                    {__("Cari")}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
                <div className="rbt-separator-mid">
                    <hr className="rbt-separator m-0" />
                </div>
                <div className="row g-4 pt--30 pb--60">
                    <div className="col-lg-12">
                        <div className="section-title">
                            <h5 className="rbt-title-style-2">
                                {__("Top kursus kami")}
                            </h5>
                        </div>
                    </div>
                    {/* Start Single Card  */}
                    {popularCoursesGlobal.data.map((course) => (
                        <div
                            key={course.id}
                            className="col-lg-3 col-md-4 col-sm-6 col-12"
                        >
                            <div className="rbt-card variation-01 rbt-hover">
                                <div className="rbt-card-img">
                                    <Link
                                        href={route("course.show", course.slug)}
                                    >
                                        <img
                                            src={course.thumbnail}
                                            alt={course.name}
                                        />
                                    </Link>
                                </div>
                                <div className="rbt-card-body">
                                    <h5 className="rbt-card-title">
                                        <Link
                                            href={route(
                                                "course.show",
                                                course.slug
                                            )}
                                        >
                                            {course.name}
                                        </Link>
                                    </h5>
                                    <div className="rbt-review">
                                        <RatingStar rating={course.rating} />
                                        <span className="rating-count">
                                            {" "}
                                            ({course.summary.total_reviews}{" "}
                                            Reviews)
                                        </span>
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
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default SearchDropdown;
