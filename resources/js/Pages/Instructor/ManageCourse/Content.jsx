import { router } from "@inertiajs/react";
import React, { useEffect, useState } from "react";
import Aside from "../../../Layouts/ManageCourse/Aside";
import Header from "../../../Layouts/ManageCourse/Header";
import { __ } from "../../../Libs/Lang";
import AddSection from "./AddSection";
import UploadVideo from "./UploadVideo";
import Video from "./Video";

function Content({ course, contents }) {
    const [addSectionShow, setAddSectionShow] = React.useState(false);
    const [sectionAndVideo, setSectionAndVideo] = useState(contents);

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
    return (
        <>
            <Header hideButton={true} course={course} />
            <div className="content">
                <button className="toggle-menu">
                    {/* menu icon */}
                    <i className="fas fa-bars"></i>
                </button>
                <Aside course={course.data} />

                <div className="main-content">
                    <div className="title">
                        <h3>Konten Kursus</h3>
                    </div>
                    <div className="contentt">
                        <p>
                            Your course landing page is crucial to your success
                            on Udemy. If it’s done right, it can also help you
                            gain visibility in search engines like Google. As
                            you complete this section, think about creating a
                            compelling Course Landing Page that demonstrates why
                            someone would want to enroll in your course. Learn
                            more about creating your course landing page and
                            course title standards.
                        </p>

                        <div className="mt-4 row">
                            {sectionAndVideo.map((content, i) => (
                                <div key={i}>
                                    <div className="section-wrapper">
                                        <h5 className="d-inline">
                                            {content.section}{" "}
                                        </h5>
                                        {/*  button trash */}
                                        <button className="btn btn-transparent d-inline">
                                            <i className="fas fa-trash"></i>
                                        </button>
                                        <Video videos={content.videos} />
                                        {content.formvideo &&
                                            content.formvideo.map(
                                                (formvideo, index) => (
                                                    <>
                                                        <UploadVideo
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
                                                    </>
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
