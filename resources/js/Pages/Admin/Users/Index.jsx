import React, { useCallback, useEffect } from "react";
import Admin from "../../../Layouts/Admin";
import HeadSeo from "../../../Components/HeadSeo";
import BreadCrumb from "../../../Components/Dashboard/BreadCrumb";
import { __ } from "../../../Libs/Lang";
import { Link, router } from "@inertiajs/react";
import ButtonWithConfirm from "../../../Components/ButtonWithConfirm";
import Toaster from "../../../Components/Libs/Toaster";
import { debounce } from "lodash";
function Index({ users, filters }) {
    const search = debounce(
        useCallback((e) => {
            router.reload({
                only: ["users"],
                data: { search: e.target.value },
            });
        }, 500),
        500
    );

    useEffect(() => {
        setTimeout(() => {
            router.reload({
                only: ["users"],
            });
        }, 0);
    }, [filters.sort]);

    return (
        <>
            <HeadSeo title="Users" />
            <Toaster />
            <BreadCrumb page={"Users"} subpage={"List"} />
            <div className="card">
                <div className="card-body">
                    <div className="d-flex align-items-center">
                        <h5 className="mb-0">{__("Daftar Pengguna")}</h5>
                        <form className="ms-auto position-relative">
                            <div className="position-absolute top-50 translate-middle-y search-icon px-3">
                                <i className="bi bi-search" />
                            </div>
                            <input
                                className="form-control ps-5"
                                type="text"
                                onChange={search}
                                placeholder="search"
                                defaultValue={filters.search}
                            />
                        </form>
                        {/* <div className="col-2 mx-4">
                            <select
                                defaultValue={filters.sort}
                                className="form-select"
                            >
                                <option value="all">{__("Terbaru")}</option>
                                <option value="many_course"> Terbanyak</option></option></option></option></option></option>
                                <option value="student">Student</option>
                            </select>
                        </div> */}
                    </div>
                    <div className="table-responsive mt-3">
                        <table className="table align-middle">
                            <thead className="table-secondary">
                                <tr>
                                    <th>#</th>
                                    <th>{__("Nama")} </th>
                                    <th>{__("Email")} </th>
                                    <th>{__("Nomor hp")} </th>

                                    <th>{__("Level")} </th>
                                    <th>{__("Aksi")} </th>
                                </tr>
                            </thead>
                            <tbody>
                                {users == undefined ? (
                                    <>
                                        <div className="row mt-4 p-4 d-flex justify-content-center">
                                            <i className="fa fa-spinner fa-spin fa-3x fa-fw" />
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        {users.data.map((user) => (
                                            <tr key={user.id}>
                                                <td>1</td>
                                                <td>
                                                    <div className="d-flex align-items-center gap-3 cursor-pointer">
                                                        <img
                                                            src={user.image}
                                                            className="rounded-circle"
                                                            width={44}
                                                            height={44}
                                                            alt=""
                                                        />
                                                        <div className>
                                                            <p className="mb-0">
                                                                {user.name}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td>{user.email}</td>
                                                <td>{user.phone}</td>

                                                <td>
                                                    <span
                                                        className={`badge bg-${
                                                            user.role ===
                                                            "instructor"
                                                                ? "success"
                                                                : "primary"
                                                        }`}
                                                    >
                                                        {user.role}
                                                    </span>
                                                </td>
                                                <td>
                                                    <div className="table-actions d-flex align-items-center gap-3 fs-6">
                                                        <Link
                                                            href={route(
                                                                "admin.user.edit",
                                                                user.id
                                                            )}
                                                            className="text-warning"
                                                            data-bs-toggle="tooltip"
                                                            data-bs-placement="bottom"
                                                            title="Edit"
                                                        >
                                                            <i className="bi bi-pencil-fill" />
                                                        </Link>
                                                        <ButtonWithConfirm
                                                            text={
                                                                "Anda yakin ingin menghapus user ini? semua data terkait user ini akan terhapus"
                                                            }
                                                            title={`Hapus ${user.name}`}
                                                            onConfirm={() => {
                                                                router.delete(
                                                                    route(
                                                                        "admin.user.destroy",
                                                                        user.id
                                                                    ),

                                                                    {
                                                                        preserveState: true,
                                                                        preserveScroll: true,
                                                                        only: [
                                                                            "users",
                                                                            "flash",
                                                                        ],
                                                                        replace: true,
                                                                    }
                                                                );
                                                            }}
                                                        >
                                                            <butotn
                                                                className="text-danger"
                                                                data-bs-toggle="tooltip"
                                                                data-bs-placement="bottom"
                                                                title="delete"
                                                            >
                                                                <i className="bi bi-trash-fill" />
                                                            </butotn>
                                                        </ButtonWithConfirm>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
}

Index.layout = (page) => <Admin children={page} />;
export default Index;
