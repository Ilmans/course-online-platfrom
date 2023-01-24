import { Link, usePage } from '@inertiajs/react'
import React, { useEffect, useState } from "react";
import route from 'ziggy-js';
import Categories from "../Components/Header/Categories";
import HeaderTop from "../Components/Header/HeaderTop";
import MobileCategory from "../Components/Header/MobileCategory";
import MobileMenu from "../Components/Header/MobileMenu";
import Nav from "../Components/Header/Nav";
import UserNavMenu from "../Components/Header/UserNavMenu";
import Logo from "../Components/Logo";
import SearchDropdown from "../Components/SearchDropdown";
import { __ } from "../Libs/lang";

const Header = () => {
    const { categoriesHeader } = usePage().props;
    const [showMobileMenu, setShowMobileMenu] = useState(false);
    const [showMobileCategory, setShowMobileCategory] = useState(false);
    const [showDropdownSearch, setShowDropdownSearch] = useState(false);
    const { user } = usePage().props;

    
    useEffect(() => {
        setShowDropdownSearch(false);
    }, [route().current()]);

    return (
        <>
            <header className="rbt-header rbt-header-10 ">
                <div className="rbt-sticky-placeholder" />

                <HeaderTop />
                <div className="rbt-header-wrapper header-space-betwween header-sticky">
                    <div className="container-fluid">
                        <div className="mainbar-row rbt-navigation-center align-items-center">
                            <div className="header-left rbt-header-content">
                                <div className="header-info">
                                    <Logo />
                                </div>
                                <div className="header-info">
                                    <div className="rbt-category-menu-wrapper">
                                        <div className="rbt-category-btn rbt-side-offcanvas-activation">
                                            <div
                                                onClick={() => {
                                                    setShowMobileCategory(
                                                        !showMobileCategory
                                                    );
                                                }}
                                                className="rbt-offcanvas-trigger md-size icon"
                                            >
                                                <span className="d-none d-xl-block">
                                                    <i className="feather-grid" />
                                                </span>
                                                <i
                                                    title="Category"
                                                    className="feather-grid d-block d-xl-none"
                                                />
                                            </div>
                                            <span className="category-text d-none d-xl-block">
                                                Alur Belajar
                                            </span>
                                        </div>
                                        <Categories />
                                    </div>
                                </div>
                            </div>
                            <Nav />
                            <div className="header-right">
                                {/* Navbar Icons */}
                                <ul className="quick-access">
                                    <li className="access-icon">
                                        <Link
                                            onClick={(e) => {
                                                e.preventDefault();

                                                setShowDropdownSearch(
                                                    (prev) => !prev
                                                );
                                            }}
                                            className="search-trigger-active rbt-round-btn"
                                        >
                                            {showDropdownSearch ? (
                                                <i className="feather-x" />
                                            ) : (
                                                <i className="feather-search" />
                                            )}
                                        </Link>
                                    </li>

                                    {user ? (
                                        <>
                                            <li className="account-access rbt-user-wrapper d-none d-xl-block">
                                                <Link href="#">
                                                    <i className="feather-user" />
                                                    {user.username}
                                                </Link>

                                                <UserNavMenu user={user} />
                                            </li>
                                            {/* <li className="access-icon rbt-user-wrapper d-block d-xl-none">
                                                <a
                                                    className="rbt-round-btn"
                                                    href="#"
                                                >
                                                    <i className="feather-user" />
                                                </a>
                                                <div
                                                    id="mobilemenu"
                                                    className="rbt-user-menu-list-wrapper "
                                                >
                                                    <div className="inner">
                                                        <div className="rbt-admin-profile">
                                                            <div className="admin-thumbnail">
                                                                <img
                                                                    src="/assets/images/team/avatar.jpg"
                                                                    alt="User Images"
                                                                />
                                                            </div>
                                                            <div className="admin-info">
                                                                <span className="name">
                                                                    Nipa Balis
                                                                </span>
                                                                <a
                                                                    className="rbt-btn-link color-primary"
                                                                    href="profile.html"
                                                                >
                                                                    View Profiles
                                                                </a>
                                                            </div>
                                                        </div>
                                                        <ul className="user-list-wrapper">
                                                            <li>
                                                                <a href="instructor-dashboard.html">
                                                                    <i className="feather-home" />
                                                                    <span>
                                                                        My
                                                                        Dashboard
                                                                    </span>
                                                                </a>
                                                            </li>
                                                            <li>
                                                                <a href="#">
                                                                    <i className="feather-bookmark" />
                                                                    <span>
                                                                        Bookmark
                                                                    </span>
                                                                </a>
                                                            </li>
                                                            <li>
                                                                <a href="instructor-enrolled-courses.html">
                                                                    <i className="feather-shopping-bag" />
                                                                    <span>
                                                                        Enrolled
                                                                        Courses
                                                                    </span>
                                                                </a>
                                                            </li>
                                                            <li>
                                                                <a href="instructor-wishlist.html">
                                                                    <i className="feather-heart" />
                                                                    <span>
                                                                        Wishlist
                                                                    </span>
                                                                </a>
                                                            </li>
                                                            <li>
                                                                <a href="instructor-reviews.html">
                                                                    <i className="feather-star" />
                                                                    <span>
                                                                        Reviews
                                                                    </span>
                                                                </a>
                                                            </li>
                                                            <li>
                                                                <a href="instructor-my-quiz-attempts.html">
                                                                    <i className="feather-list" />
                                                                    <span>
                                                                        My Quiz
                                                                        Attempts
                                                                    </span>
                                                                </a>
                                                            </li>
                                                            <li>
                                                                <a href="instructor-order-history.html">
                                                                    <i className="feather-clock" />
                                                                    <span>
                                                                        Order
                                                                        History
                                                                    </span>
                                                                </a>
                                                            </li>
                                                            <li>
                                                                <a href="instructor-quiz-attempts.html">
                                                                    <i className="feather-message-square" />
                                                                    <span>
                                                                        Question
                                                                        &amp;
                                                                        Answer
                                                                    </span>
                                                                </a>
                                                            </li>
                                                        </ul>
                                                        <hr className="mt--10 mb--10" />
                                                        <ul className="user-list-wrapper">
                                                            <li>
                                                                <a href="#">
                                                                    <i className="feather-book-open" />
                                                                    <span>
                                                                        Getting
                                                                        Started
                                                                    </span>
                                                                </a>
                                                            </li>
                                                        </ul>
                                                        <hr className="mt--10 mb--10" />
                                                        <ul className="user-list-wrapper">
                                                            <li>
                                                                <a href="instructor-settings.html">
                                                                    <i className="feather-settings" />
                                                                    <span>
                                                                        Settings
                                                                    </span>
                                                                </a>
                                                            </li>
                                                            <li>
                                                                <a href="index.html">
                                                                    <i className="feather-log-out" />
                                                                    <span>
                                                                        Logout
                                                                    </span>
                                                                </a>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>
                                            </li> */}
                                        </>
                                    ) : (
                                        <>
                                            <li className="account-access rbt-user-wrapper d-none d-xl-block">
                                                <Link href={route("login")}>
                                                    {/* sign icon not feather-user*/}
                                                    <i className="feather-log-in" />{" "}
                                                    {__("Sign In")}
                                                </Link>
                                            </li>
                                        </>
                                    )}
                                </ul>
                                <div className="rbt-btn-wrapper d-none d-xl-block">
                                    <Link
                                        className="a rbt-btn rbt-marquee-btn marquee-auto btn-border-gradient radius-round btn-sm hover-transform-none"
                                        href="#"
                                    >
                                        <span data-text="Enroll Now">
                                            Enroll Now
                                        </span>
                                    </Link>
                                </div>
                                {/* Start Mobile-Menu-Bar */}
                                <div className="mobile-menu-bar d-block d-xl-none">
                                    <div className="hamberger">
                                        <button
                                            onClick={() =>
                                                setShowMobileMenu(
                                                    !showMobileMenu
                                                )
                                            }
                                            className="hamberger-button rbt-round-btn"
                                        >
                                            <i className="feather-menu" />
                                        </button>
                                    </div>
                                </div>

                                {/* Start Mobile-Menu-Bar */}
                                {/* Start Search Dropdown  */}
                                <SearchDropdown
                                    showDropdownSearch={showDropdownSearch}
                                    setShowDropdownSearch={
                                        setShowDropdownSearch
                                    }
                                />
                                {/* End Search Dropdown  */}
                            </div>
                        </div>
                    </div>
                    >
                </div>
                <MobileCategory
                    show={showMobileCategory}
                    setShow={setShowMobileCategory}
                    categories={categoriesHeader}
                />
            </header>
            <MobileMenu
                showMobileMenu={showMobileMenu}
                setShowMobileMenu={setShowMobileMenu}
            />
        </>
    );
}

export default Header;
