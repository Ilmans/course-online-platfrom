import React, { useState } from "react";
import BreadCrumb from "../../../Components/Dashboard/Breadcrumb";
import HeadSeo from "../../../Components/HeadSeo";
import Toaster from "../../../Components/Libs/Toaster";
import Admin from "../../../Layouts/Admin";
import { __ } from "../../../Libs/Lang";
import ReviewContent from "./ReviewContent";
import Unpublish from "./Unpublish";
import ButtonWithConfirm from "../../../Components/ButtonWithConfirm";
import { router } from "@inertiajs/react";

function Review({ singlecourse, content }) {
    const { data: course } = singlecourse;
    const [processing, setProcessing] = useState(false);
    return (
        <>
            <HeadSeo title={course.name} />
            <Toaster />
            <BreadCrumb
                page="Kursus"
                subpage="review"
                icon="bi bi-grid-1x2-fill"
            />

            <div className="card">
                <div className="card-header py-3">
                    <div className="row g-3 align-items-center">
                        <div className="col-12 col-lg-5 col-md-6 me-auto">
                            <h5 className="mb-1">
                                {course.name}
                                <span
                                    className={` text-${
                                        course.status == "published"
                                            ? "success"
                                            : "secondary"
                                    } ms-2`}
                                >
                                    #{course.status}
                                    {course.status == "pending" && (
                                        <span className="text-sm">
                                            (Menunggu Persetujuan)
                                        </span>
                                    )}
                                </span>
                            </h5>
                            <p className="mb-0">
                                {__("Terakhir Update")} : {course.updated_at}
                            </p>
                        </div>

                        <div className="col-12 col-lg-4 col-6 col-md-3 ">
                            <ButtonWithConfirm
                                title={`Publish ${course.name}`}
                                text={`Apakah anda yakin ingin mempublish ${course.name} ?  `}
                                textConfirm="Publish"
                                onConfirm={() => {
                                    setProcessing(true);
                                    router.put(
                                        route("admin.course.set", {
                                            course: course.id,
                                            status: "published",
                                        }),
                                        {},
                                        {
                                            preserveState: true,
                                            preserveScroll: true,
                                            onSuccess: () => {
                                                setProcessing(false);
                                            },
                                        }
                                    );
                                }}
                            >
                                <button
                                    disabled={processing}
                                    className="btn btn-primary"
                                >
                                    {processing ? (
                                        <i className="fa fa-spinner fa-spin" />
                                    ) : (
                                        <>{__("Publish")}</>
                                    )}
                                </button>
                            </ButtonWithConfirm>

                            <Unpublish
                                disabled={
                                    course.status == "draft" ||
                                    course.status == "unpublished" ||
                                    processing
                                }
                                variant="warning"
                                course={course}
                                status="unpublish"
                                children="Unpublish/Reject"
                            />
                        </div>
                    </div>
                </div>
                <div className="card-body">
                    <div className="row row-cols-1 row-cols-xl-2 row-cols-xxl-3">
                        <div className="col">
                            <div className="card border shadow-none radius-10">
                                <div className="card-body">
                                    <div className="d-flex align-items-center gap-3">
                                        <div className="icon-box bg-light-primary border-0">
                                            <i className="bi bi-person text-primary" />
                                        </div>
                                        <div className="info">
                                            <h6 className="mb-2">
                                                {__("Instruktur")}
                                            </h6>
                                            <p className="mb-1">
                                                {course.instructor.name}
                                            </p>
                                            <p className="mb-1">
                                                {course.instructor.email}
                                            </p>
                                            <p className="mb-1">
                                                {course.instructor.phone}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col">
                            <div className="card border shadow-none radius-10">
                                <div className="card-body">
                                    <div className="d-flex align-items-center gap-3">
                                        <div className="icon-box bg-light-success border-0">
                                            <i className="fa fa-clipboard text-success" />
                                        </div>
                                        <div className="info">
                                            <h6 className="mb-2">Summary</h6>
                                            <p className="mb-1">
                                                <strong>Total Video</strong> :{" "}
                                                {course.summary.total_videos}
                                            </p>
                                            <p className="mb-1">
                                                <strong>Total Peserta</strong> :
                                                {course.summary.total_students}
                                            </p>
                                            <p className="mb-1">
                                                <strong>Durasi</strong> :{" "}
                                                {course.summary.total_duration}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col">
                            <div className="card border shadow-none radius-10">
                                <div className="card-body">
                                    <div className="d-flex align-items-center gap-3">
                                        <div className="icon-box bg-light-danger border-0">
                                            <i className="bi bi-credit-card-2-front text-danger" />
                                        </div>
                                        <div className="info">
                                            <h6 className="mb-2">
                                                {__("Price")}
                                            </h6>
                                            <p className="mb-1">
                                                <strong>RP</strong> :{" "}
                                                {course.price.toLocaleString()}
                                            </p>
                                            <p className="mb-1">
                                                <strong>Diskon</strong> :{" "}
                                                {course.discount
                                                    ? course.discount.percentage
                                                    : "Tidak memiliki diskon"}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/*end row*/}
                    <div className="row">
                        <div className="col-12 col-lg-8">
                            <div className="card border shadow-none radius-10">
                                <div className="card-body">
                                    <h5>Tentang Kursus Ini</h5>
                                    <div>{course.about}</div>
                                </div>
                                <div className="card-body">
                                    <h5>Deskripsi</h5>
                                    <div
                                        dangerouslySetInnerHTML={{
                                            __html: course.details,
                                        }}
                                    />
                                </div>
                                <div className="card-body">
                                    <ReviewContent
                                        course={course}
                                        content={content}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="col-12 col-lg-4">
                            <div className="card border shadow-none bg-light radius-10">
                                <div className="card-body">
                                    <div className="d-flex align-items-center mb-2">
                                        <div>
                                            <h5 className="mb-0">
                                                Requirements
                                            </h5>
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-center ">
                                        <div>
                                            {JSON.parse(
                                                course.requirements
                                            ).map((requirement, i) => (
                                                <p key={i} className="mb-0">
                                                    {requirement}
                                                </p>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-center mb-2 mt-4">
                                        <div>
                                            <h5 className="mb-0">
                                                Yang akan di pelajari
                                            </h5>
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-center ">
                                        <div>
                                            {JSON.parse(course.will_learn).map(
                                                (will, i) => (
                                                    <p key={i} className="mb-0">
                                                        {will}
                                                    </p>
                                                )
                                            )}
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-center mb-2 mt-4">
                                        <div>
                                            <h5 className="mb-0">Lainnya</h5>
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-center ">
                                        <div>
                                            <p>Bahasa : {course.language}</p>
                                            <p>Level : {course.level}</p>
                                            <p>Kategori : {course.category}</p>
                                            <p>
                                                {" "}
                                                Sub Kategori :{" "}
                                                {course.subcategories.join(
                                                    ", "
                                                )}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/*end row*/}
                </div>
            </div>
        </>
    );
}

Review.layout = (page) => <Admin children={page} />;
export default Review;
