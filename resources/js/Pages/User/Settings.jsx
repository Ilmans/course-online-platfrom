import React, { useState } from "react";
import Toaster from "../../Components/Libs/Toaster";
import LiTab from "../../Components/LiTab";
import ChangePassword from "../../Components/UserSetting/ChangePassword";
import ProfileForm from "../../Components/UserSetting/ProfileForm";
import Signature from "../../Components/UserSetting/Signature";
import SocialLinks from "../../Components/UserSetting/SocialLinks";
import UploadAvatar from "../../Components/UserSetting/UploadAvatar";
import UploadCover from "../../Components/UserSetting/UploadCover";
import App from "../../Layouts/App";
import LeftBar from "../../Layouts/Student/LeftBar";
import { __ } from "../../Libs/Lang";

function Settings({ user }) {
    const [previewCover, setPreviewCover] = useState(null);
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
                                                    {__("Pengaturan")}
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
                                                    <LiTab
                                                        title="Tanda Tangan"
                                                        target="#sign"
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
                                                        <div
                                                            className="tutor-bg-photo bg_image  height-245"
                                                            style={{
                                                                backgroundImage: `url(${
                                                                    previewCover !=
                                                                    null
                                                                        ? previewCover
                                                                        : user.cover
                                                                })`,
                                                            }}
                                                        />
                                                        {/* Start Tutor Information  */}
                                                        <div className="rbt-tutor-information">
                                                            <div className="rbt-tutor-information-left">
                                                                <UploadAvatar
                                                                    user={user}
                                                                />
                                                            </div>
                                                            <UploadCover
                                                                previewCover={
                                                                    previewCover
                                                                }
                                                                setPreviewCover={
                                                                    setPreviewCover
                                                                }
                                                                user={user}
                                                            />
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
                                                    <ChangePassword />
                                                    {/* End Profile Row  */}
                                                </div>
                                                <div
                                                    className="tab-pane fade"
                                                    id="social"
                                                    role="tabpanel"
                                                    aria-labelledby="social-tab"
                                                >
                                                    {/* Start Profile Row  */}
                                                    <SocialLinks
                                                        social_links={
                                                            user.social_links
                                                        }
                                                    />
                                                    {/* End Profile Row  */}
                                                </div>
                                                <div
                                                    className="tab-pane fade"
                                                    id="sign"
                                                    role="tabpanel"
                                                    aria-labelledby="social-tab"
                                                >
                                                    {/* Start Profile Row  */}
                                                    <Signature />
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
