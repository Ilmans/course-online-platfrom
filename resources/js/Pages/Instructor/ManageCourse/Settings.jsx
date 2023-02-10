import React from "react";
import Aside from "../../../Layouts/ManageCourse/Aside";
import Header from "../../../Layouts/ManageCourse/Header";
import { __ } from "../../../Libs/Lang";
import ButtonWithConfirm from "../../../Components/ButtonWithConfirm";
import { router } from "@inertiajs/react";
function Settings({ course }) {
    return (
        <>
            <Header
                duration={course.data.duration}
                course={course}
                hideButton={true}
            />

            <div className="content">
                <button className="toggle-menu">
                    {/* menu icon */}
                    <i className="fas fa-bars"></i>
                </button>
                <Aside course={course.data} />

                <div className="main-content">
                    <div className="title">
                        <h3>{__("Pengaturan Kursus")}</h3>
                    </div>

                    <div className="contentt">
                        <div className="status">
                            <h5 className="text-bold">{__("Status Kursus")}</h5>
                            {course.data.status == "draft" && (
                                <p>
                                    Kursus ini berstatus Draft dan tidak di
                                    publikasikan
                                </p>
                            )}
                            {course.data.status == "published" && (
                                <p> Kursus ini telah di publikasikan</p>
                            )}
                            {course.data.status == "pending" && (
                                <p> Kursus ini sedang menunggu persetujuan</p>
                            )}
                            {course.data.status == "unpublished" && (
                                <p>
                                    {" "}
                                    Kursus ini tidak di publikasikan atas
                                    penolakan admin, perbaiki data yang admin
                                    minta untuk mengajukan kembali
                                </p>
                            )}
                        </div>

                        <div className="d-flex mt-4 ">
                            <div className="col-3">
                                <ButtonWithConfirm
                                    disabled={course.data.status != "published"}
                                    title={__("Batal Publikasikan Kursus")}
                                    text={__(
                                        "Apakah anda yakin ingin membatalkan publikasi kursus ini? ( Kursus akan di tinjau ulang jika anda ingin mempublikasikan kembali )"
                                    )}
                                    onConfirm={() => {
                                        router.put(
                                            route(
                                                "instructor.course.unpublish",
                                                course.data.id
                                            ),
                                            {
                                                preserveState: true,
                                                preserveScroll: true,
                                            }
                                        );
                                    }}
                                >
                                    <button
                                        disabled={
                                            course.data.status ==
                                                "unpublished" ||
                                            course.data.status == "draft"
                                        }
                                        className="btn btn-outline-dark"
                                    >
                                        <>{__("Jadikan Draft/Unpublish")} </>
                                    </button>
                                </ButtonWithConfirm>
                            </div>
                            <div className="col-6">
                                <h6 className="text-lg">
                                    Peserta baru tidak dapat menemukan kursus
                                    Anda dari pencarian, tetapi peserta lama
                                    tetap dapat mengakses konten.
                                </h6>
                            </div>
                        </div>
                        <div className="d-flex mt-4 ">
                            <div className="col-3">
                                <ButtonWithConfirm
                                    disabled={course.data.status != "draft"}
                                    title={__("Hapus Kursus")}
                                    text={__(
                                        "Apakah anda yakin ingin menghapus kursus ini? ( Kursus tidak dapat di kembalikan lagi )"
                                    )}
                                    onConfirm={() => {
                                        router.delete(
                                            route(
                                                "instructor.course.delete",
                                                course.data.id
                                            ),
                                            {}
                                        );
                                    }}
                                >
                                    <button className="btn btn-dark">
                                        {" "}
                                        {__("Hapus Kursus")}{" "}
                                    </button>
                                </ButtonWithConfirm>
                            </div>
                            <div className="col-6">
                                <h6 className="text-lg">
                                    Kami menjanjikan akses seumur hidup untuk
                                    peserta, jadi kursus tidak dapat dihapus
                                    jika sudah ada peserta yang mendaftar.
                                </h6>
                            </div>
                        </div>
                        <hr className="mt-4" />
                        <div className="row">
                            <div className="col-12">
                                <h5 className="text-bold">
                                    {__("Pesan Penolakan dari Admin")}
                                </h5>
                            </div>
                            <div className="col-12">
                                {course.data.message ? (
                                    <div
                                        dangerouslySetInnerHTML={{
                                            __html: course.data.message,
                                        }}
                                    />
                                ) : (
                                    <p>Tidak ada pesan penolakan</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Settings;
