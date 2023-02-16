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
import { __ } from "../Libs/Lang";


const Header = ({ headerTop = true }) => {
    const { categoriesHeader } = usePage().props;
    const [showMobileMenu, setShowMobileMenu] = useState(false);
    const [showMobileCategory, setShowMobileCategory] = useState(false);
    const [showDropdownSearch, setShowDropdownSearch] = useState(false);
    const { user } = usePage().props;

    useEffect(() => {
        setShowDropdownSearch(false);
    }, [route().current()]);

    return (
        <div>
            <header className="rbt-header rbt-header-10 ">
                <div className="rbt-sticky-placeholder" />

                {headerTop && <HeaderTop />}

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
                                                {__("Topik")}
                                            </span>
                                        </div>
                                        <Categories />
                                    </div>
                                </div>
                            </div>
                            <div className="rbt-main-navigation d-none d-xl-block">
                                <Nav />
                            </div>
                            <div className="header-right">
                                {/* Navbar Icons */}
                                <ul className="quick-access">
                                    <li className="access-icon">
                                        <div className="rbt-search-field icon-search-for-desktop">
                                            <div
                                                onClick={() => {
                                                    setShowDropdownSearch(
                                                        (prev) => !prev
                                                    );
                                                }}
                                                className="search-field"
                                            >
                                                <input
                                                    autoFocus
                                                    readOnly
                                                    type="text"
                                                    placeholder="Search Course "
                                                />
                                                <button
                                                    className="rbt-round-btn serach-btn"
                                                    type="submit"
                                                >
                                                    <i className="feather-search"></i>
                                                </button>
                                            </div>
                                        </div>

                                        <Link
                                            onClick={(e) => {
                                                e.preventDefault();

                                                setShowDropdownSearch(
                                                    (prev) => !prev
                                                );
                                            }}
                                            className="search-trigger-active rbt-round-btn icon-search-for-mobile"
                                        >
                                            {showDropdownSearch ? (
                                                <i className="feather-x" />
                                            ) : (
                                                <i className="feather-search" />
                                            )}
                                        </Link>
                                    </li>
                                    <li className="access-icon">
                                        <Link
                                            href={route("student.wishlists")}
                                            className="search-trigger-active rbt-round-btn"
                                        >
                                            {/* love icon */}
                                            <i className="feather-heart" />
                                        </Link>
                                    </li>
                                    {/* mobile menu */}
                                    <li className="access-icon rbt-user-wrapper d-block d-xl-none">
                                        <Link
                                            className="rbt-round-btn"
                                            href={user ? "#" : route("login")}
                                        >
                                            <i className="feather-user" />
                                        </Link>
                                        {user && (
                                            <div
                                                id="mobilemenu"
                                                className="rbt-user-menu-list-wrapper active"
                                            >
                                                <UserNavMenu user={user} />
                                            </div>
                                        )}
                                    </li>
                                    {/* end for mobile */}
                                    {/*  */}
                                    {user ? (
                                        <>
                                            {/* this for desktop  */}
                                            <li className="account-access rbt-user-wrapper d-none d-xl-block">
                                                <Link href="#">
                                                    <i className="feather-user" />
                                                    {user.username}
                                                </Link>

                                                <UserNavMenu user={user} />
                                            </li>

                                            {/* this for mobile */}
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
                                    <a
                                        className="a rbt-btn rbt-marquee-btn marquee-auto btn-border-gradient radius-round btn-sm hover-transform-none"
                                        href={route("courses.search")}
                                    >
                                        <span data-text="Enroll Now">
                                            Enroll Now
                                        </span>
                                    </a>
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
        </div>
    );
};

export default Header;
