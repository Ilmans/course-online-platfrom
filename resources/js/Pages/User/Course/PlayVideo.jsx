import React from "react";
import VideoJs from "../../../Components/VideoJs";

function PlayVideo(video) {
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
    return (
        <>
            <VideoJs options={videoJsOptions} />
        </>
    );
}

export default PlayVideo;
