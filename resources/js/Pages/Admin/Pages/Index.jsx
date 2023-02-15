import React from "react";
import BreadCrumb from "../../../Components/Dashboard/BreadCrumb";
import HeadSeo from "../../../Components/HeadSeo";
import Admin from "../../../Layouts/Admin";
import { __ } from "../../../Libs/Lang";
import NoData from "../../../Components/NoData";
import { Link, router } from "@inertiajs/react";
import Toaster from "../../../Components/Libs/Toaster";
function Index({ pages }) {
    return (
        <>
            <HeadSeo title="Admin - Pages" />
            <BreadCrumb page={"Pengaturan"} subpage={"Halaman"} />
            <Toaster />
            <div className="row">
                <div className="col-12 col-lg-12 d-flex">
                    <div className="card w-100">
                        <div className="card-header py-3">
                            <div className="row g-3">
                                <div className="col-lg-4 col-md-6 me-auto">
                                    <div className="ms-auto position-relative">
                                        <h5>Halaman</h5>
                                    </div>
                                </div>

                                <div className="col-lg-2 col-6 col-md-4 ">
                                    <Link
                                        href={route("admin.page.create")}
                                        className="btn btn-sm btn-dark"
                                    >
                                        <i className="bi bi-plus" />{" "}
                                        {__("Tambah Halaman")}
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div className="card-body">
                            <div className="table-responsive">
                                <table className="table align-middle">
                                    <thead className="table-light">
                                        <tr>
                                            <th>{__("Judul")}</th>

                                            <th>{__("Status")}</th>
                                            <th>{__("Dibuat Pada")}</th>
                                            <th>{__("Terakhir diperbarui")}</th>

                                            <th>{__("Aksi")}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {pages.length == 0 && (
                                            <tr>
                                                <td colSpan="5">
                                                    <NoData button={false} />
                                                </td>
                                            </tr>
                                        )}
                                        {pages.map((page) => (
                                            <tr key={page.id}>
                                                <td>{page.title}</td>

                                                <td>
                                                    {page.status == "draft" && (
                                                        <span className="badge bg-warning">
                                                            {__("Draft")}
                                                        </span>
                                                    )}
                                                    {page.status ==
                                                        "published" && (
                                                        <span className="badge bg-success">
                                                            {__("Publish")}
                                                        </span>
                                                    )}
                                                </td>
                                                <td>{page.created_at}</td>
                                                <td>{page.updated_at}</td>
                                                <td>
                                                    <Link
                                                        href={route(
                                                            "admin.page.edit",
                                                            page.id
                                                        )}
                                                        className="btn "
                                                    >
                                                        <i className="bi bi-pencil text-warning" />{" "}
                                                    </Link>
                                                    <button
                                                        onClick={() => {
                                                            router.delete(
                                                                route(
                                                                    "admin.page.destroy",
                                                                    page.id
                                                                ),
                                                                {
                                                                    preserveScroll: true,
                                                                    preserveState: true,
                                                                }
                                                            );
                                                        }}
                                                        className="btn "
                                                    >
                                                        <i className="bi bi-trash text-danger" />{" "}
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

Index.layout = (page) => <Admin children={page} />;
export default Index;
