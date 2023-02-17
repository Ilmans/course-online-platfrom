import { useForm } from "@inertiajs/react";

import React from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import BreadCrumb from "../../../Components/Dashboard/BreadCrumb";
import InputWithLabel from "../../../Components/Dashboard/InputWithLabel";
import HeadSeo from "../../../Components/HeadSeo";
import Toaster from "../../../Components/Libs/Toaster";
import Admin from "../../../Layouts/Admin";
import { __ } from "../../../Libs/Lang";

function Create({ page }) {
    const { data, setData, errors, processing, put } = useForm({
        title: page.title,
        subtitle: page.subtitle,
        details: page.details,
        status: page.status,
    });

    const handleChanges = (e) => {
        setData({ ...data, [e.target.name]: e.target.value });
    };

  

    const submit = (e) => {
        e.preventDefault();
        put(route("admin.page.update", page.id), {
            preserveScroll: true,
            preserveState: true,
        });
    };
    return (
        <>
            <HeadSeo title="Admin - Buat Halaman" />
            <BreadCrumb page={"Halaman"} subpage={"Buat Halaman"} />
            <Toaster />

            <div className="row">
                <div className="col-lg-10 mx-auto">
                    <div className="card">
                        <div className="card-header py-3 bg-transparent">
                            <h5 className="mb-0">Edit Halaman {page.title}</h5>
                        </div>
                        <div className="card-body">
                            <div className="border p-3 rounded">
                                <form onSubmit={submit} className="row g-3">
                                    <InputWithLabel
                                        label={"Judul"}
                                        col={"12"}
                                        placeholder={"Judul Halaman"}
                                        errors={errors}
                                        onChange={handleChanges}
                                        value={data.title}
                                        name={"title"}
                                    />
                                    <InputWithLabel
                                        label={"Sub Judul"}
                                        col={"12"}
                                        placeholder={"Sub Judul Halaman"}
                                        errors={errors}
                                        onChange={handleChanges}
                                        value={data.subtitle}
                                        name={"subtitle"}
                                    />

                                    <div className="col-12">
                                        <ReactQuill
                                            value={data.details}
                                            onChange={(e) =>
                                                setData({ ...data, details: e })
                                            }
                                            modules={{
                                                toolbar: [
                                                    [
                                                        "bold",
                                                        "italic",
                                                        "underline",
                                                    ],
                                                    [
                                                        { list: "ordered" },
                                                        { list: "bullet" },
                                                    ],
                                                    [
                                                        "blockquote",
                                                        "code-block",
                                                    ],
                                                ],
                                            }}
                                            formats={[
                                                "bold",
                                                "italic",
                                                "underline",
                                                "blockquote",
                                                "list",
                                                "bullet",
                                                "indent",
                                            ]}
                                        />
                                    </div>

                                    <div className="col-12">
                                        <label
                                            htmlFor=""
                                            className="form-label"
                                        >
                                            Status
                                        </label>
                                        <select
                                            name="status"
                                            id="status"
                                            className="form-select"
                                            onChange={handleChanges}
                                            value={data.status}
                                        >
                                            <option value="draft">Draft</option>
                                            <option value="published">
                                                publish
                                            </option>
                                        </select>
                                    </div>
                                    <div className="col-12">
                                        <button
                                            disabled={processing}
                                            className="btn btn-sm btn-dark px-4"
                                        >
                                            {__("Simpan")}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

Create.layout = (page) => <Admin children={page} />;
export default Create;
