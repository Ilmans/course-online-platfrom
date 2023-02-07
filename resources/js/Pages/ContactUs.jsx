import { usePage } from "@inertiajs/react";
import React from "react";
import HeadSeo from "../Components/HeadSeo";
import App from "../Layouts/App";
import { __ } from "../Libs/Lang";
function ContactUs() {
    const { config } = usePage().props;
    return (
        <>
            <HeadSeo title={__("Kontak Kami")} />
            <div className="rbt-conatct-area bg-gradient-11 rbt-section-gap">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="section-title text-center mb--60">
                                <span className="subtitle bg-secondary-opacity">
                                    {__("Kontak Kami")}
                                </span>
                                <h2 className="title">
                                    {__("Kami senang untuk membantu Anda")}
                                </h2>
                            </div>
                        </div>
                    </div>
                    <div className="row g-5">
                        <div
                            className="col-lg-4 col-md-6 col-sm-6 col-12 sal-animate"
                            data-sal="slide-up"
                            data-sal-delay={150}
                            data-sal-duration={800}
                        >
                            <div className="rbt-address">
                                <div className="icon">
                                    <i className="feather-headphones" />
                                </div>
                                <div className="inner">
                                    <h4 className="title">
                                        Contact Phone Number
                                    </h4>
                                    <p>
                                        <a href="#">{config.site_phone}</a>
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div
                            className="col-lg-4 col-md-6 col-sm-6 col-12 sal-animate"
                            data-sal="slide-up"
                            data-sal-delay={200}
                            data-sal-duration={800}
                        >
                            <div className="rbt-address">
                                <div className="icon">
                                    <i className="feather-mail" />
                                </div>
                                <div className="inner">
                                    <h4 className="title">Our Email Address</h4>
                                    <p>
                                        <a href={`mailto:${config.site_email}`}>
                                            {config.site_email}
                                        </a>
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div
                            className="col-lg-4 col-md-6 col-sm-6 col-12 sal-animate"
                            data-sal="slide-up"
                            data-sal-delay={250}
                            data-sal-duration={800}
                        >
                            <div className="rbt-address">
                                <div className="icon">
                                    <i className="feather-map-pin" />
                                </div>
                                <div className="inner">
                                    <h4 className="title">Our Location</h4>
                                    <p>{config.site_address}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="rbt-contact-address">
                <div className="container">
                    <div className="row g-5">
                        <div className="col-lg-6">
                            <div className="thumbnail">
                                <img
                                    className="w-100 radius-6"
                                    src="https://buildwithangga.com/themes/front/images/ill_contactus.svg"
                                    alt="Contact Images"
                                />
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="rbt-contact-form contact-form-style-1 max-width-auto">
                                <div className="section-title text-start">
                                    <span className="subtitle bg-primary-opacity">
                                        EDUCATION FOR EVERYONE
                                    </span>
                                </div>
                                <h3 className="title">
                                    Get a Free Course You Can Contact With Me
                                </h3>
                                <form
                                    id="contact-form"
                                    method="POST"
                                    action="mail.php"
                                    className="rainbow-dynamic-form max-width-auto"
                                >
                                    <div className="form-group">
                                        <input
                                            name="contact-name"
                                            id="contact-name"
                                            type="text"
                                        />
                                        <label>Name</label>
                                        <span className="focus-border" />
                                    </div>
                                    <div className="form-group">
                                        <input
                                            name="contact-phone"
                                            type="email"
                                        />
                                        <label>Email</label>
                                        <span className="focus-border" />
                                    </div>
                                    <div className="form-group">
                                        <input
                                            type="text"
                                            id="subject"
                                            name="subject"
                                        />
                                        <label>Your Subject</label>
                                        <span className="focus-border" />
                                    </div>
                                    <div className="form-group">
                                        <textarea
                                            name="contact-message"
                                            id="contact-message"
                                            defaultValue={""}
                                        />
                                        <label>Message</label>
                                        <span className="focus-border" />
                                    </div>
                                    <div className="form-submit-group">
                                        <button
                                            name="submit"
                                            type="submit"
                                            id="submit"
                                            className="rbt-btn btn-md btn-gradient hover-icon-reverse w-100"
                                        >
                                            <span className="icon-reverse-wrapper">
                                                <span className="btn-text">
                                                    GET IT NOW
                                                </span>
                                                <span className="btn-icon">
                                                    <i className="feather-arrow-right" />
                                                </span>
                                                <span className="btn-icon">
                                                    <i className="feather-arrow-right" />
                                                </span>
                                            </span>
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

ContactUs.layout = (page) => <App children={page} />;
export default ContactUs;
