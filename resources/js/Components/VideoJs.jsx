import React, { useEffect, useRef, useState } from 'react'
import videojs from 'video.js'
import 'video.js/dist/video-js.css'


function VideoJs({ ontimeUpdate,updateProgress,onEnded ,...props }) {
    const videoRef = useRef(null);
    const playerRef = useRef(null);
    const { options, onReady, onPause } = props;
    const [duration, setDuration] = useState(0);

    useEffect(() => {
        const player = videojs(videoRef.current, options, () => {
            //  console.log("onPlayerReady", this);
        });
        player.on('ended', onEnded);
        playerRef.current = player;
        if (onReady) {
            onReady(player);
            setDuration(player.duration());
        }
        return () => {
            if (playerRef.current) {
                playerRef.current.dispose();
            }
        };
    }, [playerRef]);

    return (
        <div ref={playerRef} data-vjs-player>
            <video
                onTimeUpdate={ontimeUpdate}
                onPause={(e) => {
                   updateProgress(e.target.currentTime, e.target.duration);
                }}
                
                style={{
                    borderRadius: "10px",
                }}
                ref={videoRef}
                className="video-js vjs-big-play-centered"
            />
            <div>
                <p>Duration: {duration}</p>
            </div>
        </div>
    );
}

export default VideoJs