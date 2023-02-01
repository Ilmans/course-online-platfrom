import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import React, { useEffect, useState } from "react";
import "../../../../scss/managecourse.scss";
import { Link, router, useForm } from "@inertiajs/react";
import Categories from "./Categories";
import DynamicInput from "../../../Components/DashboardComponents/DynamicInput";
import Thumbnail from "./Thumbnail";
import Toaster from "../../../Components/Libs/Toaster";
import { __ } from "../../../Libs/Lang";
import Aside from "../../../Layouts/ManageCourse/Aside";
import Header from "../../../Layouts/ManageCourse/Header";

function Basic({ course, categories }) {
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        setTimeout(() => {
            setLoading(false);
        }, 500);
    }, []);
    const { data, setData, processing, errors, post } = useForm({
        name: course.data.name,
        details: course.data.details,
        about: course.data.about,
        language: course.data.language,
        level: course.data.level,
        category: course.data.category_id,
        subcategories: course.data.subcategories,
        requirements: course.data.requirements,
        old_thumbnail: course.data.thumbnail,
        thumbnail: null,
        will_learn: course.data.will_learn,
        price: course.data.price,
        discount: course.data.discount,
        discount_end: course.data.discount_end,
    });

    const [oldData, setOldData] = useState(data);

 
    const onChange = (e) => {
        errors[e.target.name] && delete errors[e.target.name];
        setData(e.target.name, e.target.value);
    };

    const submit = (e) => {
        e.preventDefault();
        if (processing) return;
        post(route("instructor.course.basics.update", course.data.id), {
            preserveScroll: true,
            preserveState: true,
            
        });
    };

    return (
        <>
         <Header data={data} oldData={oldData} course={course} processing={processing}  submit={submit} />
            {loading ? (
                <>
                    <div className="row mt-4 p-4 spinnerwrapper">
                        <i className="fa fa-spinner fa-spin fa-3x fa-fw" />
                    </div>
                </>
            ) : (
                <>
                    <div className="content">
                        <button className="toggle-menu">
                            {/* menu icon */}
                            <i className="fas fa-bars"></i>
                        </button>
                        <Aside course={course.data} />

                        <div className="main-content">
                            <div className="title">
                                <h3>Informasi Kursus</h3>
                            </div>

                            <div className="contentt">
                                <p>
                                    Your course landing page is crucial to your
                                    success on Udemy. If it’s done right, it can
                                    also help you gain visibility in search
                                    engines like Google. As you complete this
                                    section, think about creating a compelling
                                    Course Landing Page that demonstrates why
                                    someone would want to enroll in your course.
                                    Learn more about creating your course
                                    landing page and course title standards.
                                </p>
                                <div className="form-group mt-4">
                                    <label htmlFor="title">Judul Kursus</label>
                                    <input
                                        onChange={onChange}
                                        name="name"
                                        value={data.name}
                                        type="text"
                                        className={`input-form ${
                                            errors.name && "has-error"
                                        }`}
                                    />
                                    {errors.name && (
                                        <p className="error">{errors.name}</p>
                                    )}
                                </div>
                                <div className="form-group">
                                    <label htmlFor="title">
                                        Singkat Tentang Kursus
                                    </label>
                                    <textarea
                                        value={data.about}
                                        onChange={onChange}
                                        name="about"
                                        rows={4}
                                        className={`input-form ${
                                            errors.about && "has-error"
                                        }`}
                                    />
                                    {errors.about && (
                                        <p className="error">{errors.about}</p>
                                    )}
                                </div>
                                <div className="form-group">
                                    <label htmlFor="title">
                                        Deskripsi Kursus
                                    </label>
                                    <ReactQuill
                                        theme="snow"
                                        onChange={(value) =>
                                            setData({ ...data, details: value })
                                        }
                                        value={data.details}
                                        style={{
                                            border: `${
                                                errors.details &&
                                                "1px solid red"
                                            } `,
                                        }}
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
                                    {errors.details && (
                                        <p className="error">
                                            {errors.details}
                                        </p>
                                    )}
                                </div>
                                <label className="mt-4" htmlFor="">
                                    Info{" "}
                                </label>
                                <div className="form-group row">
                                    <div className="col-6">
                                        <select
                                            className="input-form"
                                            id="bahasa"
                                            name="language"
                                            onChange={onChange}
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
                                            className={`input-form ${
                                                errors.level && "has-error"
                                            }`}
                                            name="level"
                                            onChange={onChange}
                                            value={data.level}
                                            id="level"
                                        >
                                            <option value="" disabled selected>
                                                {" "}
                                                Pilih Level
                                            </option>
                                            <option value="beginner">
                                                Beginner
                                            </option>
                                            <option value="intermediate">
                                                Intermediate
                                            </option>
                                            <option value="expert">
                                                Advanced
                                            </option>
                                        </select>
                                        {errors.level && (
                                            <p className="error">
                                                {errors.level}
                                            </p>
                                        )}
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
                                            errors={errors}
                                            value={data.requirements}
                                            min={2}
                                            max={5}
                                            col={12}
                                            name="requirements"
                                            setData={setData}
                                            data={data}
                                        />
                                    </div>
                                    <div className="col-6">
                                        <DynamicInput
                                            errors={errors}
                                            value={data.will_learn}
                                            setData={setData}
                                            data={data}
                                            min={2}
                                            max={5}
                                            col={12}
                                            name="will_learn"
                                        />
                                    </div>
                                </div>
                                <label htmlFor="" className="mt-4">
                                    Gambar Kursus
                                </label>
                                <Thumbnail data={data} setData={setData} />
                                <div className=" mt-4 ">
                                    <label htmlFor="title">
                                        Harga & Diskon
                                    </label>
                                    <div className="form-group row">
                                        <div className="col-4">
                                            <input
                                                onChange={onChange}
                                                name="price"
                                                value={data.price}
                                                type="number"
                                                placeholder="price"
                                                className="input-form"
                                            />
                                        </div>
                                        <div className="col-4">
                                            <input
                                                onChange={onChange}
                                                name="discount"
                                                value={data.discount}
                                                type="number"
                                                max={90}
                                                placeholder="discount (%)"
                                                className="input-form"
                                            />
                                        </div>
                                        <div className="col-4">
                                            <input
                                                onChange={onChange}
                                                name="discount_end"
                                                value={data.discount_end}
                                                type="date"
                                                max={90}
                                                placeholder="discount (%)"
                                                className={`input-form ${
                                                    errors.discount_end &&
                                                    "error"
                                                }`}
                                            />
                                            {errors.discount_end && (
                                                <p className="error">
                                                    {errors.discount_end}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </>
    );
}

export default Basic;
