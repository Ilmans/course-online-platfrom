import { Link, router, usePage } from "@inertiajs/react";
import React, { useEffect, useState } from "react";
import AbsoluteLoad from "../AbsoluteLoad";
import FilterSection from "../FilterSection";
import FilterByLevels from "./FilterByLevels";
import FilterByPrices from "./FilterByPrices";
import Rating from "./Rating";

function FilterCourse({
    rute,
    subcategories = undefined,
    setSaveFilters,
    saveFilters,
    rating,
    loading,
    prices,
    levels,
}) {


    const [kw, setKw] = useState("");
    const [showAll, setShowAll] = useState(false);
    const [subcategorie, setSubcategorie] = useState(subcategories == undefined ? [] : subcategories);

    const [checkedSubCategories, setCheckedSubCategories] = useState(
        saveFilters.subcategorie ? saveFilters.subcategorie.split(",") : []
    );

    const handleCheckSubcategories = (e) => {
        let newCheckedSubCategories = [...checkedSubCategories];
        if (e.target.checked) {
            newCheckedSubCategories.push(e.target.value);
        } else {
            newCheckedSubCategories = newCheckedSubCategories.filter(
                (item) => item != e.target.value
            );
        }
        setCheckedSubCategories((prev) => (prev = newCheckedSubCategories));
        setSaveFilters((prev) => {
            return {
                ...prev,
                subcategorie: newCheckedSubCategories.join(","),
                page: null,
            };
        });
    };

    const onSearchClick = (e) => {
        e.preventDefault();
        setSaveFilters((prev) => {
            return {
                ...prev,
                kw: kw,
                page: null,
            };
        });
    };

    const [showToggleMobile, setShowToggleMobile] = useState(false);
    return (
        <>
            <div
                onClick={() => {
                    setShowToggleMobile(!showToggleMobile);
                }}
                className="toggle-mobile"
            >
                <div>
                    {/* icon toggle */}
                    <i className="feather-filter" />
                </div>
                <div>
                    <p>Toggle Menu</p>
                </div>
                <div>
                    {showToggleMobile ? (
                        //    arrow up
                        <i className="feather-chevron-up" />
                    ) : (
                        //    arrow down
                        <i className="feather-chevron-down" />
                    )}
                </div>
            </div>
            <aside
                className={`rbt-sidebar-widget-wrapper sidebar-desktop ${
                    showToggleMobile ? "show" : ""
                }`}
            >
                {loading && <AbsoluteLoad />}
                <div className="rbt-single-widget rbt-widget-search ">
                    <div className="inner">
                        <form
                            onSubmit={onSearchClick}
                            className="rbt-search-style-1"
                        >
                            <input
                                onChange={(e) => {
                                    setKw(e.target.value);
                                }}
                                type="text"
                                defaultValue={saveFilters.kw}
                                placeholder="Search Courses"
                            />
                            <button className="search-btn">
                                <i className="feather-search" />
                            </button>
                        </form>
                    </div>
                    <div className="my-4 filter-option">
                        <Link
                            onClick={() => {
                                setSaveFilters((prev) => {
                                    return {
                                        ...prev,
                                        kw: null,
                                        page: null,
                                        subcategorie: null,
                                        levels: null,
                                        prices: null,
                                        rating: null,
                                    };
                                });
                                setCheckedSubCategories([]);
                            }}
                            style={{
                                textDecoration: "none",
                                color: "#001",

                                fontWeight: "bold",
                                fontSize: "12px",
                                marginLeft: "2px",
                                marginTop: "5px",
                            }}
                        >
                            Reset Filter
                        </Link>
                    </div>
                </div>
                <div className="mobile-section-filter ">
                    {/* Start Widget Area  */}

                    {/* End Widget Area  */}
                    {/* Start Filter by category  */}

                    {/* <FilterSection title={"Categories"}>
                        <ul
                            className={`rbt-sidebar-list-wrapper categories-list-check ${
                                categories.length > 5 && !showAll
                                    ? "has-show-more-inner-content"
                                    : ""
                            }`}
                        >
                            {categories.map((category, i) => (
                                <li key={i} className="rbt-check-group">
                                    <input
                                        id={category.id}
                                        type="checkbox"
                                        onChange={handleCheckCategory}
                                        checked={
                                            selectedCategory == category.id
                                        }
                                        value={category.id}
                                        name={category.id}
                                    />
                                    <label htmlFor={category.id}>
                                        {category.name}{" "}
                                        <span className="rbt-lable count">
                                            {category.courses_count}
                                        </span>
                                    </label>
                                </li>
                            ))}
                        </ul>
                    </FilterSection> */}
                    {/* end filter by category */}
                    {subcategories != undefined && (
                        <div
                            className={`rbt-single-widget rbt-widget-categories ${
                                subcategorie.length > 5 && !showAll
                                    ? "has-show-more"
                                    : ""
                            }`}
                        >
                            <div className="inner">
                                <h4 className="rbt-widget-title">
                                    Subkategori
                                </h4>
                                <ul
                                    className={`rbt-sidebar-list-wrapper categories-list-check ${
                                        subcategorie.length > 5 && !showAll
                                            ? "has-show-more-inner-content"
                                            : ""
                                    }`}
                                >
                                    {subcategories.map((category, i) => (
                                        <li key={i} className="rbt-check-group">
                                            <input
                                                id={category.id}
                                                disabled={
                                                    category.courses_count == 0
                                                        ? true
                                                        : false
                                                }
                                                type="checkbox"
                                                checked={checkedSubCategories.includes(
                                                    category.id.toString()
                                                )}
                                                onChange={
                                                    handleCheckSubcategories
                                                }
                                                value={category.id}
                                                name={category.name}
                                            />
                                            <label htmlFor={category.id}>
                                                {category.name}{" "}
                                                <span className="rbt-lable count">
                                                    {category.courses_count}
                                                </span>
                                            </label>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            {subcategorie.length > 5 && (
                                <div
                                    onClick={() => {
                                        setShowAll(!showAll);
                                    }}
                                    className={`rbt-show-more-btn ${
                                        showAll ? "active" : ""
                                    } `}
                                >
                                    {showAll ? "Show Less" : "Show More"}
                                </div>
                            )}
                        </div>
                    )}

                    <Rating
                        rating={rating}
                        saveFilters={saveFilters}
                        setSaveFilters={setSaveFilters}
                    />
                    <FilterByPrices
                        prices={prices}
                        saveFilters={saveFilters}
                        setSaveFilters={setSaveFilters}
                        loading={loading}
                    />
                    <FilterByLevels
                        levels={levels}
                        saveFilters={saveFilters}
                        setSaveFilters={setSaveFilters}
                        loading={loading}
                    />
                </div>
            </aside>
        </>
    );
}

export default FilterCourse;
