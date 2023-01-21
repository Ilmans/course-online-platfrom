import React, { useEffect, useState } from "react";
import FilterCourse from "../../Components/FilterCourse/FilterCourse";
import App from "../../Layouts/App";
import { __ } from "../../Libs/lang";
import SingleCourse from "../../Components/SingleCourse";
import useLoading from "../../Hooks/UseLoading";
import { router } from "@inertiajs/react";
import Skeleton from "react-loading-skeleton";
import Pagination from "../../Components/Pagination";

function Search({ filters }) {
    const [saveFilters, setSaveFilters] = useState(filters);
    // variable for set the props (partial reloads)
    const [categories, setCategories] = useState([]);
    const [subcategorie, setSubCategorie] = useState([]);
    const [results, setResults] = useState([]);
    const [rating, setRating] = useState([]);
    const [prices, setPrices] = useState([]);
    const [levels, setLevels] = useState([]);
    // end variable for set the props (partial reloads)
    // loading
    const isloading = useLoading({ data: results });
    const [loading, setLoading] = useState(isloading);

    const filter = (data) => {
        setLoading(true);
        router.reload({
            only: [
                "results",
                "subcategorie",
                "rating",
                "rating",
                "categories",
                "prices",
                "levels",
            ],
            data: data,
            preserveScroll: true,
            preserveState: true,
            onSuccess: (data) => {
                setResults(data.props.results);
                setSubCategorie(data.props.subcategorie);
                setRating(data.props.rating);
                setCategories(data.props.categories);
                setPrices(data.props.prices);
                setLevels(data.props.levels);
                setLoading(false);
            },
        });
    };
    console.log(results);
    useEffect(() => {
        filter();
       
    }, []);

    // if savefilters change
    useEffect(() => {
        filter(saveFilters);
    }, [saveFilters]);

    return (
        <>
            <div className="rbt-page-banner-wrapper">
                {/* Start Banner BG Image  */}
                <div className="rbt-banner-image" />
                {/* End Banner BG Image  */}
                <div className="rbt-banner-content">
                    {/* Start Banner Content Top  */}
                    <div className="rbt-banner-content-top">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-12">
                                    {/* Start Breadcrumb Area  */}
                                    <ul className="page-list">
                                        <li className="rbt-breadcrumb-item">
                                            <a href="index.html">Home</a>
                                        </li>
                                        <li>
                                            <div className="icon-right">
                                                <i className="feather-chevron-right" />
                                            </div>
                                        </li>
                                        <li className="rbt-breadcrumb-item active">
                                            {__("Semua Kursus")}
                                        </li>
                                    </ul>
                                    {/* End Breadcrumb Area  */}
                                    <div className=" title-wrapper">
                                        <h1 className="title mb--0">
                                            {__("Semua Kursus")}
                                        </h1>
                                        <a href="#" className="rbt-badge-2">
                                            <div className="image">🎉</div>{" "}
                                            IMPROVE YOUR SKILLS
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* End Banner Content Top  */}
                    {/* Start Course Top  */}
                    <div className="rbt-course-top-wrapper mt--40">
                        <div className="container">
                            <div className="row g-5 align-items-center">
                                <div className="col-lg-5 col-md-12">
                                    <div className="rbt-sorting-list d-flex flex-wrap align-items-center">
                                        <div className="rbt-short-item switch-layout-container">
                                            <ul className="course-switch-layout">
                                                {/* <li className="course-switch-item">
                                                    <button
                                                        className="rbt-grid-view active"
                                                        title="Grid Layout"
                                                    >
                                                        <i className="feather-grid" />{" "}
                                                        <span className="text">
                                                            Grid
                                                        </span>
                                                    </button>
                                                </li> */}
                                                <li className="course-switch-item">
                                                    <button
                                                        className="rbt-list-view"
                                                        title="List Layout"
                                                    >
                                                        <i className="feather-list" />{" "}
                                                        <span className="text">
                                                            Filter
                                                        </span>
                                                    </button>
                                                </li>
                                            </ul>
                                        </div>
                                        <div className="rbt-short-item">
                                            {!loading && (
                                                <span className="course-index">
                                                    Showing {results.meta.from}{" "}
                                                    - {results.meta.to} of{" "}
                                                    {results.meta.total} results
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-7 col-md-12">
                                    <div className="rbt-sorting-list d-flex flex-wrap align-items-center justify-content-start justify-content-lg-end">
                                        <div className="rbt-short-item">
                                            <div className="filter-select">
                                                <span className="select-label d-block">
                                                    Short By
                                                </span>
                                                <div className="filter-select rbt-modern-select search-by-category">
                                                    <select data-size={7}>
                                                        <option>Default</option>
                                                        <option>Latest</option>
                                                        <option>
                                                            Popularity
                                                        </option>
                                                        <option>
                                                            Trending
                                                        </option>
                                                        <option>
                                                            Price: low to high
                                                        </option>
                                                        <option>
                                                            Price: high to low
                                                        </option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* End Course Top  */}
                </div>
            </div>

            <div className="rbt-section-overlayping-top rbt-section-gapBottom">
                <div className="container">
                    <div className="row row--30 gy-5">
                        <div className="col-lg-3 order-2 order-lg-1">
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
                                        <div className="course-grid-3">
                                            <div className=" variation-01 rbt-hover">
                                                <div className="rbt-card-img">
                                                    <Skeleton height={300} />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="course-grid-3">
                                            <div className=" variation-01 rbt-hover">
                                                <div className="rbt-card-img">
                                                    <Skeleton height={300} />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="course-grid-3">
                                            <div className=" variation-01 rbt-hover">
                                                <div className="rbt-card-img">
                                                    <Skeleton height={300} />
                                                </div>
                                            </div>
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        {results.data.map((course, i) => (
                                            <>
                                                <SingleCourse
                                                    responsive={"course-grid-3"}
                                                    course={course}
                                                />
                                            </>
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
                                {!loading && (
                                    <Pagination
                                        meta={results.meta}
                                        links={results.links}
                                    />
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
