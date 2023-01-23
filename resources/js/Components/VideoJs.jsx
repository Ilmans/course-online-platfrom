import React, { useEffect, useRef } from 'react'
import videojs from 'video.js'
import 'video.js/dist/video-js.css'


function VideoJs(props) {
    const videoRef = useRef(null)
    const playerRef = useRef(null)
    const { options, onReady, onPause } = props;

    useEffect(() => {
        const player = videojs(videoRef.current, options, () => {
            console.log("onPlayerReady", this);
        });
        playerRef.current = player;

        if (onReady) {
            onReady(player);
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
              onPause={(e) => {
                console.log("onPause", e);
              }}
              style={{
                  borderRadius: "10px",
              }}
              ref={videoRef}
              className="video-js vjs-big-play-centered"
          />
      </div>
  );
}

export default VideoJs