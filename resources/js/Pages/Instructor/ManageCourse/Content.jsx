import React, { useEffect, useState } from "react";
import Aside from "../../../Layouts/ManageCourse/Aside";
import Header from "../../../Layouts/ManageCourse/Header";
import { __ } from "../../../Libs/Lang";
import AddSection from "../../../Components/ManageCourse/AddSection";
import UploadVideo from "../../../Components/ManageCourse/UploadVideo";
import Video from "../../../Components/ManageCourse/Video";
import { Link, router } from "@inertiajs/react";
import { toast } from "react-toastify";
import ButtonWithConfirm from "../../../Components/ButtonWithConfirm";

function Content({ cours, contents }) {
    const [addSectionShow, setAddSectionShow] = React.useState(false);
    const [sectionAndVideo, setSectionAndVideo] = useState(contents);
    const [existsProgress, setExistsProgress] = useState(false);
    const [course, setCourse] = useState(cours);
    const [totalDuration, setTotalDuration] = useState(course.data.duration);
    // course i make becme state because i need to change after ajax request

    // add formvideo empty to each sectionAndVideo
    // array formvideo = 1 form
    useEffect(() => {
        const newSectionAndVideo = [...contents];
        newSectionAndVideo.forEach((item) => {
            item.formvideo = [];
        });
        setSectionAndVideo(newSectionAndVideo);
    }, [contents]);
    //

    // for add and remove video form.
    const addVideo = (section) => {
        const newSectionAndVideo = [...sectionAndVideo];
        const index = newSectionAndVideo.findIndex(
            (item) => item.section === section
        );

        newSectionAndVideo[index].formvideo.push({
            section: section,
            order_num:
                newSectionAndVideo[index].videos.length +
                newSectionAndVideo[index].formvideo.length +
                1,
            title: "",
            description: "",
            video: "",
            duration: 0,
        });
        setSectionAndVideo(newSectionAndVideo);
    };
    const removeFormVideo = (section, order_num) => {
        const newSectionAndVideo = [...sectionAndVideo];
        const index = newSectionAndVideo.findIndex(
            (item) => item.section === section
        );
        //   delete in newsectionandvideo[index].formvideo where order_num = order_num
        newSectionAndVideo[index].formvideo = newSectionAndVideo[
            index
        ].formvideo.filter((item) => item.order_num !== order_num);
        setSectionAndVideo(newSectionAndVideo);
    };

    //  actoin when click preview, no allow if contens is empty or available one but null
    const previewContent = () => {
        if (sectionAndVideo.length === 0) {
            toast.error("Upload setidaknya 1 video untuk preview");
            return;
        }
        let isAvailable = false;
        sectionAndVideo.forEach((item) => {
            if (item.videos.length > 0) {
                isAvailable = true;
            }
        });
        if (!isAvailable) {
            toast.error("Upload setidaknya 1 video untuk preview");
            return;
        }
        window.location.href = route("course.learn", course.data.slug);
    };
    return (
        <>
            <Header
                hideButton={true}
                duration={totalDuration}
                course={course}
            />
            <div className="content">
                <button className="toggle-menu">
                    {/* menu icon */}
                    <i className="fas fa-bars"></i>
                </button>
                <Aside course={course.data} />

                <div className="main-content">
                    <div className="title d-flex align-items-center">
                        <h3>Konten Kursus</h3>
                        {/* button proview,, show if no progress upload or anything in this page. */}
                        {!existsProgress && (
                            <button
                                onClick={previewContent}
                                className="badge badge-primary text-danger"
                            >
                                <i className="fas fa-eye"></i> Preview Konten
                            </button>
                        )}
                        {/*  */}
                    </div>
                    <div className="contentt">
                        <p>
                            1. Unggahlah video yang berkualitas setidaknya 720p,
                            kualitas video menentukan bagaimana kursus anda
                            tampil di platform kami.<br></br>
                            2. Jika kursus anda berstatus Publish, maka akan menjadi DRAFT ketika{" "}
                            <span className="text-bold">
                                menghapus atau menambah section dan video
                            </span> Dan perlu request peninjauan ulang untuk di perbarui.{" "}
                            , tetapi jika sudah ada yang mendaftar pada kursus
                            anda, video yang di hapus atau di tambah akan tetap
                            bisa di tonton oleh mereka dan tidak di perbarui di
                            sisi mereka selama peninjauan ulang.
                            <br />
                            3. Untuk merubah susunan video di dalam
                            section,silahkan drag video ke posisi yang di
                            inginkan. <br />
                            4. Maximal ukuran video yang dapat di unggah adalah
                            2GB.
                        </p>

                        <div className="mt-4 row">
                            {sectionAndVideo.map((content, i) => (
                                <div key={i}>
                                    <div className="section-wrapper">
                                        <h5 className="d-inline">
                                            {content.section}{" "}
                                        </h5>
                                        {/*  button trash */}
                                        <ButtonWithConfirm
                                            text={`Anda yakin ingin menghapus section ${content.section}
                                                Section ini memiliki ${content.videos.length} video, dan akan di hapus juga
                                            ?`}
                                            title={`Hapus Section`}
                                            onConfirm={() => {
                                                router.delete(
                                                    route(
                                                        "instructor.course.section.delete",
                                                        course.data.id
                                                    ),
                                                    {
                                                        data: {
                                                            section:
                                                                content.section,
                                                        },
                                                        preserveScroll: true,
                                                        preserveState: true,
                                                    }
                                                );
                                            }}
                                        >
                                            <i className="fas fa-trash"></i>
                                        </ButtonWithConfirm>

                                        <Video
                                            existsProgress={existsProgress}
                                            videos={content.videos}
                                            courseId={course.data.id}
                                        />
                                        {content.formvideo &&
                                            content.formvideo.map(
                                                (formvideo, index) => (
                                                    <div key={index}>
                                                        <UploadVideo
                                                            setCourse={
                                                                setCourse
                                                            }
                                                            setTotalDuration={
                                                                setTotalDuration
                                                            }
                                                            setExistsProgress={
                                                                setExistsProgress
                                                            }
                                                            course={course.data}
                                                            index={index}
                                                            formvideo={
                                                                formvideo
                                                            }
                                                            content={content}
                                                            setSectionAndVideo={
                                                                setSectionAndVideo
                                                            }
                                                            sectionAndVideo={
                                                                sectionAndVideo
                                                            }
                                                            removeFormVideo={
                                                                removeFormVideo
                                                            }
                                                        />
                                                    </div>
                                                )
                                            )}
                                        <div className="row mt-4">
                                            <div className="col-3">
                                                <button
                                                    onClick={() =>
                                                        addVideo(
                                                            content.section
                                                        )
                                                    }
                                                    className="btn btn-sm btn-dark"
                                                >
                                                    {__("Tambah Video")}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            <AddSection
                                course={course.data}
                                addSectionShow={addSectionShow}
                                setAddSectionShow={setAddSectionShow}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Content;
