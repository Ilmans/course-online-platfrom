import axios from "axios";
import React, { useState } from "react";
import VideoJs from "../../../Components/VideoJs";

function PlayVideo({ video }) {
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
    // const [duration, setDuration] = useState(null);

    const updateProgress = async (currentTime, totalTime) => {
      console.log(currentTime, totalTime);
        const update = await axios.post(route("progress.update", video.id), {
            currenttime: currentTime,
            totaltime: totalTime,
        });
        try {
          console.log(update.data);
        } catch (error) {
          console.log(error);
        }
    };
    const ontimeUpdate = (e) => {
        let currentime = e.target.currentTime;
        let totaltime = e.target.duration;
        // axios each 30 seconds
        if (currentime.toFixed(0) % 30 === 0) {
            updateProgress(currentime, totaltime);
            return;
        }
    };

    return (
        <>
            <VideoJs
                ontimeUpdate={ontimeUpdate}
                updateProgress={updateProgress}
                options={videoJsOptions}
            />
        </>
    );
}

export default PlayVideo;
