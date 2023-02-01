import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import React from "react";
import "../../../../scss/managecourse.scss";
import { Link, useForm } from "@inertiajs/react";
import Categories from "./Categories";
import DynamicInput from "../../../Components/DashboardComponents/DynamicInput";
function Basic({ course, categories }) {
    const { data, setData, processing, errors, post } = useForm({
        name: course.data.name,
        details: course.data.details,
        about: course.data.about,
        language: course.data.language,
        level: course.data.level,
        category: course.data.category_id,
        subcategories: course.data.subcategories,
        requirements: course.data.requirements,
    });

    return (
        <>
            <header>
                <div className="left">
                    <Link>
                        {/*  back icon */}
                        <i className="fas fa-arrow-left"></i> Kembali ke kursus
                    </Link>
                    <p className="course-title">{course.data.name}</p>
                    <button className="status">{course.data.status}</button>
                    <p className="duration">0m of video uploadd</p>
                </div>
                <div className="right">
                    <button className="btn btn-dark">Publish</button>
                </div>
            </header>

            <div className="content">
                <button className="toggle-menu">
                    {/* menu icon */}
                    <i className="fas fa-bars"></i>
                </button>
                <aside className="sidebar-menu ">
                    <h3>Menu</h3>
                    <ul className="list-menu">
                        {/* circle check icon */}
                        <li className="active">
                            <i className="fas fa-check-circle"></i> Basic
                        </li>
                        {/* uncheck */}
                        <li>
                            <i className="far fa-circle"></i> Description
                        </li>
                        <li>
                            <i className="far fa-circle"></i> Content
                        </li>
                    </ul>
                </aside>

                <div className="main-content">
                    <div className="title">
                        <h3>Informasi Kursus</h3>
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
                        <div className="form-group mt-4">
                            <label htmlFor="title">Judul Kursus</label>
                            <input
                                value={data.name}
                                type="text"
                                className="input-form"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="title">
                                Singkat Tentang Kursus
                            </label>
                            <textarea
                                value={data.about}
                                rows={4}
                                className="input-form"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="title">Deskripsi Kursus</label>
                            <ReactQuill
                                theme="snow"
                                value={data.details}
                                modules={{
                                    toolbar: [
                                        ["bold", "italic", "underline"],
                                        [
                                            { list: "ordered" },
                                            { list: "bullet" },
                                        ],
                                        ["blockquote", "code-block"],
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
                        <label className="mt-4" htmlFor="">
                            Info{" "}
                        </label>
                        <div className="form-group row">
                            <div className="col-6">
                                <select
                                    className="input-form"
                                    name="bahasa"
                                    id="bahasa"
                                    value={data.language}
                                >
                                    <option value="" disabled selected>
                                        {" "}
                                        Pilih Bahasa
                                    </option>
                                    <option value="Indonesia">
                                        Bahasa Indonesia
                                    </option>
                                    <option value="Inggris">
                                        Bahasa Inggris
                                    </option>
                                </select>
                            </div>
                            <div className="col-6">
                                <select
                                    className="input-form"
                                    name="level"
                                    value={data.level}
                                    id="level"
                                >
                                    <option value="" disabled selected>
                                        {" "}
                                        Pilih Level
                                    </option>
                                    <option value="beginner">Beginner</option>
                                    <option value="intermediate">
                                        Intermediate
                                    </option>
                                    <option value="expert">Advanced</option>
                                </select>
                            </div>
                        </div>
                        <label className="mt-4" htmlFor="">
                            Category{" "}
                        </label>
                        <div className="form-group row">
                            <Categories
                                data={data}
                                setData={setData}
                                categories={categories}
                            />
                        </div>
                        <label className="mt-4" htmlFor="">
                            Requirements & Apa yang akan di pelajari{" "}
                        </label>
                        <div className="form-group row">
                            <div className="col-6">
                                <DynamicInput
                                    value={data.requirements}
                                    min={2}
                                    max={5}
                                    col={12}
                                    name="Requirements"
                                />
                            </div>
                            <div className="col-6">
                                <DynamicInput
                                    min={2}
                                    max={5}
                                    col={12}
                                    name="Apa yang akan di pelajari"
                                />
                            </div>
                        </div>
                        <label htmlFor="" className="mt-4">
                            Gambar Kursus
                        </label>
                        <div className="row">
                            <div className="col-6">
                                <img
                                    className="thumbnail-preview"
                                    src="https://s.udemycdn.com/course/750x422/placeholder.jpg"
                                    alt=""
                                />
                            </div>
                            <div className="col-6">
                                <p>
                                    Your promo video is a quick and compelling
                                    way for students to preview what they’ll
                                    learn in your course. Students considering
                                    your course are more likely to enroll if
                                    your promo video is well-made. Learn how to
                                    make your promo video awesome!
                                </p>
                                <input type="file" className="input-form" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Basic;
