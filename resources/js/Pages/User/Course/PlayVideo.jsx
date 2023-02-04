import { Link, router, usePage } from "@inertiajs/react";
import axios from "axios";
import React, { useEffect, useState } from "react";
import VideoJs from "../../../Components/VideoJs";

function PlayVideo({ video, next, course }) {
    // disable right click

    const { slug } = course;
    const { user } = usePage().props;
    const videoJsOptions = {
        playing: false,
        controls: true,
        responsive: true,
        fluid: true,

        autoplay: true,
        sources: [
            {
                src: video.url,
                type: "video/mp4",
            },
        ],
        poster: course.thumbnail,
        preload: "auto",
    };

    const updateProgress = async (currentTime, totalTime) => {
        if (user.id == course.user_id) return;
        const update = await axios.post(route("progress.update", video.id), {
            currenttime: currentTime,
            totaltime: totalTime,
            instructorid: course.user_id,
            courseid: course.id,
        });
    };
    const ontimeUpdate = (e) => {
        let currentime = e.target.currentTime;
        let totaltime = e.target.duration;
        // update progress in each 30 second
        if (currentime.toFixed(0) % 30 === 0) {
            updateProgress(currentime, totaltime);
            return;
        }
    };
    const [ended, setEnded] = useState(false);
    const [seconds, setSeconds] = useState(5);
    // add notif to user if video ended, notif next or replay
    const onEnded = () => {
        setEnded(true);

        if (next != null) {
            let newSeconds = seconds;
            const interval = setInterval(() => {
                newSeconds--;
                setSeconds(newSeconds);
            }, 1000);
            return () => clearInterval(interval);
        }
    };

    const reload = (nextt = false) => {
        const videoid = nextt ? next.order_num : video.order_num;
        router.visit(route("course.learn", [slug, videoid]));
    };
    useEffect(() => {
        if (seconds <= 0) {
            reload(true);
        }
    }, [seconds]);

    return (
        <>
            <div
                onContextMenu={(e) => e.preventDefault()}
                className="row video-wrapper"
            >
                {ended ? (
                    <div className="content">
                        <h2>{video.title} Selesai di putar.</h2>
                        {next != null ? (
                            <>
                                <h3>Lanjutkan ke video berikutnya?</h3>
                                <div className="">
                                    <button
                                        className="btn btn-danger m-2"
                                        onClick={() => reload()}
                                    >
                                        {/* putar ulang */}
                                        <i className="fas fa-redo" /> Putar
                                        ulang
                                    </button>
                                    <button
                                        className="btn btn-primary m-2"
                                        onClick={() => reload(true)}
                                    >
                                        <i className="fas fa-forward" />{" "}
                                        Lanjutkan
                                    </button>
                                </div>
                                <p className="text-sm">
                                    Video {next.title} akan diputar otomatis
                                    dalam {seconds} detik{" "}
                                </p>
                            </>
                        ) : (
                            <>
                                <h3>Kerja bagus! semua video telah selsai.</h3>
                                <p>
                                    {" "}
                                    Teruslah belajar dan berlatih untuk menjadi
                                    apa yang kamu inginkan.
                                </p>
                                <button
                                    className="btn btn-primary"
                                    onClick={() =>
                                        router.visit(route("courses.search"))
                                    }
                                >
                                    Cari kursus lainnya
                                </button>
                            </>
                        )}
                    </div>
                ) : (
                    <div className="video">
                        {course.user_id == user.id && (
                            <div className="info">
                                <p>
                                    <i className="fas fa-info-circle" /> Anda
                                    adalah pemilik kursus ini, video di
                                    tampilkan sebagai preview dan progress
                                    menonton tidak akan di simpan.
                                </p>
                            </div>
                        )}
                        <VideoJs
                            onEnded={onEnded}
                            ontimeUpdate={ontimeUpdate}
                            updateProgress={updateProgress}
                            options={videoJsOptions}
                        />
                    </div>
                )}
            </div>
        </>
    );
}

export default PlayVideo;
