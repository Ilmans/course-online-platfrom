import { usePage } from "@inertiajs/react";
import React, { useRef } from "react";
import Logo from "../Logo";
import Nav from "./Nav";

function MobileMenu({ showMobileMenu, setShowMobileMenu }) {
    const { config } = usePage().props;
    // ref for popup menu
    const popupMenuRef = useRef(null);

    return (
        <div
            ref={popupMenuRef}
            className={`popup-mobile-menu  ${showMobileMenu ? "active" : ""}`}
        >
            <div className="inner-wrapper ">
                <div className="inner-top">
                    <div className="content">
                        <Logo />
                        <div className="rbt-btn-close">
                            <button
                                onClick={() => setShowMobileMenu(false)}
                                className="close-button rbt-round-btn"
                            >
                                <i className="feather-x" />
                            </button>
                        </div>
                    </div>
                    <p className="description">{config.site_description}</p>
                    <ul className="navbar-top-left rbt-information-list justify-content-start">
                        <li>
                            <a href="mailto:hello@example.com">
                                <i className="feather-mail" />
                                {config.site_email}
                            </a>
                        </li>
                        <li>
                            <a href="#">
                                <i className="feather-phone" />
                                {config.site_phone}
                            </a>
                        </li>
                    </ul>
                </div>
                <Nav />
                <div className="mobile-menu-bottom">
                    <div className="rbt-btn-wrapper mb--20">
                        <a
                            className="rbt-btn btn-border-gradient radius-round btn-sm hover-transform-none w-100 justify-content-center text-center"
                            href="#"
                        >
                            <span>Enroll Now</span>
                        </a>
                    </div>
                    <div className="social-share-wrapper">
                        <span className="rbt-short-title d-block">
                            Find With Us
                        </span>
                        <ul className="social-icon social-default transparent-with-border justify-content-start mt--20">
                            <li>
                                <a href={config.facebook}>
                                    <i className="feather-facebook" />
                                </a>
                            </li>
                            <li>
                                <a href={config.twitter}>
                                    <i className="feather-twitter" />
                                </a>
                            </li>
                            <li>
                                <a href={config.instagram}>
                                    <i className="feather-instagram" />
                                </a>
                            </li>
                            <li>
                                <a href={config.linkedin}>
                                    <i className="feather-linkedin" />
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MobileMenu;
