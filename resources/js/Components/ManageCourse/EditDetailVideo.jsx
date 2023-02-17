import { useForm } from "@inertiajs/react";
import React, { useEffect, useState } from "react";
import { __ } from "../../Libs/Lang";

function EditDetailVideo({ video, idShow, existsProgress }) {
    const [editable, setEditable] = useState(false);
    const { data, setData, processing, put } = useForm({
        title: video.title,
        description: video.description,
        is_preview: video.is_preview,
    });

    const updateDetailVideo = (e) => {
        e.preventDefault();
        put(
            route("instructor.course.video.update", {
                course: video.course_id,
                video: video.id,
            }),
            {
                preserveScroll: true,
                preserveState: true,
                onSuccess: () => {
                    setEditable(false);
                },
            }
        );
    };

    useEffect(() => {
        if (idShow === video.id) {
            setData({
                title: video.title,
                description: video.description,
                is_preview: video.is_preview,
            });
        }
    }, [idShow]);
    return (
        <>
            <tr>
                <td>
                    <div className="form-check">
                        <input
                            className="form-check-input"
                            type="checkbox"
                            checked={data.is_preview}
                            onChange={(e) => {
                                setEditable(true);
                                setData({
                                    ...data,
                                    is_preview: e.target.checked,
                                });
                            }}
                            id="flexCheckDefault"
                        />
                        <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault"
                        >
                            Izinkan Sebagai Preview
                        </label>
                    </div>
                    <p>Duration : {video.duration}</p>
                    <div className="row">
                        <div className="col-2">
                            <label htmlFor="">Title</label>
                        </div>
                        <div className="col-10">
                            <input
                                type="text"
                                name="title"
                                value={data.title}
                                onChange={(e) => {
                                    setEditable(true);
                                    setData({
                                        ...data,
                                        title: e.target.value,
                                    });
                                }}
                                className="form-control"
                            />
                        </div>
                    </div>
                </td>
                <td>
                    <textarea
                        className="form-control"
                        onChange={(e) => {
                            setEditable(true);
                            setData({
                                ...data,
                                description: e.target.value,
                            });
                        }}
                        name="description"
                        id="exampleFormControlTextarea1"
                        rows="3"
                        value={data.description}
                    ></textarea>
                </td>
            </tr>
            <tr>
                <td colSpan="2">
                    <div className="row">
                        <div className="col-1 offset-11">
                            <button
                                onClick={(e) => {
                                    updateDetailVideo(e);
                                }}
                                disabled={
                                    processing || existsProgress || !editable
                                }
                                className="btn btn-sm btn-dark"
                            >
                                <i className="fas fa-save"></i>
                            </button>
                        </div>
                    </div>
                </td>
            </tr>
        </>
    );
}

export default EditDetailVideo;
