import { router, useForm } from "@inertiajs/react";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { __ } from "../../Libs/Lang";
const validationVideo = (video) => {
    const errors = {};
    //  max file size is 2gb
    if (video.size > 2000000000) {
        errors.video = "Ukuran maximal video adalah 2GB";
    }
    //  check file type
    const allowedTypes = ["video/mp4", "video/mov", "video/quicktime"];

    if (!allowedTypes.includes(video.type)) {
        errors.video = "Format video harus mp4 atau mov";
    }
    return errors;
};

function UploadVideo({
    formvideo,
    index,
    content,
    course,
    setSectionAndVideo,
    sectionAndVideo,
    removeFormVideo,
    setExistsProgress,
    setTotalDuration,
    setCourse,
}) {
    const [data, setData] = useState({
        section: content.section,
        order_num: formvideo.order_num,
        title: "",
        description: "",
        video: "",
        duration: 0,
    });

    useEffect(() => {
        const sectionandvideo = [...sectionAndVideo];
        const findIndex = sectionandvideo.findIndex(
            (item) => item.section === content.section
        );

        sectionandvideo[findIndex].formvideo = sectionandvideo[
            findIndex
        ].formvideo.map((item) => {
            if (item.order_num === formvideo.order_num) {
                return data;
            }
            return item;
        });

        setSectionAndVideo(sectionandvideo);
    }, [data]);

    const handleFile = (e) => {
        //  alert if data.video or data.title is empty
        if (data.title == "") {
            toast.error("Isi judul video terlebih dahulu");
            return;
        }
        const errors = validationVideo(e.target.files[0]);
        if (errors.video) {
            toast.error(errors.video);
            return;
        }

        const videoElement = document.createElement("video");
        videoElement.src = URL.createObjectURL(e.target.files[0]);
        videoElement.onloadedmetadata = () => {
            const duration = videoElement.duration;
            setData((data) => ({
                ...data,
                duration: duration,
                video: e.target.files[0],
            }));
        };

        //check validation
    };
    //  process upload
    const [progress, setProgress] = useState(0);
    useEffect(() => {
        if (progress > 0) {
            setExistsProgress(true);
        } else {
            setExistsProgress(false);
        }
    }, [progress]);
    useEffect(async () => {
        // if (course.status == "pending") {
        //     toast.error("Kursus anda sedang dalam proses review,Batalkan permintaan review jika ingin mengelola video / konten");
        //     return;
        // }
        if (formvideo.video) {
            const formData = new FormData();
            formData.append("section", formvideo.section);
            formData.append("order_num", formvideo.order_num);
            formData.append("title", formvideo.title);
            formData.append("description", formvideo.description);
            formData.append("duration", formvideo.duration);
            formData.append("video", formvideo.video);

            await axios
                .post(
                    route("instructor.course.video.store", course.id),
                    formData,
                    {
                        headers: {
                            "Content-Type": "multipart/form-data",
                        },

                        onUploadProgress: (e) => {
                            const percentage = Math.round(
                                (e.loaded * 100) / e.total
                            );

                            setProgress(percentage);
                        },
                    }
                )
                .then((res) => {
                    if (res.data.error) {
                        toast.error(res.data.message);
                        
                        return;
                    }
                    setProgress(0);
                    let newSectionAndVideo = [...sectionAndVideo];
                    newSectionAndVideo = newSectionAndVideo.map((item) => {
                        if (item.section === content.section) {
                            item.formvideo = item.formvideo.filter(
                                (formvid) =>
                                    formvid.order_num !== data.order_num
                            );
                            item.videos.push(res.data.uploaded);
                        }
                        return item;
                    });
                    setSectionAndVideo(newSectionAndVideo);
                    setTotalDuration(res.data.total_duration);
                    if (course.status == "published") {
                        setCourse({ data: { ...course, status: "pending" } });
                    }
                    toast.success(res.data.message);
                })
                .catch((err) => {
                    setProgress(0);
                    toast.error(
                        "Terjadi kesalahan saat upload video atau kursus anda sedang dalam proses review"
                    );
                });
        }
    }, [formvideo.video]);

    return (
        <div key={index} className="video-wrapper">
            {progress == 0 && (
                <div className="btn-delete">
                    <button
                        onClick={() => {
                            removeFormVideo(
                                content.section,
                                formvideo.order_num
                            );
                        }}
                        className="btn btn-transparent btn-sm "
                    >
                        <i className="fas fa-times"></i>
                    </button>
                </div>
            )}
            <form action="">
                <input type="hidden" name="section" value={content.section} />
                <input type="hidden" name="order_num" value={index + 1} />
                <div className="row mt-4">
                    <div className="col-6">
                        <input
                            disabled={progress > 0}
                            value={formvideo.title}
                            onChange={(e) =>
                                setData({ ...data, title: e.target.value })
                            }
                            placeholder="judul video"
                            type="text"
                            className="input-form"
                        />
                    </div>
                    <div className="col-6">
                        <input
                            disabled={progress > 0}
                            onChange={handleFile}
                            accept="video/mp4,video/mov,video/quicktime"
                            type="file"
                            className="input-form"
                        />
                    </div>
                </div>
                <div className="row">
                    <div className="col-12">
                        <textarea
                            disabled={progress > 0}
                            value={formvideo.description}
                            onChange={(e) =>
                                setData({
                                    ...data,
                                    description: e.target.value,
                                })
                            }
                            placeholder="deskripsi video"
                            className="input-form"
                        ></textarea>
                    </div>
                </div>
                {progress > 0 && (
                    <div className="row">
                        <div className="col-12">
                            <div className="progress">
                                <div
                                    className="progress-bar"
                                    role="progressbar"
                                    style={{ width: `${progress}%` }}
                                    aria-valuenow={progress}
                                    aria-valuemin="0"
                                    aria-valuemax="100"
                                ></div>
                            </div>
                        </div>
                    </div>
                )}
            </form>
        </div>
    );
}

export default UploadVideo;
