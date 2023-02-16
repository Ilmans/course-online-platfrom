import React, { useEffect, useState } from "react";
import App from "../../Layouts/App";
import HeadSeo from "../../Components/HeadSeo";
import Slider from "react-slick";
import SingleCourse from "../../Components/SingleCourse";
import FilterCourse from "../../Components/FilterCourse/FilterCourse";
import { __ } from "../../Libs/Lang";
import CourseLoad from "../../Components/CourseLoad";
import { router } from "@inertiajs/react";

function Topic({ category, filters, popularr, datac }) {
    const [saveFilters, setSaveFilters] = useState(filters);
    const [courses, setCourses] = useState([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);

    const filter = (data, only, replace = false) => {
        router.reload({
            only: only,
            data: data,
            replace: replace,
            onSuccess: ({ props }) => {
                if (props.datac != undefined) {
                    setCourses(props.datac.results.data);
                }

                setLoading(false);
            },
        });
    };

    useEffect(() => {

        setTimeout(() => {
            if (
                (datac == undefined,
                popularr == undefined,
                filters == undefined)
            ) {
                filter({}, ["popularr", "subcategories", "filters", "datac"]);
            }
        }, 0);
    }, []);

    useEffect(() => {
        setPage(1);
        setLoading(true);
        filter(saveFilters, ["datac", "filters"], true);
    }, [saveFilters]);

    // // handle scroll if to filter area
    // useEffect(() => {
    //     const filterAreaElement =
    //         window.document.getElementById("filtercourse");
    //     const handleScroll = () => {
    //         if (window.scrollY >= filterAreaElement.offsetTop) {
    //             filter({}, ["datac"]);
    //         }
    //     };
    //     window.addEventListener("scroll", handleScroll);

    //     return () => {
    //         window.removeEventListener("scroll", handleScroll);
    //     }
    // }, []);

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

                <div
                    id="filtercourse"
                    className="rbt-section-overlayping-top rbt-section-gapBottom"
                >
                    <div className="container">
                        <h5 className="title">
                            Popular Kursus di {category.name}
                        </h5>
                        {/* Start Card Area */}
                        <div className="row">
                            {popularr == undefined ? (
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
                                                                slidesToScroll: 1,
                                                                infinite: true,
                                                                dots: true,
                                                            },
                                                        },

                                                        // tablet
                                                        {
                                                            breakpoint: 768,
                                                            settings: {
                                                                slidesToShow: 2,
                                                                slidesToScroll: 1,
                                                            },
                                                        },
                                                        {
                                                            breakpoint: 480,
                                                            settings: {
                                                                slidesToShow: 1,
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
                <div className="rbt-section-overlayping-top rbt-section-gapBottom mt-4">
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
                                {datac !== undefined && (
                                    <FilterCourse
                                        rute={route(
                                            "courses.topic",
                                            category.slug
                                        )}
                                        setSaveFilters={setSaveFilters}
                                        saveFilters={saveFilters}
                                        subcategories={datac.subcategories}
                                        rating={datac.rating}
                                        loading={loading}
                                        prices={datac.prices}
                                        levels={datac.levels}
                                    />
                                )}
                            </div>
                            <div className="col-lg-9 order-1 order-lg-2">
                                <div className="rbt-course-grid-column">
                                    {loading || datac == undefined ? (
                                        <>
                                            <CourseLoad
                                                count={3}
                                                responsive="course-grid-3"
                                            />
                                        </>
                                    ) : (
                                        <>
                                            {courses.map((course, i) => (
                                                <SingleCourse
                                                    responsive={"course-grid-3"}
                                                    course={course}
                                                />
                                            ))}
                                        </>
                                    )}
                                </div>
                                <div className="row">
                                    {datac !== undefined && (
                                        <>
                                            {/* load more button if still exiss page */}
                                            {page <
                                            datac.results.meta.last_page ? (
                                                <div className="col-12 d-flex justify-content-center mt-4">
                                                    <button
                                                        className="btn btn-primary btn-block"
                                                        onClick={() => {
                                                            const oldcourses = [
                                                                ...courses,
                                                            ];
                                                            const nextpage =
                                                                datac.results
                                                                    .meta
                                                                    .current_page +
                                                                1;
                                                            router.reload({
                                                                only: ["datac"],
                                                                data: {
                                                                    page: nextpage,
                                                                },
                                                                preserveScroll: true,
                                                                preserveState: true,
                                                                onSuccess: ({
                                                                    props,
                                                                }) => {
                                                                    setPage(
                                                                        nextpage
                                                                    );
                                                                    let newcourses =
                                                                        [
                                                                            ...oldcourses,
                                                                            ...props
                                                                                .datac
                                                                                .results
                                                                                .data,
                                                                        ];
                                                                    setCourses(
                                                                        newcourses
                                                                    );
                                                                },
                                                            });
                                                        }}
                                                    >
                                                        {__("Load More")}
                                                    </button>
                                                </div>
                                            ) : (
                                                ""
                                            )}
                                        </>
                                        // <>
                                        //     {datac.results.meta.total > 0 ? (
                                        //         <Pagination
                                        //             meta={datac.results.meta}
                                        //             links={datac.results.links}
                                        //             useHref={false}
                                        //             onSuccess={() => {
                                        //                 let filtercourses =
                                        //                     document.getElementById(
                                        //                         "filtercourses"
                                        //                     );
                                        //                 filtercourses.scrollIntoView(
                                        //                     {
                                        //                         behavior:
                                        //                             "smooth",
                                        //                     }
                                        //                 );
                                        //             }}
                                        //         />
                                        //     ) : (
                                        //         <div className="col-12 mt-4">
                                        //             <NoData />
                                        //         </div>
                                        //     )}
                                        // </>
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
