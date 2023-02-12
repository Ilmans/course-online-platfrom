import { router, useForm } from "@inertiajs/react";
import React from "react";
import BreadCrumb from "../../../Components/Dashboard/BreadCrumb";
import InputWithLabel from "../../../Components/Dashboard/InputWithLabel";
import HeadSeo from "../../../Components/HeadSeo";
import Toaster from "../../../Components/Libs/Toaster";
import Admin from "../../../Layouts/Admin";
import { __ } from "../../../Libs/Lang";
function Edit({ singleuser }) {
    const { data: user } = singleuser;
    console.log(user);
    const { data, setData, processing, put, errors } = useForm({
        email: user.email,
        username: user.username,
        first_name: user.first_name,
        last_name: user.last_name,
        phone: user.phone,
        work_as: user.work_as,
        bio: user.bio,
        skills: user.skills,
        balance: user.balance,
        new_password: "",
    });

    const submit = (e) => {
        e.preventDefault();
        put(route("admin.user.update", user.id), {
            preserveScroll: true,
            preserveState: true,
        });
    };

    const onChange = (e) => {
        setData(e.target.name, e.target.value);
    };
    return (
        <>
            <HeadSeo title={`Edit ${user.name}`} />
            <BreadCrumb page={"Users"} subpage={`Edit ${user.name}`} />
            <Toaster />
            <div>
                <div className="profile-cover"
                    style={{ backgroundImage: `url(${user.cover})` }}
                />
                <div className="row">
                    <div className="col-12 col-lg-8">
                        <div className="card shadow-sm border-0">
                            <div className="card-body">
                                <h5 className="mb-0">{data.name}</h5>
                                <hr />
                                <div className="card shadow-none border">
                                    <div className="card-header">
                                        <h6 className="mb-0">
                                            USER INFORMATION
                                        </h6>
                                    </div>
                                    <div className="card-body">
                                        <form className="row g-3  needs-validations">
                                            <InputWithLabel
                                                label="Email Adress"
                                                value={data.email}
                                                type="email"
                                                name={"email"}
                                                errors={errors}
                                                col={6}
                                                onChange={onChange}
                                            />
                                            <InputWithLabel
                                                errors={errors}
                                                label={"Username"}
                                                value={data.username}
                                                type={"text"}
                                                name={"phone"}
                                                col={6}
                                                onChange={onChange}
                                            />
                                            <InputWithLabel
                                                errors={errors}
                                                label={"Nama Depan"}
                                                value={data.first_name}
                                                type={"text"}
                                                name={"first_name"}
                                                col={6}
                                                onChange={onChange}
                                            />
                                            <InputWithLabel
                                                errors={errors}
                                                label={"Nama Belakang"}
                                                value={data.last_name}
                                                type={"text"}
                                                name={"last_name"}
                                                col={6}
                                                onChange={onChange}
                                            />
                                            <InputWithLabel
                                                errors={errors}
                                                label={"Nomor HP"}
                                                value={data.phone}
                                                type={"number"}
                                                name={"phone"}
                                                col={6}
                                                onChange={onChange}
                                            />
                                            <InputWithLabel
                                                errors={errors}
                                                label={"Jumlah Saldo"}
                                                value={data.balance}
                                                type={"number"}
                                                name={"balance"}
                                                col={6}
                                                onChange={onChange}
                                            />
                                        </form>
                                    </div>
                                </div>
                                <div className="card shadow-none border">
                                    <div className="card-header">
                                        <h6 className="mb-0">
                                            {__("LAINNYA")}
                                        </h6>
                                    </div>
                                    <div className="card-body">
                                        <form className="row g-3">
                                            <InputWithLabel
                                                errors={errors}
                                                label="Pekerjaan"
                                                col={12}
                                                type="text"
                                                name="work_as"
                                                value={data.work_as}
                                                onChange={onChange}
                                            />

                                            <InputWithLabel
                                                errors={errors}
                                                label="Skills"
                                                col={12}
                                                type="text"
                                                name="skills"
                                                value={data.skills}
                                                onChange={onChange}
                                            />

                                            <div className="col-12">
                                                <label className="form-label">
                                                    {__("Bio")}
                                                </label>
                                                <textarea
                                                    className={`form-control ${
                                                        errors.bio
                                                            ? "is-invalid"
                                                            : ""
                                                    }`}
                                                    rows={4}
                                                    cols={4}
                                                    value={data.bio}
                                                    name="bio"
                                                    onChange={onChange}
                                                />
                                                <div className="invalid-feedback">
                                                    {errors.bio
                                                        ? errors.bio
                                                        : ""}
                                                </div>
                                            </div>
                                            <InputWithLabel
                                                errors={errors}
                                                label={"Password Baru"}
                                                type={"password"}
                                                name={"new_password"}
                                                col={12}
                                                onChange={onChange}
                                            />
                                            <p>
                                                Biarkan kosong jika tidak ingin
                                                mengubah password
                                            </p>
                                        </form>
                                    </div>
                                </div>
                                <div className="text-start">
                                    <button
                                        disabled={processing}
                                        type="submit"
                                        onClick={submit}
                                        className="btn btn-primary px-4"
                                    >
                                        {processing && (
                                            <i className="bi bi-arrow-clockwise animate-spin me-2" />
                                        )}
                                        {__("Simpan Perubahan")}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-12 col-lg-4">
                        <div className="card shadow-sm border-0 overflow-hidden">
                            <div className="card-body">
                                <button
                                    onClick={() => {
                                        router.get(
                                            route(
                                                "admin.user.login_as",
                                                user.id
                                            )
                                        );
                                    }}
                                    className="btn btn-primary btn-sm mb-4"
                                >
                                    <i className="bi bi-arrow-right" /> Masuk ke
                                    area instruktur sebagai {user.username}
                                </button>
                                <div className="profile-avatar text-center">
                                    <img
                                        src={user.image}
                                        className="rounded-circle shadow"
                                        width={120}
                                        height={120}
                                        alt=""
                                    />
                                </div>
                                <div className="d-flex align-items-center justify-content-around mt-5 gap-3">
                                    <div className="text-center">
                                        <h4 className="mb-0">
                                            {
                                                user.summary
                                                    .enrolled_courses_count
                                            }
                                        </h4>
                                        <p className="mb-0 text-secondary">
                                            {__("Kursus diikuti")}
                                        </p>
                                    </div>
                                    <div className="text-center">
                                        <h4 className="mb-0">
                                            {user.summary.courses_count}
                                        </h4>
                                        <p className="mb-0 text-secondary">
                                            {__("Kursus dibuat")}
                                        </p>
                                    </div>
                                </div>
                                <div className="text-center mt-4">
                                    <h4 className="mb-1">{user.name}</h4>
                                    <p className="mb-0 text-secondary">
                                        {user.username}
                                    </p>
                                    <div className="mt-4" />
                                    <h6 className="mb-1">
                                        {user.work_as ||
                                            "Tidak ada data pekerjaan"}
                                    </h6>
                                    <p>
                                        {user.skills || "Tidak ada data skills"}
                                    </p>
                                </div>
                                <hr />
                                <div className="text-start">
                                    <h5 className>About</h5>
                                    <p className="mb-0">
                                        {user.bio || "Tidak ada data bio"}
                                    </p>
                                </div>
                            </div>
                            <ul className="list-group list-group-flush">
                                <li className="list-group-item d-flex justify-content-between align-items-center bg-transparent border-top">
                                    Total Review ( Instruktur )
                                    <span className="badge bg-primary rounded-pill">
                                        {user.summary.reviews_count}
                                    </span>
                                </li>
                                <li className="list-group-item d-flex justify-content-between align-items-center bg-transparent">
                                    Total Review ( Kursus )
                                    <span className="badge bg-primary rounded-pill">
                                        {user.summary.course_reviews_count}
                                    </span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                {/*end row*/}
            </div>
        </>
    );
}

Edit.layout = (page) => <Admin children={page} />;
export default Edit;
