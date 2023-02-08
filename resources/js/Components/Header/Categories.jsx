import { Link, usePage } from '@inertiajs/react';
import React, { useEffect, useState } from "react";

function Categories() {
    const { categoriesHeader } = usePage().props;
    const [activeTab, setActiveTab] = useState(0);
    const [activeCategory, setActiveCategory] = useState(0);
    const [subcategories, setSubcategories] = useState([]);

    useEffect(() => {
        if (activeTab != 0) {
            let findindex = categoriesHeader.findIndex(
                (category) => category.id == activeTab
            );
            setSubcategories(categoriesHeader[findindex].children);
            setActiveCategory(categoriesHeader[findindex]);
        }
    }, [activeTab]);

    return (
        <>
            <div className="category-dropdown-menu d-none d-xl-block">
                <div className="category-menu-item">
                    <div className="rbt-vertical-nav">
                        <ul className="rbt-vertical-nav-list-wrapper vertical-nav-menu">
                            {categoriesHeader.map((category, i) => (
                                <li
                                    key={category.id}
                                    className={`vertical-nav-item ${
                                        activeTab == category.id ? "active" : ""
                                    }`}
                                >
                                    <Link
                                        href={route(
                                            "courses.topic",
                                            category.slug
                                        )}
                                        onMouseEnter={() =>
                                            setActiveTab(category.id)
                                        }
                                        onMouseLeave={() => setActiveTab(0)}
                                    >
                                        {category.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="rbt-vertical-nav-content">
                        {/* Start One Item  */}
                        <div
                            className="rbt-vertical-inner tab-content"
                            id="tab1"
                            style={{ display: "block" }}
                        >
                            <div className="">
                                <div className="row ">
                                    <div className="">
                                        <div className="vartical-nav-content-menu  ">
                                            <h3 className="rbt-short-title">
                                                {activeTab != 0 && (
                                                    <>
                                                        {
                                                            categoriesHeader.filter(
                                                                (category) =>
                                                                    category.id ==
                                                                    activeTab
                                                            ).name
                                                        }
                                                    </>
                                                )}
                                            </h3>
                                            <ul className="rbt-vertical-nav-list-wrapper  list-category   ">
                                                {subcategories.map(
                                                    (subcategory, i) => (
                                                        <li
                                                            key={i}
                                                            className="vertical-nav-item "
                                                        >
                                                            <Link
                                                                href={
                                                                    route(
                                                                        "courses.topic",
                                                                        activeCategory.slug
                                                                    ) +
                                                                    `?&subcategorie=${subcategory.id}`
                                                                }
                                                            >
                                                                {
                                                                    subcategory.name
                                                                }
                                                            </Link>
                                                        </li>
                                                    )
                                                )}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* End One Item  */}
                        {/* Start One Item  */}
                    </div>
                </div>
            </div>
        </>
    );
}

export default Categories