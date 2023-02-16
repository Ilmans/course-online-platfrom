import { router, usePage } from "@inertiajs/react";
import React from "react";

function Header({ sidebarToggled, setSidebarToggled }) {
    const { user } = usePage().props;
    return (
        <header className="top-header">
            <nav className="navbar navbar-expand gap-3 align-items-center">
                <div
                    onClick={() => {
                        setSidebarToggled(!sidebarToggled);
                    }}
                    className="mobile-toggle-icon fs-3"
                >
                    <i className="bi bi-list" />
                </div>
                <form className="searchbar">
                    <div className="position-absolute top-50 translate-middle-y search-icon ms-3">
                        <i className="bi bi-search" />
                    </div>
                    <input
                        readOnly
                        className="form-control"
                        type="text"
                        placeholder="Type here to search"
                    />
                    <div className="position-absolute top-50 translate-middle-y search-close-icon">
                        <i className="bi bi-x-lg" />
                    </div>
                </form>
                <div className="top-navbar-right ms-auto">
                    <ul className="navbar-nav align-items-center">
                        <li className="nav-item search-toggle-icon">
                            <a className="nav-link" href="#">
                                <div className>
                                    <i className="bi bi-search" />
                                </div>
                            </a>
                        </li>

                        {/* <li className="nav-item dropdown dropdown-large">
                            <a
                                className="nav-link dropdown-toggle dropdown-toggle-nocaret"
                                href="#"
                                data-bs-toggle="dropdown"
                            >
                                <div className="messages">
                                    <span className="notify-badge">5</span>
                                    <i className="bi bi-chat-right-fill" />
                                </div>
                            </a>
                            <div className="dropdown-menu dropdown-menu-end p-0">
                                <div className="p-2 border-bottom m-2">
                                    <h5 className="h5 mb-0">Messages</h5>
                                </div>
                                <div className="header-message-list p-2">
                                    <a className="dropdown-item" href="#">
                                        <div className="d-flex align-items-center">
                                            <img
                                                src="assets/images/avatars/avatar-1.png"
                                                alt=""
                                                className="rounded-circle"
                                                width={50}
                                                height={50}
                                            />
                                            <div className="ms-3 flex-grow-1">
                                                <h6 className="mb-0 dropdown-msg-user">
                                                    Amelio Joly{" "}
                                                    <span className="msg-time float-end text-secondary">
                                                        1 m
                                                    </span>
                                                </h6>
                                                <small className="mb-0 dropdown-msg-text text-secondary d-flex align-items-center">
                                                    The standard chunk of
                                                    lorem...
                                                </small>
                                            </div>
                                        </div>
                                    </a>
                                    <a className="dropdown-item" href="#">
                                        <div className="d-flex align-items-center">
                                            <img
                                                src="assets/images/avatars/avatar-2.png"
                                                alt=""
                                                className="rounded-circle"
                                                width={50}
                                                height={50}
                                            />
                                            <div className="ms-3 flex-grow-1">
                                                <h6 className="mb-0 dropdown-msg-user">
                                                    Althea Cabardo{" "}
                                                    <span className="msg-time float-end text-secondary">
                                                        7 m
                                                    </span>
                                                </h6>
                                                <small className="mb-0 dropdown-msg-text text-secondary d-flex align-items-center">
                                                    Many desktop publishing
                                                </small>
                                            </div>
                                        </div>
                                    </a>
                                    <a className="dropdown-item" href="#">
                                        <div className="d-flex align-items-center">
                                            <img
                                                src="assets/images/avatars/avatar-3.png"
                                                alt=""
                                                className="rounded-circle"
                                                width={50}
                                                height={50}
                                            />
                                            <div className="ms-3 flex-grow-1">
                                                <h6 className="mb-0 dropdown-msg-user">
                                                    Katherine Pechon{" "}
                                                    <span className="msg-time float-end text-secondary">
                                                        2 h
                                                    </span>
                                                </h6>
                                                <small className="mb-0 dropdown-msg-text text-secondary d-flex align-items-center">
                                                    Making this the first true
                                                </small>
                                            </div>
                                        </div>
                                    </a>
                                    <a className="dropdown-item" href="#">
                                        <div className="d-flex align-items-center">
                                            <img
                                                src="assets/images/avatars/avatar-4.png"
                                                alt=""
                                                className="rounded-circle"
                                                width={50}
                                                height={50}
                                            />
                                            <div className="ms-3 flex-grow-1">
                                                <h6 className="mb-0 dropdown-msg-user">
                                                    Peter Costanzo{" "}
                                                    <span className="msg-time float-end text-secondary">
                                                        3 h
                                                    </span>
                                                </h6>
                                                <small className="mb-0 dropdown-msg-text text-secondary d-flex align-items-center">
                                                    It was popularised in the
                                                    1960
                                                </small>
                                            </div>
                                        </div>
                                    </a>
                                    <a className="dropdown-item" href="#">
                                        <div className="d-flex align-items-center">
                                            <img
                                                src="assets/images/avatars/avatar-5.png"
                                                alt=""
                                                className="rounded-circle"
                                                width={50}
                                                height={50}
                                            />
                                            <div className="ms-3 flex-grow-1">
                                                <h6 className="mb-0 dropdown-msg-user">
                                                    Thomas Wheeler{" "}
                                                    <span className="msg-time float-end text-secondary">
                                                        1 d
                                                    </span>
                                                </h6>
                                                <small className="mb-0 dropdown-msg-text text-secondary d-flex align-items-center">
                                                    If you are going to use a
                                                    passage
                                                </small>
                                            </div>
                                        </div>
                                    </a>
                                    <a className="dropdown-item" href="#">
                                        <div className="d-flex align-items-center">
                                            <img
                                                src="assets/images/avatars/avatar-6.png"
                                                alt=""
                                                className="rounded-circle"
                                                width={50}
                                                height={50}
                                            />
                                            <div className="ms-3 flex-grow-1">
                                                <h6 className="mb-0 dropdown-msg-user">
                                                    Johnny Seitz{" "}
                                                    <span className="msg-time float-end text-secondary">
                                                        2 w
                                                    </span>
                                                </h6>
                                                <small className="mb-0 dropdown-msg-text text-secondary d-flex align-items-center">
                                                    All the Lorem Ipsum
                                                    generators
                                                </small>
                                            </div>
                                        </div>
                                    </a>
                                    <a className="dropdown-item" href="#">
                                        <div className="d-flex align-items-center">
                                            <img
                                                src="assets/images/avatars/avatar-1.png"
                                                alt=""
                                                className="rounded-circle"
                                                width={50}
                                                height={50}
                                            />
                                            <div className="ms-3 flex-grow-1">
                                                <h6 className="mb-0 dropdown-msg-user">
                                                    Amelio Joly{" "}
                                                    <span className="msg-time float-end text-secondary">
                                                        1 m
                                                    </span>
                                                </h6>
                                                <small className="mb-0 dropdown-msg-text text-secondary d-flex align-items-center">
                                                    The standard chunk of
                                                    lorem...
                                                </small>
                                            </div>
                                        </div>
                                    </a>
                                    <a className="dropdown-item" href="#">
                                        <div className="d-flex align-items-center">
                                            <img
                                                src="assets/images/avatars/avatar-2.png"
                                                alt=""
                                                className="rounded-circle"
                                                width={50}
                                                height={50}
                                            />
                                            <div className="ms-3 flex-grow-1">
                                                <h6 className="mb-0 dropdown-msg-user">
                                                    Althea Cabardo{" "}
                                                    <span className="msg-time float-end text-secondary">
                                                        7 m
                                                    </span>
                                                </h6>
                                                <small className="mb-0 dropdown-msg-text text-secondary d-flex align-items-center">
                                                    Many desktop publishing
                                                </small>
                                            </div>
                                        </div>
                                    </a>
                                    <a className="dropdown-item" href="#">
                                        <div className="d-flex align-items-center">
                                            <img
                                                src="assets/images/avatars/avatar-3.png"
                                                alt=""
                                                className="rounded-circle"
                                                width={50}
                                                height={50}
                                            />
                                            <div className="ms-3 flex-grow-1">
                                                <h6 className="mb-0 dropdown-msg-user">
                                                    Katherine Pechon{" "}
                                                    <span className="msg-time float-end text-secondary">
                                                        2 h
                                                    </span>
                                                </h6>
                                                <small className="mb-0 dropdown-msg-text text-secondary d-flex align-items-center">
                                                    Making this the first true
                                                </small>
                                            </div>
                                        </div>
                                    </a>
                                </div>
                                <div className="p-2">
                                    <div>
                                        <hr className="dropdown-divider" />
                                    </div>
                                    <a className="dropdown-item" href="#">
                                        <div className="text-center">
                                            View All Messages
                                        </div>
                                    </a>
                                </div>
                            </div>
                        </li> */}
                        <li className="nav-item dropdown dropdown-large">
                            <a
                                className="nav-link dropdown-toggle dropdown-toggle-nocaret"
                                href="#"
                                data-bs-toggle="dropdown"
                            >
                                <div className="notifications">
                                    {/* <span className="notify-badge">8</span> */}
                                    <i className="bi bi-bell-fill" />
                                </div>
                            </a>
                            {/* <div className="dropdown-menu dropdown-menu-end p-0">
                                <div className="p-2 border-bottom m-2">
                                    <h5 className="h5 mb-0">Notifications</h5>
                                </div>
                                <div className="header-notifications-list p-2">
                                    <a className="dropdown-item" href="#">
                                        <div className="d-flex align-items-center">
                                            <div className="notification-box bg-light-primary text-primary">
                                                <i className="bi bi-basket2-fill" />
                                            </div>
                                            <div className="ms-3 flex-grow-1">
                                                <h6 className="mb-0 dropdown-msg-user">
                                                    New Orders{" "}
                                                    <span className="msg-time float-end text-secondary">
                                                        1 m
                                                    </span>
                                                </h6>
                                                <small className="mb-0 dropdown-msg-text text-secondary d-flex align-items-center">
                                                    You have recived new orders
                                                </small>
                                            </div>
                                        </div>
                                    </a>

                                    <div className="d-flex align-items-center">
                                        <div className="notification-box bg-light-bronze text-bronze">
                                            <i className="bi bi-briefcase-fill" />
                                        </div>
                                        <div className="ms-3 flex-grow-1">
                                            <h6 className="mb-0 dropdown-msg-user">
                                                All Documents Uploaded{" "}
                                                <span className="msg-time float-end text-secondary">
                                                    1 mo
                                                </span>
                                            </h6>
                                            <small className="mb-0 dropdown-msg-text text-secondary d-flex align-items-center">
                                                Sussessfully uploaded all files
                                            </small>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-2">
                                    <div>
                                        <hr className="dropdown-divider" />
                                    </div>
                                    <a className="dropdown-item" href="#">
                                        <div className="text-center">
                                            View All Notifications
                                        </div>
                                    </a>
                                </div>
                            </div> */}
                        </li>
                        <li className="nav-item dropdown dropdown-user-setting">
                            <a
                                className="nav-link dropdown-toggle dropdown-toggle-nocaret"
                                href="#"
                                data-bs-toggle="dropdown"
                            >
                                <div className="user-setting d-flex align-items-center">
                                    <img
                                        src={user.image}
                                        className="user-img"
                                        alt=""
                                    />
                                </div>
                            </a>
                            <ul className="dropdown-menu dropdown-menu-end">
                                <li>
                                    <a className="dropdown-item" href="#">
                                        <div className="d-flex align-items-center">
                                            <img
                                                src={user.image}
                                                alt=""
                                                className="rounded-circle"
                                                width={54}
                                                height={54}
                                            />
                                            <div className="ms-3">
                                                <h6 className="mb-0 dropdown-user-name">
                                                    {user.first_name}{" "}
                                                    {user.last_name}
                                                </h6>
                                                <small className="mb-0 dropdown-user-designation text-secondary">
                                                    {user.email}
                                                </small>
                                            </div>
                                        </div>
                                    </a>
                                </li>
                                <li>
                                    <hr className="dropdown-divider" />
                                </li>
                                <li>
                                    <a
                                        className="dropdown-item"
                                        href={route("user.show", user.username)}
                                    >
                                        <div className="d-flex align-items-center">
                                            <div className>
                                                <i className="bi bi-person-fill" />
                                            </div>
                                            <div className="ms-3">
                                                <span>Profile</span>
                                            </div>
                                        </div>
                                    </a>
                                </li>
                                <li>
                                    <a
                                        className="dropdown-item"
                                        href={route("user.settings")}
                                    >
                                        <div className="d-flex align-items-center">
                                            <div className>
                                                <i className="bi bi-gear-fill" />
                                            </div>
                                            <div className="ms-3">
                                                <span>Setting</span>
                                            </div>
                                        </div>
                                    </a>
                                </li>

                                <li>
                                    <hr className="dropdown-divider" />
                                </li>
                                <li>
                                    <button
                                        className="dropdown-item"
                                        onClick={() => {
                                            router.post(route("logout"));
                                        }}
                                    >
                                        <div className="d-flex align-items-center">
                                            <div className>
                                                <i className="bi bi-lock-fill" />
                                            </div>
                                            <div className="ms-3">
                                                <span>Logout</span>
                                            </div>
                                        </div>
                                    </button>
                                </li>
                            </ul>
                        </li>
                    </ul>
                </div>
            </nav>
        </header>
    );
}

export default Header;
