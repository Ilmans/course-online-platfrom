import React, { useEffect } from "react";
import App from "@/Layouts/App";
import ContentList from "@/Components/Course/ContentList";
import Tabs from "../../../Components/Tabs";
import Skeleton from "react-loading-skeleton";
import useLoading from "../../../Hooks/UseLoading";
import { router } from "@inertiajs/react";
import InstructorArea from "../../../Components/Course/InstructorArea";
import Toaster from "../../../Components/Libs/Toaster";
import { __ } from "../../../Libs/Lang";
import PlayVideo from "./PlayVideo";

function Learn({ content, video, course, next, instructor, info_review_user }) {
    const loading = useLoading([]);

    const reload = (only) => {
        router.reload({
            only: only,
        });
    };

    // useEffect(() => {
    //     if (content === undefined) {

    //         setTimeout(() => {
    //             reload(["content"]);
    //         }, 0);
    //     }
    // }, []);

    const [mobileShowContent, setMobileShowContent] = React.useState(false);
    return (
        <div className="rbt-style-guide-area ">
            <Toaster />
            <div className="row ">
                <div className="col-lg-3">
                    <div
                        className={`rbt-default-sidebar2 content-video ${
                            mobileShowContent ? "show" : ""
                        } sticky-top rbt-shadow-box2 `}
                    >
                        <div className="inner">
                            <button
                                onClick={() => setMobileShowContent(false)}
                                className="btn btn-lg btn-transparent btn-show-content"
                            >
                                <i className="feather-arrow-left" />
                            </button>
                            {content == undefined ? (
                                <Skeleton count={10} height={50} />
                            ) : (
                                <ContentList
                                    content={content}
                                    onlyTitle={true}
                                    courseSlug={
                                        course == undefined
                                            ? ""
                                            : course.data.slug
                                    }
                                    activeSection={
                                        content.find(
                                            (item) =>
                                                item.section == video.section
                                        ).id
                                    }
                                    activeVideo={video.id}
                                />
                            )}
                        </div>
                    </div>
                </div>
                <div className="col-lg-9">
                    <button
                        onClick={() => setMobileShowContent(!mobileShowContent)}
                        className="btn btn-sm btn-secondary m-4 px-4 btn-show-content"
                    >
                        <i className="feather-arrow-right" />
                        Show Content
                    </button>
                    <div
                        id="colorPalette"
                        className="rbt-elements-area bg-color-white rbt-shadow-box mb--60"
                    >
                        <div className="">
                            <div className="row g-5 ">
                                {!loading && (
                                    <>
                                        <PlayVideo
                                            course={course.data}
                                            next={next}
                                            video={video}
                                        />
                                    </>
                                )}
                            </div>
                            <div className="row g-5 mt-2">
                                <div className="col-7 ">
                                    <h4>{video.title}</h4>
                                </div>
                                <div className="col-3 offset-2">
                                    <button
                                        onClick={() => {
                                            router.visit(
                                                route("course.learn", [
                                                    course.data.slug,
                                                    next.slug,
                                                ])
                                            );
                                        }}
                                        type="submit"
                                        className="rbt-btn btn-md hover-icon-reverse   w-100"
                                    >
                                        <span className="icon-reverse-wrapper">
                                            <span className="btn-text">
                                                {__("Video Selanjutnya")}
                                            </span>
                                            <span className="btn-icon">
                                                <i className="feather-arrow-right" />
                                            </span>
                                        </span>
                                    </button>
                                </div>
                            </div>
                            <div className="row g-5 mt-5">
                                <Tabs activeTab={"aboutcourse"}>
                                    <Tabs.Tab
                                        title="Tentang Kursus"
                                        id="aboutcourse"
                                    >
                                        <div>
                                            <div className="row ">
                                                <h4 className="title">
                                                    {__("Tentang Kursus Ini")}
                                                </h4>
                                                <p className="mt-4 subtitle">
                                                    {course.data.about}
                                                </p>
                                            </div>
                                            <hr className="mt-5" />
                                            <div className="row align-items-center py-4">
                                                <div className="col-lg-12 col-sm-4">
                                                    <p>Menurut Angka : </p>
                                                </div>
                                                <div className="col-lg-12 col-sm-6">
                                                    <p>
                                                        <i className="feather-activity" />{" "}
                                                        Tingkat Keahlian :{" "}
                                                        {course.data.level}
                                                    </p>
                                                    <p>
                                                        <i className="feather-users" />{" "}
                                                        Peserta :{" "}
                                                        {
                                                            course.data.summary
                                                                .total_students
                                                        }{" "}
                                                        Peserta
                                                    </p>
                                                    {/* language */}
                                                    <p>
                                                        <i className="feather-globe" />{" "}
                                                        Bahasa :{" "}
                                                        {course.data.language}
                                                    </p>
                                                    {/* duration */}
                                                    <p>
                                                        <i className="feather-clock" />{" "}
                                                        Durasi :{" "}
                                                        {
                                                            course.data.summary
                                                                .total_duration
                                                        }
                                                    </p>
                                                </div>
                                            </div>
                                            <hr />
                                            <div className="row py-4">
                                                <div className="col-sm-4 col-lg-12">
                                                    <p>Deskripsi</p>
                                                </div>
                                                <div className="col-sm-6 col-lg-12">
                                                    <div
                                                        dangerouslySetInnerHTML={{
                                                            __html: course.data
                                                                .details,
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </Tabs.Tab>
                                    <Tabs.Tab
                                        title="Deskripsi Video"
                                        id="descriptionvideo"
                                    >
                                        <p>{video.description}</p>
                                    </Tabs.Tab>
                                    <Tabs.Tab
                                        title="Instruktur"
                                        id="instructor"
                                        onClick={() => {
                                            reload(["instructor"]);
                                        }}
                                    >
                                        <div className="row py-4">
                                            <div className="col-12">
                                                <InstructorArea
                                                    instructor={
                                                        instructor == undefined
                                                            ? undefined
                                                            : instructor.data
                                                    }
                                                    withSummary={true}
                                                    isStudent={
                                                        info_review_user.is_student
                                                    }
                                                    userreview={
                                                        info_review_user.review
                                                    }
                                                />
                                            </div>
                                        </div>
                                    </Tabs.Tab>
                                </Tabs>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

Learn.layout = (page) => <App children={page} title="Learn" footer={false} />;
export default Learn;
