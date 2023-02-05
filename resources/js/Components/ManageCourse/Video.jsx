import { router } from "@inertiajs/react";
import React, { useState } from "react";
import Draggable from "react-draggable";
import { toast } from "react-toastify";
import Popup from "reactjs-popup";
import { __ } from "../../Libs/Lang";
import ButtonWithConfirm from "../ButtonWithConfirm";
import EditDetailVideo from "./EditDetailVideo";

function Video({ videos, courseId, existsProgress }) {
    const [idShow, setIdShow] = useState(0);
    const [dragedElement, setDragedElement] = useState(null);
    const [dragedSection, setDragedSection] = useState(null);

    const resetDrag = () => {
        setDragedElement(null);
        setDragedSection(null);
    };
    const onDrag = (e, id, section) => {
        setDragedElement(id);
        setDragedSection(section);
    };
    const onDragEnd = (e, id, section) => {
        if (dragedElement == null && dragedSection == null) {
            resetDrag();
            toast.error(
                "Tidak bisa menukarkan video yang berada di section yang berbeda"
            );
            return;
        }
        if (dragedElement === id) {
            resetDrag();
            return;
        }
        if (dragedSection === section) {
            router.post(
                route("instructor.course.video.swipe", courseId),
                {
                    dragged: dragedElement,
                    dropped: id,
                    section: section,
                },
                {
                    preserveScroll: true,
                    preserveState: true,
                    onSuccess: () => {
                        resetDrag();
                    },
                }
            );
        }
    };

    return (
        <>
            {videos.map((video, index) => (
                <div
                    draggable
                    id={`video-${video.id}`}
                    onDrag={(e) => onDrag(e, video.id, video.section)}
                    onDragOver={(e) => e.preventDefault()}
                    key={index}
                    onDrop={(e) => onDragEnd(e, video.id, video.section)}
                >
                    <div className="single-video-list">
                        <div className="left">
                            <p>{index + 1}.</p>
                            <a href="#">{video.title} </a>
                        </div>
                        <div className="right">
                            {/* show button */}

                            <button
                                onClick={() =>
                                    setIdShow(idShow == video.id ? 0 : video.id)
                                }
                                className="btn btn-transparent"
                            >
                                {idShow == video.id ? (
                                    <i className="fas fa-eye-slash"></i>
                                ) : (
                                    <i className="fas fa-eye"></i>
                                )}
                            </button>
                            <ButtonWithConfirm
                                title="Hapus Video"
                                disabled={existsProgress}
                                text={`Apakah anda yakin ingin menghapus video ${video.title}`}
                                onConfirm={() => {
                                    router.delete(
                                        route(
                                            "instructor.course.video.delete",
                                            {
                                                course: courseId,
                                                video: video.id,
                                            }
                                        ),
                                        {
                                            preserveScroll: true,
                                            preserveState: true,
                                        }
                                    );
                                }}
                            >
                                <i className="fas fa-trash"></i>
                            </ButtonWithConfirm>
                        </div>
                    </div>
                    <table
                        className={`table table-bordered table-information ${
                            idShow == video.id ? "active" : ""
                        }`}
                    >
                        <thead>
                            <tr>
                                <th scope="col">Pengaturan</th>
                                <th scope="col">Deskripsi</th>
                            </tr>
                        </thead>
                        <tbody>
                            <EditDetailVideo
                                existsProgress={existsProgress}
                                idShow={idShow}
                                video={video}
                            />
                        </tbody>
                        {/* toggle */}
                    </table>
                </div>
            ))}
        </>
    );
}

export default Video;
