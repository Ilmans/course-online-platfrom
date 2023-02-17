import { Link } from "@inertiajs/react";
import React from "react";
import { __ } from "../../Libs/Lang";

function UserNavMenu({ user }) {
    return (
        <div className="rbt-user-menu-list-wrapper ">
            <div className="inner">
                <div className="rbt-admin-profile">
                    <div className="admin-thumbnail">
                        <img src={user.image} alt="User Images" />
                    </div>
                    <div className="admin-info">
                        <span className="name">{user.name}</span>
                        <a
                            className="rbt-btn-link color-primary"
                            href={route("user.show", user.username)}
                        >
                            View Profile
                        </a>
                    </div>
                </div>
                <ul className="user-list-wrapper">
                    <li>
                        <Link href={route("student.courses")}>
                            <i className="feather-shopping-bag" />
                            <span>{__("Kelas Saya")}</span>
                        </Link>
                    </li>
                    <li>
                        <Link href={route("student.wishlists")}>
                            <i className="feather-heart" />
                            <span>{__("Daftar Keinginan")}</span>
                        </Link>
                    </li>

                    <li>
                        <Link href={route("student.order.histories")}>
                            <i className="feather-clock" />
                            <span>{__("Riwayat Transaksi")}</span>
                        </Link>
                    </li>
                </ul>
                <hr className="mt--10 mb--10" />
                {/* <ul className="user-list-wrapper">
                    <li>
                        <a href="#">
                            <i className="feather-book-open" />
                            <span>Getting Started</span>
                        </a>
                    </li>
                </ul> */}
                <hr className="mt--10 mb--10" />
                <ul className="user-list-wrapper">
                    <li>
                        <Link href={route("user.settings")}>
                            <i className="feather-settings" />
                            <span>{__("Pengaturan")}</span>
                        </Link>
                    </li>
                    <li>
                        <a href="">
                            <Link
                                className="btn"
                                as="button"
                                method="post"
                                href={route("logout")}
                            >
                                <i className="feather-log-out" />
                                <span>Logout</span>
                            </Link>
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    );
}

export default UserNavMenu;
