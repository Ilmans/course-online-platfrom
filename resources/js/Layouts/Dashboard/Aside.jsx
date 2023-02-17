import { Link, router, usePage } from "@inertiajs/react";
import React, { useEffect } from "react";
import route from "ziggy-js";
import Logo from "../../Components/Logo";
import { __ } from "../../Libs/Lang";
function Aside({
    setSidebarHovered,
    setSidebarToggled,
    sidebarHovered,
    sidebarToggled,
}) {
    const { config } = usePage().props;

    useEffect(() => {
        setSidebarToggled(false)
    },[route().current()])
    return (
        <aside
            onMouseEnter={() => setSidebarHovered(true)}
            onMouseLeave={() => setSidebarHovered(false)}
            className="sidebar-wrapper"
            data-simplebar="true"
        >
            <div className="sidebar-header">
                <div></div>
                <div
                    style={{
                        cursor: "pointer",
                    }}
                    onClick={() => {
                        router.get(route("admin.dashboard"));
                    }}
                >
                    <h4 className="logo-text">{config.site_name}</h4>
                </div>
                <div
                    onClick={() => setSidebarToggled(!sidebarToggled)}
                    className="toggle-icon ms-auto"
                >
                    {" "}
                    <i className="bi bi-list" />
                </div>
            </div>
            {/*navigation*/}
            <ul className="metismenu " id="menu">
                <li
                    className={
                        route().current("admin.dashboard") ? "mm-active" : ""
                    }
                >
                    <Link href={route("admin.dashboard")}>
                        <div className="parent-icon">
                            <i className="bi bi-house-fill" />
                        </div>
                        <div className="menu-title">Dashboard</div>
                    </Link>
                </li>
                <li
                    onClick={(e) => {
                        const ul = e.target.closest("li").querySelector("ul");
                        if (ul) {
                            ul.classList.toggle("d-none");
                        }
                    }}
                >
                    <Link href="javascript:;" className="has-arrow">
                        <div className="parent-icon">
                            <i className="bi  bi-book-half" />
                        </div>
                        <div className="menu-title">{__("Kursus")}</div>
                    </Link>
                    <ul className="d-none">
                        <li
                            className={
                                route().current("admin.courses.categories")
                                    ? "mm-active"
                                    : ""
                            }
                        >
                            {" "}
                            <Link href={route("admin.courses.categories")}>
                                <i className="fa fa-list" />
                                {__("Kategori")}
                            </Link>
                        </li>
                        <li
                            className={
                                route().current("admin.courses")
                                    ? "mm-active"
                                    : ""
                            }
                        >
                            {" "}
                            <Link href={route("admin.courses")}>
                                <i className="fa fa-book" />
                                {__("Semua Kursus")}
                            </Link>
                        </li>
                        <li
                            className={
                                route().current("admin.enrollments")
                                    ? "mm-active"
                                    : ""
                            }
                        >
                            {" "}
                            <Link href={route("admin.enrollments")}>
                                {/* lesson icon */}
                                <i className="fa fa-graduation-cap" />
                                {__("Enrollments")}
                            </Link>
                        </li>
                        <li
                            className={
                                route().current("admin.discounts")
                                    ? "mm-active"
                                    : ""
                            }
                        >
                            {" "}
                            <Link href={route("admin.discounts")}>
                                <i className="fa fa-percent" />
                                {__("Diskon")}
                            </Link>
                        </li>
                    </ul>
                </li>

                <li className="menu-label">{__("Transaksi")}</li>
                <li
                    className={
                        route().current("admin.transactions") ? "mm-active" : ""
                    }
                >
                    <Link href={route("admin.transactions")}>
                        <div className="parent-icon">
                            <i className="bi bi-credit-card-2-front-fill" />
                        </div>
                        <div className="menu-title">
                            {__("Daftar Transaksi")}
                        </div>
                    </Link>
                </li>
                <li
                    className={
                        route().current("admin.reviews") ? "mm-active" : ""
                    }
                >
                    <Link href={route("admin.reviews")}>
                        <div className="parent-icon">
                            <i className="bi bi-star-fill" />
                        </div>
                        <div className="menu-title">{__("Reviews")}</div>
                    </Link>
                </li>
                <li
                    className={
                        route().current("admin.payments") ? "mm-active" : ""
                    }
                >
                    <Link href={route("admin.payments")}>
                        <div className="parent-icon">
                            <i className="fas fa-money-bill-wave" />
                        </div>
                        <div className="menu-title">
                            {__("Pembayaran Manual")}
                        </div>
                    </Link>
                </li>
                <li
                    className={
                        route().current("admin.payouts") ? "mm-active" : ""
                    }
                >
                    <Link href={route("admin.payouts")}>
                        <div className="parent-icon">
                            <i className="bi bi-cash-stack" />
                        </div>
                        <div className="menu-title">
                            {__("Request Penarikan")}
                        </div>
                    </Link>
                </li>
                <li
                    className={
                        route().current("admin.users") ? "mm-active" : ""
                    }
                >
                    <Link href={route("admin.users")}>
                        <div className="parent-icon">
                            {/* users icon */}
                            <i className="bi bi-people-fill" />
                        </div>
                        <div className="menu-title">
                            {__("Daftar Pengguna")}
                        </div>
                    </Link>
                </li>

                <li
                    onClick={(e) => {
                        const ul = e.target.closest("li").querySelector("ul");
                        if (ul) {
                            ul.classList.toggle("d-none");
                        }
                    }}
                >
                    <Link href="#" className="has-arrow">
                        <div className="parent-icon">
                            <i className="fa fa-cog" />
                        </div>
                        <div className="menu-title">{__("Pengaturan")}</div>
                    </Link>
                    <ul
                        className={`${
                            route().current("admin.settings") ||
                            route().current("admin.settings.third_party")
                                ? ""
                                : "d-none"
                        }`}
                    >
                        <li
                            className={
                                route().current("admin.pages")
                                    ? "mm-active"
                                    : ""
                            }
                        >
                            <Link href={route("admin.pages")}>
                                <div className="parent-icon">
                                    {/* user shield icon */}
                                    <i className="fa fa-file" />
                                </div>
                                <div className="menu-title">
                                    {__("Halaman")}
                                </div>
                            </Link>
                        </li>
                        <li
                            className={
                                route().current("admin.settings.third_party")
                                    ? "mm-active"
                                    : ""
                            }
                        >
                            <Link href={route("admin.settings.third_party")}>
                                <div className="parent-icon">
                                    {/* user shield icon */}
                                    <i className="fa fa-user-shield" />
                                </div>
                                <div className="menu-title">
                                    {__("Pihak Ketiga")}
                                </div>
                            </Link>
                        </li>
                        <li
                            className={
                                route().current("admin.settings")
                                    ? "mm-active"
                                    : ""
                            }
                        >
                            <Link href={route("admin.settings")}>
                                <div className="parent-icon">
                                    {/* wrench icon */}
                                    <i className="fa fa-wrench" />
                                </div>
                                <div className="menu-title">
                                    {__("Pengaturan Umum")}
                                </div>
                            </Link>
                        </li>
                    </ul>
                </li>
            </ul>
            {/*end navigation*/}
        </aside>
    );
}

export default Aside;
