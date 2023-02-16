import { Link, usePage } from "@inertiajs/react";
import React from "react";
import { __ } from "../../Libs/Lang";

function LeftBar() {
    const { user } = usePage().props;
    return (
        <div className="col-lg-3  leftbar">
            {/* Start Dashboard Sidebar  */}
            <div className="rbt-default-sidebar sticky-top rbt-shadow-box rbt-gradient-border d-lg-block">
                <div className="inner">
                    <div className="content-item-content">
                        <div className="rbt-default-sidebar-wrapper">
                            <div className="section-title mb--20">
                                <h6 className="rbt-title-style-2">
                                    Welcome, {user.first_name}
                                </h6>
                            </div>
                            <nav className="mainmenu-nav">
                                <ul className="dashboard-mainmenu rbt-default-sidebar-list">
                                    <li>
                                        <Link
                                            className={`${
                                                route().current() ==
                                                "student.courses"
                                                    ? "active"
                                                    : ""
                                            }`}
                                            href={route("student.courses")}
                                        >
                                            <i className="feather-book-open" />
                                            <span>{__("Daftar Kursus")}</span>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            className={`${
                                                route().current() ==
                                                "student.wishlists"
                                                    ? "active"
                                                    : ""
                                            }`}
                                            href={route("student.wishlists")}
                                        >
                                            <i className="feather-bookmark" />
                                            <span>Wishlist</span>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            className={`${
                                                route().current() ==
                                                "student.reviews"
                                                    ? "active"
                                                    : ""
                                            }`}
                                            href={route("student.reviews")}
                                        >
                                            <i className="feather-star" />
                                            <span>{__("Review Anda")}</span>
                                        </Link>
                                    </li>

                                    <li>
                                        <Link
                                            className={`${
                                                route().current() ==
                                                "student.order.histories"
                                                    ? "active"
                                                    : ""
                                            }`}
                                            href={route(
                                                "student.order.histories"
                                            )}
                                        >
                                            <i className="feather-shopping-bag" />
                                            <span>
                                                {__("Riwayat Transaksi")}
                                            </span>
                                        </Link>
                                    </li>
                                </ul>
                            </nav>
                            <div className="section-title mt--40 mb--20">
                                <h6 className="rbt-title-style-2">User</h6>
                            </div>
                            <nav className="mainmenu-nav">
                                <ul className="dashboard-mainmenu rbt-default-sidebar-list">
                                    <li>
                                        <Link
                                            className={`${
                                                route().current() ==
                                                "user.settings"
                                                    ? "active"
                                                    : ""
                                            }`}
                                            href={route("user.settings")}
                                        >
                                            <i className="feather-settings" />
                                            <span>{__("Pengaturan")}</span>
                                        </Link>
                                    </li>
                                    <li>
                                        <a href="index.html">
                                            <i className="feather-log-out" />
                                            <span>Logout</span>
                                        </a>
                                    </li>
                                </ul>
                            </nav>
                        </div>
                    </div>
                </div>
            </div>
            {/* End Dashboard Sidebar  */}
        </div>
    );
}

export default LeftBar;
