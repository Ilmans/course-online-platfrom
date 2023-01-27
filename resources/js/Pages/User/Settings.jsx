import React from "react";
import Toaster from "../../Components/Libs/Toaster";
import LiTab from "../../Components/LiTab";
import ProfileForm from "../../Components/User/ProfileForm";
import App from "../../Layouts/App";
import LeftBar from "../../Layouts/Student/LeftBar";

function Settings({ user }) {
    return (
        <>
               <Toaster />
            <div className="rbt-dashboard-area mt-4 t rbt-section-overlayping-top rbt-section-gapBottom">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            {/* Start Dashboard Top  */}

                            {/* End Dashboard Top  */}
                            <div className="row g-5">
                                {/* leftbar */}
                                <LeftBar />
                                {/*  */}

                                <div className="col-lg-9">
                                    <div className="rbt-dashboard-content bg-color-white rbt-shadow-box">
                                        <div className="content">
                                            <div className="section-title">
                                                <h4 className="rbt-title-style-3">
                                                    Settings
                                                </h4>
                                            </div>
                                            <div className="advance-tab-button mb--30">
                                                <ul
                                                    className="nav nav-tabs tab-button-style-2 justify-content-start"
                                                    id="settinsTab-4"
                                                    role="tablist"
                                                >
                                                    <LiTab
                                                        title="Profile"
                                                        target="#profile"
                                                        active={true}
                                                    />
                                                    <LiTab
                                                        title="Password"
                                                        target="#password"
                                                    />
                                                    <LiTab
                                                        title="Social Media"
                                                        target="#social"
                                                    />
                                                </ul>
                                            </div>
                                            <div className="tab-content">
                                                <div
                                                    className="tab-pane fade active show"
                                                    id="profile"
                                                    role="tabpanel"
                                                    aria-labelledby="profile-tab"
                                                >
                                                    <div className="rbt-dashboard-content-wrapper">
                                                        <div className="tutor-bg-photo bg_image bg_image--22 height-245" />
                                                        {/* Start Tutor Information  */}
                                                        <div className="rbt-tutor-information">
                                                            <div className="rbt-tutor-information-left">
                                                                <div className="thumbnail rbt-avatars size-lg position-relative">
                                                                    <img
                                                                        src="assets/images/team/avatar.jpg"
                                                                        alt="Instructor"
                                                                    />
                                                                    <div className="rbt-edit-photo-inner">
                                                                        <button
                                                                            className="rbt-edit-photo"
                                                                            title="Upload Photo"
                                                                        >
                                                                            <i className="feather-camera" />
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="rbt-tutor-information-right">
                                                                <div className="tutor-btn">
                                                                    <a
                                                                        className="rbt-btn btn-sm btn-border color-white radius-round-10"
                                                                        href="#"
                                                                    >
                                                                        Edit
                                                                        Cover
                                                                        Photo
                                                                    </a>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        {/* End Tutor Information  */}
                                                    </div>
                                                    {/* Start Profile Row  */}
                                                    <ProfileForm user={user} />
                                                    {/* End Profile Row  */}
                                                </div>
                                                <div
                                                    className="tab-pane fade"
                                                    id="password"
                                                    role="tabpanel"
                                                    aria-labelledby="password-tab"
                                                >
                                                    {/* Start Profile Row  */}
                                                    <form
                                                        action="#"
                                                        className="rbt-profile-row rbt-default-form row row--15"
                                                    >
                                                        <div className="col-12">
                                                            <div className="rbt-form-group">
                                                                <label htmlFor="currentpassword">
                                                                    Current
                                                                    Password
                                                                </label>
                                                                <input
                                                                    id="currentpassword"
                                                                    type="password"
                                                                    placeholder="Current Password"
                                                                />
                                                            </div>
                                                        </div>
                                                        <div className="col-12">
                                                            <div className="rbt-form-group">
                                                                <label htmlFor="newpassword">
                                                                    New Password
                                                                </label>
                                                                <input
                                                                    id="newpassword"
                                                                    type="password"
                                                                    placeholder="New Password"
                                                                />
                                                            </div>
                                                        </div>
                                                        <div className="col-12">
                                                            <div className="rbt-form-group">
                                                                <label htmlFor="retypenewpassword">
                                                                    Re-type New
                                                                    Password
                                                                </label>
                                                                <input
                                                                    id="retypenewpassword"
                                                                    type="password"
                                                                    placeholder="Re-type New Password"
                                                                />
                                                            </div>
                                                        </div>
                                                        <div className="col-12 mt--10">
                                                            <div className="rbt-form-group">
                                                                <a
                                                                    className="rbt-btn btn-gradient"
                                                                    href="#"
                                                                >
                                                                    Update
                                                                    Password
                                                                </a>
                                                            </div>
                                                        </div>
                                                    </form>
                                                    {/* End Profile Row  */}
                                                </div>
                                                <div
                                                    className="tab-pane fade"
                                                    id="social"
                                                    role="tabpanel"
                                                    aria-labelledby="social-tab"
                                                >
                                                    {/* Start Profile Row  */}
                                                    <form
                                                        action="#"
                                                        className="rbt-profile-row rbt-default-form row row--15"
                                                    >
                                                        <div className="col-12">
                                                            <div className="rbt-form-group">
                                                                <label htmlFor="facebook">
                                                                    <i className="feather-facebook" />{" "}
                                                                    Facebook
                                                                </label>
                                                                <input
                                                                    id="facebook"
                                                                    type="text"
                                                                    placeholder="https://facebook.com/"
                                                                />
                                                            </div>
                                                        </div>
                                                        <div className="col-12">
                                                            <div className="rbt-form-group">
                                                                <label htmlFor="twitter">
                                                                    <i className="feather-twitter" />{" "}
                                                                    Twitter
                                                                </label>
                                                                <input
                                                                    id="twitter"
                                                                    type="text"
                                                                    placeholder="https://twitter.com/"
                                                                />
                                                            </div>
                                                        </div>
                                                        <div className="col-12">
                                                            <div className="rbt-form-group">
                                                                <label htmlFor="linkedin">
                                                                    <i className="feather-linkedin" />{" "}
                                                                    Linkedin
                                                                </label>
                                                                <input
                                                                    id="linkedin"
                                                                    type="text"
                                                                    placeholder="https://linkedin.com/"
                                                                />
                                                            </div>
                                                        </div>
                                                        <div className="col-12">
                                                            <div className="rbt-form-group">
                                                                <label htmlFor="website">
                                                                    <i className="feather-globe" />{" "}
                                                                    Website
                                                                </label>
                                                                <input
                                                                    id="website"
                                                                    type="text"
                                                                    placeholder="https://website.com/"
                                                                />
                                                            </div>
                                                        </div>
                                                        <div className="col-12">
                                                            <div className="rbt-form-group">
                                                                <label htmlFor="github">
                                                                    <i className="feather-github" />{" "}
                                                                    Github
                                                                </label>
                                                                <input
                                                                    id="github"
                                                                    type="text"
                                                                    placeholder="https://github.com/"
                                                                />
                                                            </div>
                                                        </div>
                                                        <div className="col-12 mt--10">
                                                            <div className="rbt-form-group">
                                                                <a
                                                                    className="rbt-btn btn-gradient"
                                                                    href="#"
                                                                >
                                                                    Update
                                                                    Profile
                                                                </a>
                                                            </div>
                                                        </div>
                                                    </form>
                                                    {/* End Profile Row  */}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

Settings.layout = (page) => <App children={page} />;
export default Settings;
