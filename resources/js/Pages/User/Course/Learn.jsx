import React, { useEffect, useState } from "react";
import App from "@/Layouts/App";
import ContentList from "@/Components/Course/ContentList";
import VideoJs from "../../../Components/VideoJs";
import Tabs from "../../../Components/Tabs";

function Learn({ content, video, course }) {
    const videoJsOptions = {
        playing: false,
        controls: true,
        responsive: true,
        fluid: true,

        autoplay: true,
        sources: [
            {
                src: "/videos/test.mp4",
                type: "video/mp4",
            },
        ],
        poster: "https://buildwithangga.com/themes/front/images/landing-page/hero/belajar-design-code-untuk-bangun-karir-impian-buildwith-angga.webp",
        preload: "auto",
        width: "100%",
        height: "100%",
    };
    const [key, setkey] = useState("home");

    return (
        <div className="rbt-style-guide-area ">
            <div className="row ">
                <div className="col-lg-3">
                    <div className="rbt-default-sidebar sticky-top rbt-shadow-box2 ">
                        <div className="inner">
                            <ContentList
                                content={content}
                                onlyTitle={true}
                                courseSlug={course.slug}
                                activeSection={
                                    content.find(
                                        (item) => item.section == video.section
                                    ).id
                                }
                                activeVideo={video.id}
                            />
                        </div>
                    </div>
                </div>
                <div className="col-lg-9">
                    <div
                        id="colorPalette"
                        className="rbt-elements-area bg-color-white rbt-shadow-box mb--60"
                    >
                        <div className="wrapper">
                            <div className="row g-5 ">
                                <VideoJs options={videoJsOptions} />
                            </div>
                            <div className="row g-5 mt-2">
                                <div className="col-7 ">
                                    <h1>{video.title}</h1>
                                </div>
                                <div className="col-3 offset-2">
                                    <button
                                        type="submit"
                                        className="rbt-btn btn-md hover-icon-reverse   w-100"
                                    >
                                        <span className="icon-reverse-wrapper">
                                            <span className="btn-text">
                                               Video Selanjutnya
                                            </span>
                                            <span className="btn-icon">
                                                <i className="feather-arrow-right" />
                                            </span>
                                          
                                        </span>
                                    </button>
                                </div>
                            </div>
                            <div class="row g-5 mt-5">
                                <Tabs activeTab={"descriptionvideo"}>
                                    <Tabs.Tab
                                        title="Deskripsi Video"
                                        id="descriptionvideo"
                                    >
                                        <p>{video.description}</p>
                                    </Tabs.Tab>
                                    <Tabs.Tab title="Instructor" id="tes">
                                        2
                                    </Tabs.Tab>
                                </Tabs>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

Learn.layout = (page) => <App children={page} title="Learn" footer={false} />;
export default Learn;
