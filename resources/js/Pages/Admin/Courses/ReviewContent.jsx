import { Link } from "@inertiajs/react";
import React, { useState } from "react";
import { Modal } from "react-bootstrap";
import Popup from "reactjs-popup";
import VideoJs from "../../../Components/VideoJs";

function ReviewContent({ content, course }) {
    const [showVideo, setShowVideo] = useState(0);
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
        poster: course.thumbnail,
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
            <Modal
                show={playing}
                onHide={() => setPlaying(false)}
                dialogClass="modal-90w"
                size="lg"
                aria-labelledby="contained-modal-title-vcenter"
                centered
            >
                <Modal.Header closeButton>
                    <Modal.Title id="contained-modal-title-vcenter">
                        {course.title}
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <div className="rbt-course-feature-inner">
                        <VideoJs
                            onEnded={() => {}}
                            ontimeUpdate={() => {}}
                            options={videoJsOptions}
                        />
                    </div>
                </Modal.Body>
            </Modal>

            <div className="rbt-course-feature-inner">
                <div className="section-title">
                    <h4 className="rbt-title-style-3">Konten Kursus</h4>
                </div>
                <div className="">
                    <div className="" id="accordionExampleb2">
                        {content.map((item, index) => (
                            <div key={item.id} className="accordion-item card">
                                <h2
                                    className="accordion-header card-header"
                                    id="headingTwo2"
                                >
                                    <button
                                        className={`accordion-button  `}
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target={`#collapseTwo${item.id}`}
                                        aria-expanded="false"
                                        aria-controls="collapseTwo2"
                                    >
                                        {item.section}{" "}
                                        <span className="rbt-badge-5 ml--10">
                                            {item.duration}
                                        </span>
                                    </button>
                                </h2>
                                <div
                                    id={`collapseTwo${item.id}`}
                                    className={`accordion-collapse collapse `}
                                    aria-labelledby="headingTwo2"
                                    data-bs-parent="#accordionExampleb2"
                                >
                                    <div className="video-wrapper">
                                        {item.videos.map((video, index) => (
                                            <div
                                                id={`video-${video.id}`}
                                                key={index}
                                                className="single-video-list"
                                            >
                                                <div className="single-video-list">
                                                    <div className="left">
                                                        <button
                                                            href="#"
                                                            onClick={() => {
                                                                if (
                                                                    showVideo ==
                                                                    video.id
                                                                ) {
                                                                    setShowVideo(
                                                                        0
                                                                    );
                                                                } else {
                                                                    setShowVideo(
                                                                        video.id
                                                                    );
                                                                }
                                                            }}
                                                        >
                                                            {video.title}{" "}
                                                        </button>
                                                        <Link
                                                            href="#"
                                                            onClick={(e) => {
                                                                e.preventDefault();
                                                                previewVideo(
                                                                    video.video
                                                                );
                                                            }}
                                                        >
                                                            <i className="fa fa-play"></i>
                                                        </Link>
                                                    </div>
                                                </div>
                                                <table
                                                    className={`table table-bordered table-information ${
                                                        showVideo == video.id
                                                            ? "active"
                                                            : ""
                                                    }`}
                                                >
                                                    <thead>
                                                        <tr>
                                                            <th scope="col">
                                                                Pengaturan
                                                            </th>
                                                            <th scope="col">
                                                                Deskripsi
                                                            </th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        <tr>
                                                            <td>
                                                                <p>
                                                                    Duration :{" "}
                                                                    {
                                                                        video.duration
                                                                    }
                                                                </p>
                                                                <p>
                                                                    Status :{" "}
                                                                    <span
                                                                        className={` ${
                                                                            video.status ==
                                                                            "active"
                                                                                ? "text-success"
                                                                                : "text-secondary"
                                                                        }`}
                                                                    >
                                                                        {
                                                                            video.status
                                                                        }
                                                                    </span>
                                                                </p>
                                                                <div className="row">
                                                                    <div className="col-2">
                                                                        <label htmlFor="">
                                                                            Title
                                                                        </label>
                                                                    </div>
                                                                    <div className="col-10">
                                                                        <input
                                                                            type="text"
                                                                            name="title"
                                                                            value={
                                                                                video.title
                                                                            }
                                                                            readOnly
                                                                            className="form-control"
                                                                        />
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td>
                                                                <textarea
                                                                    className="form-control"
                                                                    name="description"
                                                                    id="exampleFormControlTextarea1"
                                                                    rows="3"
                                                                    readOnly
                                                                    value={
                                                                        video.description
                                                                    }
                                                                ></textarea>
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                    {/* toggle */}
                                                </table>
                                            </div>
                                        ))}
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

export default ReviewContent;
