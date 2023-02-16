import React, { useEffect, useState } from "react";
import FilterCourse from "../../Components/FilterCourse/FilterCourse";
import App from "../../Layouts/App";
import { __ } from "../../Libs/Lang";
import SingleCourse from "../../Components/SingleCourse";
import useLoading from "../../Hooks/UseLoading";
import { router } from "@inertiajs/react";
import NoData from "../../Components/NoData";
import Pagination from "../../Components/Pagination";
import CourseLoad from "../../Components/CourseLoad";

function Search({
    filters,
    results,
    subcategorie,
    rating,
    categories,
    prices,
    levels,
}) {
    const [saveFilters, setSaveFilters] = useState(filters);
    // variable for set the props (partial reloads)
    // const [categories, setCategories] = useState([]);
    // const [subcategorie, setSubCategorie] = useState([]);
    // const [results, setResults] = useState([]);
    // const [rating, setRating] = useState([]);
    // const [prices, setPrices] = useState([]);
    // const [levels, setLevels] = useState([]);
    // end variable for set the props (partial reloads)
    // loading

    const [loading, setLoading] = useState(false);

    // const filter = (data) => {
    //     setLoading(true);
    //     router.reload({
    //         only: [
    //             "results",
    //             "subcategorie",
    //             "rating",
    //             "rating",
    //             "categories",
    //             "prices",
    //             "levels",
    //         ],
    //         data: data,
    //         preserveScroll: true,
    //         preserveState: true,
    //         onSuccess: (data) => {
    //             setResults(data.props.results);
    //             setSubCategorie(data.props.subcategorie);
    //             setRating(data.props.rating);
    //             setCategories(data.props.categories);
    //             setPrices(data.props.prices);
    //             setLevels(data.props.levels);
    //             setLoading(false);
    //         },
    //     });
    // };

    // useEffect(() => {
    //     filter();
    // }, []);

    // if savefilters change
    useEffect(() => {
        if (saveFilters !== filters) {
            setLoading(true);
            router.reload({
                data: saveFilters,
                replace: true,
                preserveScroll: true,
                preserveState: true,
                onSuccess: (data) => {
                    setLoading(false);
                },
            });
        }
    }, [saveFilters]);

    const sortBy = (e) => {
        setSaveFilters({
            ...saveFilters,
            sort: e.target.value,
        });
    };

    return (
        <>
            <div className="rbt-page-banner-wrapper">
                {/* Start Banner BG Image  */}

                {/* End Banner BG Image  */}
                <div className="container">
                    <div className="rbt-short-item">
                        {!loading && (
                            <span className="course-index">
                                Showing {results.meta.from} - {results.meta.to}{" "}
                                of {results.meta.total} results
                            </span>
                        )}
                    </div>
                </div>
            </div>

            <div className="rbt-section-overlayping-top rbt-section-gapBottom">
                <div className="container">
                    <div
                        onChange={sortBy}
                        className="col-md-2 rbt-modern-select search-by-category mb-4"
                    >
                        <select
                            name="sort"
                            className="select-custom"
                            data-size={7}
                        >
                            <option disabled selected>
                                {__("Urut Berdasarkan")}
                            </option>
                            <option value="popular">{__("Popular")}</option>
                            <option value="newest">{__("Terbaru")}</option>
                            <option value="price_low">
                                {__("Harga Termurah")}
                            </option>
                            <option value="price_high">
                                {__("Harga Termahal")}
                            </option>
                            <option value="rating">{__("Rating")}</option>
                        </select>
                    </div>
                    <div className="row row--30 gy-5">
                        <div className="col-lg-3 order-1 order-lg-1">
                            <FilterCourse
                                setSaveFilters={setSaveFilters}
                                saveFilters={saveFilters}
                                categories={categories}
                                subcategorie={subcategorie}
                                rating={rating}
                                loading={loading}
                                prices={prices}
                                levels={levels}
                            />
                        </div>
                        <div className="col-lg-9 order-1 order-lg-2">
                            <div className="rbt-course-grid-column">
                                {loading ? (
                                    <>
                                        <CourseLoad
                                            count={3}
                                            responsive="course-grid-3"
                                        />
                                    </>
                                ) : (
                                    <>
                                        {results.data.map((course, i) => (
                                            <SingleCourse
                                                key={i}
                                                only={["results"]}
                                                responsive={"course-grid-3"}
                                                course={course}
                                            />
                                        ))}
                                    </>
                                )}
                                {/* Start Single Card  */}
                                {/* <div className="course-grid-3">
                                    <div className="rbt-card variation-01 rbt-hover">
                                        <div className="rbt-card-img">
                                            <a href="course-details.html">
                                                <img
                                                    src="assets/images/course/course-online-01.jpg"
                                                    alt="Card image"
                                                />
                                                <div className="rbt-badge-3 bg-white">
                                                    <span>-40%</span>
                                                    <span>Off</span>
                                                </div>
                                            </a>
                                        </div>
                                        <div className="rbt-card-body">
                                            <div className="rbt-card-top">
                                                <div className="rbt-review">
                                                    <div className="rating">
                                                        <i className="fas fa-star" />
                                                        <i className="fas fa-star" />
                                                        <i className="fas fa-star" />
                                                        <i className="fas fa-star" />
                                                        <i className="fas fa-star" />
                                                    </div>
                                                    <span className="rating-count">
                                                        {" "}
                                                        (15 Reviews)
                                                    </span>
                                                </div>
                                                <div className="rbt-bookmark-btn">
                                                    <a
                                                        className="rbt-round-btn"
                                                        title="Bookmark"
                                                        href="#"
                                                    >
                                                        <i className="feather-bookmark" />
                                                    </a>
                                                </div>
                                            </div>
                                            <h4 className="rbt-card-title">
                                                <a href="course-details.html">
                                                    React Front To Back
                                                </a>
                                            </h4>
                                            <ul className="rbt-meta">
                                                <li>
                                                    <i className="feather-book" />
                                                    12 Lessons
                                                </li>
                                                <li>
                                                    <i className="feather-users" />
                                                    50 Students
                                                </li>
                                            </ul>
                                            <p className="rbt-card-text">
                                                It is a long established fact
                                                that a reader will be
                                                distracted.
                                            </p>
                                            <div className="rbt-author-meta mb--10">
                                                <div className="rbt-avater">
                                                    <a href="#">
                                                        <img
                                                            src="assets/images/client/avatar-02.png"
                                                            alt="Sophia Jaymes"
                                                        />
                                                    </a>
                                                </div>
                                                <div className="rbt-author-info">
                                                    By{" "}
                                                    <a href="profile.html">
                                                        Angela
                                                    </a>{" "}
                                                    In{" "}
                                                    <a href="#">Development</a>
                                                </div>
                                            </div>
                                            <div className="rbt-card-bottom">
                                                <div className="rbt-price">
                                                    <span className="current-price">
                                                        $60
                                                    </span>
                                                    <span className="off-price">
                                                        $120
                                                    </span>
                                                </div>
                                                <a
                                                    className="rbt-btn-link"
                                                    href="course-details.html"
                                                >
                                                    Learn More
                                                    <i className="feather-arrow-right" />
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div> */}
                                {/* End Single Card  */}
                            </div>
                            <div className="row">
                                {!loading && results.meta.total > 0 ? (
                                    <Pagination
                                        meta={results.meta}
                                        links={results.links}
                                    />
                                ) : (
                                    <div className="col-12 mt-4">
                                        <NoData
                                            message="Tidak ada hasil yang ditemukan"
                                            button={false}
                                        />
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

Search.layout = (page) => (
    <App children={page} title={"Pelajari apa yang anda inginkan"} />
);
export default Search;
