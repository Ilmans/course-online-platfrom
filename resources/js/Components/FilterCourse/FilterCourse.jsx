import { Link, router, usePage } from "@inertiajs/react";
import React, { useEffect, useState } from "react";
import FilterSection from "../FilterSection";
import FilterByLevels from "./FilterByLevels";
import FilterByPrices from "./FilterByPrices";
import Rating from "./Rating";

function FilterCourse({
    categories,
    subcategorie,
    setSaveFilters,
    saveFilters,
    rating,
    loading,
    prices
    ,levels
}) {
    const [kw, setKw] = useState("");
    const [showAll, setShowAll] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState(
        saveFilters.category
    );
    const [checkedSubCategories, setCheckedSubCategories] = useState(
        saveFilters.subcategorie ? saveFilters.subcategorie.split(",") : []
    );

    const handleCheckCategory = (e) => {
        let newSelectedCategory = selectedCategory;
        if (e.target.checked) {
            newSelectedCategory = e.target.value;
        } else {
            newSelectedCategory = "";
        }
        setSelectedCategory((prev) => (prev = newSelectedCategory));
        setCheckedSubCategories((prev) => (prev = []));
        setSaveFilters((prev) => {
            return {
                ...prev,
                category: newSelectedCategory,
                subcategorie: null,
                page: null,
            };
        });
    };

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
            return { ...prev, subcategorie: newCheckedSubCategories.join(",") , page: null};
        });
    };

    const onSearchClick = (e) => {
        e.preventDefault();
        if (kw) {
          router.visit(route('courses.search', {kw: kw,}));
        }
    };
    return (
        <aside className="rbt-sidebar-widget-wrapper">
            {loading && (
                <div
                    style={{
                        position: "absolute",
                        display: "flex",
                        top: "0",
                        left: "0",
                        width: "100%",
                        height: "100%",
                        zIndex: "999",
                        backgroundColor: "rgba(0,0,0,0.2)",
                    }}
                >
                    <i
                        className="spinner-border"
                        style={{
                            position: "absolute",
                            top: "20%",
                            left: "20%",
                            color: "#fff",
                            fontWeight: "50px",
                            width: "15rem",
                            height: "15rem",
                        }}
                    />
                </div>
            )}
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
                        href={route("courses.search")}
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
                    <div className="showfilterbutton">
                        Show Filter
                    </div>

                </div>
            </div>
            <div className="mobile-section-filter ">
                {/* Start Widget Area  */}

                {/* End Widget Area  */}
                {/* Start Filter by category  */}

                <FilterSection title={"Categories"}>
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
                                    checked={selectedCategory == category.id}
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
                </FilterSection>
                {/* end filter by category */}
                <div
                    className={`rbt-single-widget rbt-widget-categories ${
                        subcategorie.length > 5 && !showAll
                            ? "has-show-more"
                            : ""
                    }`}
                >
                    <div className="inner">
                        <h4 className="rbt-widget-title">Terkait</h4>
                        <ul
                            className={`rbt-sidebar-list-wrapper categories-list-check ${
                                subcategorie.length > 5 && !showAll
                                    ? "has-show-more-inner-content"
                                    : ""
                            }`}
                        >
                            {subcategorie.map((category, i) => (
                                <li key={i} className="rbt-check-group">
                                    <input
                                        id={category.id}
                                        type="checkbox"
                                        checked={checkedSubCategories.includes(
                                            category.id.toString()
                                        )}
                                        onChange={handleCheckSubcategories}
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
    );
}

export default FilterCourse;
