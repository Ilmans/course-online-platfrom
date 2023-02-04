import React, { useEffect, useRef, useState } from "react";
import Popup from "reactjs-popup";
import "reactjs-popup/dist/index.css";
import Videojs from "./VideoJs";
function VideoPreview({ url_preview, data }) {
    const displayRef = useRef(null);
    const [previewHidden, setPreviewHidden] = useState(false);
    const [playing, setPlaying] = useState(false);

    const videoJsOptions = {
        playing: playing,
        controls: true,
        responsive: true,
        fluid: true,

        autoplay: true,
        sources: [
            {
                src: url_preview,
                type: "video/mp4",
            },
        ],
        poster: data.thumbnail,
        preload: "auto",
        width: "100%",
        height: "100%",
    };
    // if position display ref in top of the screen then show video
    useEffect(() => {
        window.addEventListener("scroll", () => {
            if (
                displayRef.current?.getBoundingClientRect().top <
                window.pageYOffset
            ) {
                setPreviewHidden(true);
            } else {
                setPreviewHidden(false);
            }
        });
    }, []);

    return (
        <>
            {/* video popup */}
            <Popup open={playing} modal nested>
                {(close) => (
                    <div
                        onContextMenu={(e) => e.preventDefault()}
                        className="modall"
                    >
                        <button
                            className="close"
                            onClick={() => setPlaying(false)}
                        >
                            &times;
                        </button>
                        <div className="header"></div>
                        <div className="content">
                            <Videojs
                                onEnded={() => {}}
                                ontimeUpdate={() => {}}
                                options={videoJsOptions}
                            />
                        </div>
                    </div>
                )}
            </Popup>
            {/* video popup */}
            <div ref={displayRef} className="video-wrap-preview">
                <div
                    className={`video-popup-with-text ${
                        previewHidden ? "hidden" : ""
                    }   mt-5 video-popup-wrapper text-center popup-video sidebar-video-hidden mb--15 `}
                    href="#"
                >
                    <div
                        onClick={() => setPlaying(true)}
                        className="video-content "
                    >
                        <img
                            className="w-100 rbt-radius"
                            src={data.thumbnail}
                            alt="Video Images"
                        ></img>
                        <div className="position-to-top">
                            <button
                                onClick={() => {
                                    setPlaying(!playing);
                                }}
                                className="rbt-btn rounded-player-2 with-animation"
                            >
                                <span className="play-icon" />
                            </button>
                        </div>
                        <span className="play-view-text d-block color-white">
                            <i className="feather-eye" /> Preview this course
                        </span>
                    </div>
                </div>
                {/* End Viedo Wrapper  */}
            </div>
        </>
    );
}

export default VideoPreview;
