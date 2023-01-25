import React from "react";
import App from "@/Layouts/App";
import ContentList from "@/Components/Course/ContentList";
import Tabs from "../../../Components/Tabs";
import Skeleton from "react-loading-skeleton";
import useLoading from "@/Hooks/useLoading";
import AbsoluteLoad from "../../../Components/AbsoluteLoad";
import { router } from "@inertiajs/react";
import InstructorArea from "../../../Components/Course/InstructorArea";
import { __ } from "../../../Libs/lang";
import PlayVideo from "./PlayVideo";
function Learn({ content, video, course, next, instructor }) {
    const loading = useLoading([]);
    return (
        <div className="rbt-style-guide-area ">
            <div className="row ">
                <div className="col-lg-3">
                    <div className="rbt-default-sidebar2 sticky-top rbt-shadow-box2 ">
                        <div className="inner">
                            {loading && <AbsoluteLoad />}
                            <ContentList
                                content={content}
                                onlyTitle={true}
                                courseSlug={course.data.slug}
                                activeSection={
                                    content.find(
                                        (item) => item.section == video.section
                                    ).id
                                }
                                activeVideo={video.id}
                            />
                        </div>
                    </div>
                </div>
                <div className="col-lg-9">
                    <div
                        id="colorPalette"
                        className="rbt-elements-area bg-color-white rbt-shadow-box mb--60"
                    >
                        <div className="">
                            <div className="row g-5 ">
                                {loading ? (
                                    <Skeleton height={500} />
                                ) : (
                                    <>
                                        <PlayVideo
                                            slug={course.data.slug}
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
                                                    next.order_num,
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
                            <div class="row g-5 mt-5">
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
                                                <div className="col-4">
                                                    <p>Menurut Angka : </p>
                                                </div>
                                                <div className="col-6">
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
                                                <div className="col-4">
                                                    <p>Deskripsi</p>
                                                </div>
                                                <div className="col-6">
                                                    <div
                                                        dangerouslySetInnerHTML={{
                                                            __html: course.data
                                                                .details,
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                            <div className="row py-4">
                                                <div className="col-12">
                                                    <InstructorArea
                                                        instructor={instructor}
                                                        withSummary={false}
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
