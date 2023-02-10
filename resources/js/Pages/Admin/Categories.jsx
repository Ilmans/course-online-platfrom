import React from "react";
import Admin from "../../Layouts/Admin";
import HeadSeo from "../../Components/HeadSeo";
import BreadCrumb from "../../Components/Dashboard/BreadCrumb";
import { __ } from "../../Libs/Lang";
import Pagination from "../../Components/Dashboard/Pagination";
import ButtonWithConfirm from "../../Components/ButtonWithConfirm";
import Toaster from "../../Components/Libs/Toaster";
import { router, useForm } from "@inertiajs/react";

function Categories({ categories }) {
    const { data, setData, processing, post, errors } = useForm({
        name: "",
        parent_id: 0,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("admin.courses.categories.store"), {
            preserveScroll: true,
            preserveState: true,
        });
    };
    return (
        <>
            <HeadSeo title="Categories" />
            <Toaster />
            <BreadCrumb
                page="Kursus"
                subpage="Kategori"
                icon="bi bi-grid-1x2-fill"
            />
            <div className="card">
                <div className="card-header py-3">
                    <h6 className="mb-0">{__("Tambah Kursus Kategori")} </h6>
                </div>
                <div className="card-body">
                    <div className="row">
                        <div className="col-12 col-lg-4 d-flex">
                            <div className="card border shadow-none w-100">
                                <div className="card-body">
                                    <form
                                        onSubmit={submit}
                                        className="row g-3 needs-validations"
                                    >
                                        <div className="col-12">
                                            <label className="form-label">
                                                Name
                                            </label>
                                            <input
                                                value={data.name}
                                                onChange={(e) =>
                                                    setData({
                                                        ...data,
                                                        name: e.target.value,
                                                    })
                                                }
                                                type="text"
                                                className={`form-control ${
                                                    errors.name
                                                        ? "is-invalid"
                                                        : ""
                                                }`}
                                                placeholder="Category name"
                                            />
                                            {errors.name && (
                                                <div className="invalid-feedback">
                                                    {errors.name}
                                                </div>
                                            )}
                                        </div>

                                        <div className="col-12">
                                            <label className="form-label">
                                                Parent
                                            </label>
                                            <select
                                                onChange={(e) => {
                                                    setData({
                                                        ...data,
                                                        parent_id:
                                                            e.target.value,
                                                    });
                                                }}
                                                className="form-select"
                                            >
                                                <option selected value={0}>
                                                    {" "}
                                                    {__("Tanpa Parent")}{" "}
                                                </option>
                                                {categories.data
                                                    .filter(
                                                        (category) =>
                                                            category.parent_id ===
                                                            null
                                                    )
                                                    .map((category) => (
                                                        <option
                                                            value={category.id}
                                                        >
                                                            {" "}
                                                            {category.name}{" "}
                                                        </option>
                                                    ))}
                                            </select>
                                        </div>
                                        <div className="col-12">
                                            <div className="d-grid">
                                                <button
                                                    disabled={processing}
                                                    type="submit"
                                                    className="btn btn-primary"
                                                >
                                                    {processing ? (
                                                        <i className="fa fa-spinner fa-spin"></i>
                                                    ) : (
                                                        <>
                                                            {__(
                                                                "Tambah Kategori"
                                                            )}
                                                        </>
                                                    )}
                                                </button>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-lg-8 d-flex">
                            <div className="card border shadow-none w-100">
                                <div className="card-body">
                                    <div className="table-responsive">
                                        <table className="table align-middle">
                                            <thead className="table-light">
                                                <tr>
                                                    <th>ID</th>
                                                    <th>Parent</th>
                                                    <th>Name</th>

                                                    <th>Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {categories.data.map(
                                                    (category, i) => (
                                                        <tr>
                                                            <td>{i + 1}</td>
                                                            <td>
                                                                {category.parent
                                                                    ? category
                                                                          .parent
                                                                          .name
                                                                    : "-"}
                                                            </td>
                                                            <td>
                                                                {category.name}
                                                            </td>

                                                            <td>
                                                                <div className="d-flex align-items-center gap-3 fs-6">
                                                                    <ButtonWithConfirm
                                                                        title="Hapus"
                                                                        text="Apakah anda yakin ingin menghapus kategori ini?"
                                                                        onConfirm={() => {
                                                                            router.delete(
                                                                                route(
                                                                                    "admin.courses.categories.destroy",
                                                                                    category.id
                                                                                )
                                                                            );
                                                                        }}
                                                                    >
                                                                        <i className="bi bi-trash-fill text-danger" />
                                                                    </ButtonWithConfirm>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    )
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                    {categories.links && (
                                        <Pagination meta={categories.links} />
                                    )}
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

Categories.layout = (page) => <Admin children={page} />;
export default Categories;
