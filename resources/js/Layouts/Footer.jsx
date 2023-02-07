import { Link, usePage } from "@inertiajs/react";
import React from "react";

function Footer() {
    const { config, pages, user } = usePage().props;
    return (
        <>
            {/* Start Footer aera */}
            <footer className="rbt-footer footer-style-1 bg-color-white overflow-hidden">
                <div className="footer-top">
                    <div className="container">
                        <div className="row g-5">
                            <div className="col-lg-4 col-md-6 col-sm-6 col-12">
                                <div className="footer-widget">
                                    <div className="logo">
                                        <a href="index.html">
                                            <img
                                                src="assets/images/logo/logo.png"
                                                alt="Edu-cause"
                                            />
                                        </a>
                                    </div>
                                    <p className="description mt--20">
                                        {config.site_description}
                                    </p>
                                    <ul className="social-icon social-default justify-content-start">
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
                                    <div className="contact-btn mt--30">
                                        <Link
                                            className="rbt-btn hover-icon-reverse btn-border-gradient radius-round"
                                            href={route("contact_us")}
                                        >
                                            <div className="icon-reverse-wrapper">
                                                <span className="btn-text">
                                                    Contact With Us
                                                </span>
                                                <span className="btn-icon">
                                                    <i className="feather-arrow-right" />
                                                </span>
                                                <span className="btn-icon">
                                                    <i className="feather-arrow-right" />
                                                </span>
                                            </div>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-2 col-md-6 col-sm-6 col-12">
                                <div className="footer-widget">
                                    <h5 className="ft-title">Useful Links</h5>
                                    <ul className="ft-link">
                                        {pages.map((p) => (
                                            <li key={p.id}>
                                                <Link
                                                    href={route("page", p.slug)}
                                                >
                                                    {p.title}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                            <div className="col-lg-2 col-md-6 col-sm-6 col-12">
                                <div className="footer-widget">
                                    <h5 className="ft-title">Our Company</h5>
                                    <ul className="ft-link">
                                        <li>
                                            <Link href={route("contact_us")}>
                                                Contact Us
                                            </Link>
                                        </li>
                                        <li>
                                            <a href="become-a-teacher.html">
                                                Become Teacher
                                            </a>
                                        </li>
                                        <li>
                                            <a href="blog.html">Blog</a>
                                        </li>
                                        <li>
                                            <a href="instructor.html">
                                                Instructor
                                            </a>
                                        </li>
                                        <li>
                                            <a href="event-list.html">Events</a>
                                        </li>
                                        <li>
                                            <a href="course-filter-one-toggle.html">
                                                Course
                                            </a>
                                        </li>
                                       
                                    </ul>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-6 col-12">
                                <div className="footer-widget">
                                    <h5 className="ft-title">Kontak</h5>
                                    <ul className="ft-link">
                                        <li>
                                            <span>Phone:</span>{" "}
                                            <a href="#">{config.site_phone}</a>
                                        </li>
                                        <li>
                                            <span>E-mail:</span>{" "}
                                            <a href="mailto:hr@example.com">
                                                {config.site_email}
                                            </a>
                                        </li>
                                        <li>{config.site_address}</li>
                                    </ul>
                                    {/* <form
                                        className="newsletter-form mt--20"
                                        action="#"
                                    >
                                        <h6 className="w-600">Newsletter</h6>
                                        <p className="description">
                                            2000+ Our students are subscribe
                                            Around the World.
                                            <br /> Don’t be shy introduce
                                            yourself!
                                        </p>
                                        <div className="form-group right-icon icon-email mb--20">
                                            <label htmlFor="email">
                                                Enter Your Email Here
                                            </label>
                                            <input id="email" type="email" />
                                        </div>
                                        <div className="form-group mb--0">
                                            <button
                                                className="rbt-btn rbt-switch-btn btn-gradient radius-round btn-sm"
                                                type="submit"
                                            >
                                                <span data-text="Submit Now">
                                                    Submit Now
                                                </span>
                                            </button>
                                        </div>
                                    </form> */}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="rbt-separator-mid">
                    <div className="container">
                        <hr className="rbt-separator m-0" />
                    </div>
                </div>
                {/* Start Copyright Area  */}
                <div className="copyright-area copyright-style-1 ptb--20">
                    <div className="container">
                        <div className="row align-items-center">
                            <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-12 col-12">
                                <p className="rbt-link-hover text-center text-lg-start">
                                    Copyright © 2023{" "}
                                    <a href="https://themeforest.net/user/rbt-themes">
                                        {config.site_name}
                                    </a>{" "}
                                    All Rights Reserved
                                </p>
                            </div>
                            <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-12 col-12">
                                <ul className="copyright-link rbt-link-hover justify-content-center justify-content-lg-end mt_sm--10 mt_md--10">
                                    {pages.map((p) => (
                                        <li key={p.id}>
                                            <Link href={route("page", p.slug)}>
                                                {p.title}
                                            </Link>
                                        </li>
                                    ))}
                                    {!user && (
                                        <li>
                                            <Link href={route("login")}>
                                                Login &amp; Register
                                            </Link>
                                        </li>
                                    )}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                {/* End Copyright Area  */}
            </footer>
            {/* End Footer aera */}
        </>
    );
}

export default Footer;
