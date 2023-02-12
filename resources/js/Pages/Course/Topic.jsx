import React, { useEffect, useState } from "react";
import App from "../../Layouts/App";
import HeadSeo from "../../Components/HeadSeo";
import Slider from "react-slick";
import SingleCourse from "../../Components/SingleCourse";
import FilterCourse from "../../Components/FilterCourse/FilterCourse";
import { __ } from "../../Libs/Lang";
import useLoading from "../../Hooks/UseLoading";
import CourseLoad from "../../Components/CourseLoad";
import { router } from "@inertiajs/react";
import Pagination from "../../Components/Pagination";
function Topic({
    category,
    filters,
    subcategories,
    results,
    rating,
    prices,
    popularr,
    levels,
}) {
    const [saveFilters, setSaveFilters] = useState(filters);

    // const [subcategories, setSubCategories] = useState([]);
    // const [results, setResults] = useState([]);
    // const [rating, setRating] = useState([]);
    // const [prices, setPrices] = useState([]);
    // const [levels, setLevels] = useState([]);
    // const [popular, setPopular] = useState([]);

    // end variable for set the props (partial reloads)
    // loading
    const isloading = useLoading(false);
    const [loading, setLoading] = useState(false);

    const filter = (data) => {
        setLoading(true);
        router.reload({
            only: [
                "results",
                "subcategories",
                "rating",
                "rating",
                "categories",
                "prices",
                "levels",
                "popularr",
            ],
            replace: true,
            data: data,
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                setLoading(false);
            },
        });
    };

    useEffect(() => {
        filter();
    }, []);

    // if savefilters change
    useEffect(() => {
        filter(saveFilters);
    }, [saveFilters]);
    return (
        <>
            <HeadSeo title={"All Courses"} />
            <div>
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
                                                <a href="index.html">Topik</a>
                                            </li>
                                            <li>
                                                <div className="icon-right">
                                                    <i className="feather-chevron-right" />
                                                </div>
                                            </li>
                                            <li className="rbt-breadcrumb-item active">
                                                {category.name}
                                            </li>
                                        </ul>
                                        {/* End Breadcrumb Area  */}
                                        <div className=" title-wrapper">
                                            <h1 className="title mb--0">
                                                {category.name}
                                            </h1>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="rbt-section-overlayping-top rbt-section-gapBottom">
                    <div className="container">
                        <h5 className="title">
                            Popular Kursus di {category.name}
                        </h5>
                        {/* Start Card Area */}
                        <div className="row">
                            {loading ? (
                                <CourseLoad count={4} />
                            ) : (
                                <div className="col-lg-12">
                                    <div
                                        className="tab-content mt--60"
                                        id="rbt-myTabContent"
                                    >
                                        <div
                                            className="tab-pane fade show active"
                                            id="all"
                                            role="tabpanel"
                                            aria-labelledby="all"
                                        >
                                            <>
                                                <Slider
                                                    dots={true}
                                                    className="rbt-course-slider rbt-course-slider-1"
                                                    infinite={false}
                                                    accessibility={true}
                                                    centerPadding={0}
                                                    cssEase="linear"
                                                    arrows={true}
                                                    slidesToShow={4}
                                                    responsive={[
                                                        {
                                                            breakpoint: 1024,
                                                            settings: {
                                                                slidesToShow: 4,
                                                                slidesToScroll: 3,
                                                                infinite: true,
                                                                dots: true,
                                                            },
                                                        },
                                                        {
                                                            breakpoint: 700,
                                                            settings: {
                                                                slidesToShow: 1,
                                                                slidesToScroll: 1,
                                                            },
                                                        },
                                                        {
                                                            breakpoint: 480,
                                                            settings: {
                                                                slidesToShow: 2,
                                                                slidesToScroll: 1,
                                                            },
                                                        },
                                                    ]}
                                                >
                                                    {popularr.data.map(
                                                        (course, index) => (
                                                            <SingleCourse
                                                                className={
                                                                    "m-4"
                                                                }
                                                                course={course}
                                                                key={index}
                                                            />
                                                        )
                                                    )}
                                                </Slider>
                                            </>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="row mt-4"></div>
                    </div>
                </div>
                <div
                    className="rbt-section-overlayping-top rbt-section-gapBottom mt-4"
                    id="filtercourse"
                >
                    <div className="container">
                        <h5 className="title">
                            Semua Kursus di {category.name}
                        </h5>
                    </div>
                    <div className="container">
                        <div
                            // onChange={sortBy}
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
                        <div className="row row--30 gy-5" id="filtercourses">
                            <div className="col-lg-3 order-1 order-lg-1">
                                <FilterCourse
                                    rute={route("courses.topic", category.slug)}
                                    setSaveFilters={setSaveFilters}
                                    saveFilters={saveFilters}
                                    subcategories={subcategories}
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
                                                    responsive={"course-grid-3"}
                                                    course={course}
                                                />
                                            ))}
                                        </>
                                    )}
                                </div>
                                <div className="row">
                                    {!loading && results.meta.total > 0 ? (
                                        <Pagination
                                            preservedState={true}
                                            preserverScroll={true}
                                            meta={results.meta}
                                            links={results.links}
                                            onSuccess={() => {
                                                let filtercourses =
                                                    document.getElementById(
                                                        "filtercourses"
                                                    );
                                                filtercourses.scrollIntoView({
                                                    behavior: "smooth",
                                                    block: "start",
                                                    inline: "nearest",
                                                });
                                            }}
                                        />
                                    ) : (
                                        <div className="col-12 mt-4">
                                            <div className="alert alert-warning">
                                                Tidak ada data
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

Topic.layout = (page) => <App children={page} />;
export default Topic;
