import { Link } from '@inertiajs/react';
import React, { useState } from 'react'
import Popup from "reactjs-popup";
import VideoJs from "../VideoJs";

function ContentList({
    content,
    onlyTitle = false,
    activeSection,
    activeVideo = null,
    courseSlug = null,
}) {
    const [showContent, setShowContent] = useState(activeSection);
    const [playing, setPlaying] = useState(false);
    const [video, setVideo] = useState(null);
    const videoJsOptions = {
        playing: playing,
        controls: true,
        responsive: true,
        fluid: true,

        autoplay: true,
        sources: [
            {
                src: video,
                type: "video/mp4",
            },
        ],
        poster: "data.thumbnail",
        preload: "auto",
        width: "100%",
        height: "100%",
    };
    const previewVideo = (video) => {
        setVideo(video);
        setPlaying(true);
    };
    return (
        <>
            {/* Start Course Content  */}
            {!onlyTitle && (
                <Popup
                    onClose={() => setPlaying(!playing)}
                    open={playing}
                    modal
                >
                    {(close) => (
                        <div
                            onContextMenu={(e) => e.preventDefault()}
                            className="modall"
                        >
                            <button
                                className="close"
                                onClick={() => setPlaying(!playing)}
                            >
                                &times;
                            </button>
                            <div className="header"></div>
                            <div className="content">
                                <VideoJs
                                    onEnded={() => {}}
                                    ontimeUpdate={() => {}}
                                    options={videoJsOptions}
                                />
                            </div>
                        </div>
                    )}
                </Popup>
            )}
            <div className="rbt-course-feature-inner">
                <div className="section-title">
                    <h4 className="rbt-title-style-3">Konten Kursus</h4>
                </div>
                <div className="rbt-accordion-style rbt-accordion-02 accordion">
                    <div className="accordion" id="accordionExampleb2">
                        {content.map((item, index) => (
                            <div key={item.id} className="accordion-item card">
                                <h2
                                    className="accordion-header card-header"
                                    id="headingTwo2"
                                >
                                    <button
                                        className={`accordion-button ${
                                            activeSection == item.id
                                                ? ""
                                                : "collapsed"
                                        }  `}
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target={`#collapseTwo${item.id}`}
                                        aria-expanded="false"
                                        aria-controls="collapseTwo2"
                                    >
                                        {item.section}{" "}
                                        {!onlyTitle && (
                                            <span className="rbt-badge-5 ml--10">
                                                {item.duration}
                                            </span>
                                        )}
                                    </button>
                                </h2>
                                <div
                                    id={`collapseTwo${item.id}`}
                                    className={`accordion-collapse collapse ${
                                        showContent == item.id ? "show" : ""
                                    }`}
                                    aria-labelledby="headingTwo2"
                                    data-bs-parent="#accordionExampleb2"
                                >
                                    <div className="accordion-body card-body pr--0">
                                        <ul className="rbt-course-main-content liststyle ">
                                            <li>
                                                {item.videos.map(
                                                    (video, index) => (
                                                        <Link
                                                            key={index}
                                                            href={
                                                                courseSlug !=
                                                                null
                                                                    ? route(
                                                                          "course.learn",
                                                                          [
                                                                              courseSlug,
                                                                              video.slug,
                                                                          ]
                                                                      )
                                                                    : "#"
                                                            }
                                                        >
                                                            <div
                                                                className={`course-content-left ${
                                                                    activeVideo ==
                                                                    video.id
                                                                        ? "text-primary"
                                                                        : ""
                                                                }  `}
                                                                style={{
                                                                    padding:
                                                                        "10px 0px 10px 0px",
                                                                }}
                                                            >
                                                                <i
                                                                    className={`${
                                                                        !onlyTitle
                                                                            ? "feather-play-circle"
                                                                            : video
                                                                                  .progress
                                                                                  .length >
                                                                                  0 &&
                                                                              video
                                                                                  .progress[0]
                                                                                  .completed
                                                                            ? "feather-check-square "
                                                                            : "feather-square"
                                                                    }`}
                                                                    style={{
                                                                        fontSize:
                                                                            "20px",
                                                                    }}
                                                                />{" "}
                                                                <span className="text">
                                                                    {
                                                                        video.title
                                                                    }
                                                                </span>
                                                            </div>

                                                            <div className="course-content-right">
                                                                {!onlyTitle && (
                                                                    <span className="min-lable">
                                                                        {
                                                                            video.duration
                                                                        }
                                                                    </span>
                                                                )}
                                                                {!onlyTitle && (
                                                                    <>
                                                                        {video.is_preview ? (
                                                                            <>
                                                                                <button
                                                                                    onClick={(
                                                                                        e
                                                                                    ) => {
                                                                                        e.preventDefault();
                                                                                        previewVideo(
                                                                                            video.url
                                                                                        );
                                                                                    }}
                                                                                    className="rbt-badge no-outline  variation-03 bg-primary-opacity"
                                                                                >
                                                                                    <i className="feather-eye"></i>{" "}
                                                                                    Preview
                                                                                </button>
                                                                            </>
                                                                        ) : (
                                                                            <span className="course-lock">
                                                                                <i className="feather-lock" />
                                                                            </span>
                                                                        )}
                                                                    </>
                                                                )}
                                                            </div>
                                                        </Link>
                                                    )
                                                )}
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* End Course Content  */}
        </>
    );
}

export default ContentList