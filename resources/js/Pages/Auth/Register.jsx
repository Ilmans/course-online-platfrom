import { Link, useForm, usePage } from "@inertiajs/react";
import React from "react";
import Toaster from "../../Components/Libs/Toaster";
import App from "../../Layouts/App";
import Auth from "../../Layouts/Auth";
import { __ } from "../../Libs/Lang";

function Register() {
    const { flash } = usePage().props;
    const { data, setData, post, processing, errors } = useForm({
        username: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    const handleChanged = (e) => {
        setData(
            e.target.name,
            e.target.type === "checkbox" ? e.target.checked : e.target.value
        );
    };

    const submitForm = (e) => {
        e.preventDefault();
        post(route("register"), {
            preserveState: true,
            preserveScroll: true,
            onSuccess: () => {
                setData({ ...data, password: "" });
            },
        });
    };
    return (
        <>
            <Toaster />
            <Auth title="Login">
                <form onSubmit={submitForm} className="">
                    {/* {flash && flash.message && !processing && (
                        <div className="mt-4 mb-4">
                            <AlertBootstrap
                                variant={flash.type}
                                isShow={true}
                                dismissable={false}
                            >
                                <p>{flash.message}</p>
                            </AlertBootstrap>
                        </div>
                    )} */}
                    <div className="d-grid">
                        <a
                            className="btn btn-white btn-md radius-30"
                            href={route("google.login")}
                        >
                            <span className="d-flex justify-content-center align-items-center">
                                <i className="bi bi-google me-2" />
                                <span>
                                    {__("Login / Register dengan Google")}
                                </span>
                            </span>
                        </a>
                    </div>
                    <div className="login-separater text-center mb-4">
                        {" "}
                        <span>{__("Atau Register")}</span>
                        <hr />
                    </div>
                    <div className="row g-3">
                        <div className="col-12">
                            <label
                                htmlFor="inputEmailAddress"
                                className="form-label"
                            >
                                {__("Alamat Email")}
                            </label>
                            <div className="ms-auto position-relative">
                                <div className="position-absolute top-50 translate-middle-y search-icon px-3">
                                    <i className="bi bi-envelope-fill" />
                                </div>
                                <input
                                    type="email"
                                    onChange={handleChanged}
                                    value={data.email}
                                    name="email"
                                    className={`form-control radius-30 ps-5 ${
                                        errors.email ? "is-invalid" : ""
                                    } `}
                                    id="inputEmailAddress"
                                    placeholder={__("Masukan Email")}
                                />
                            </div>
                            <div className="text-danger">
                                {errors.email && <span>{errors.email}</span>}
                            </div>
                        </div>
                        <div className="col-12">
                            <label
                                htmlFor="inputEmailAddress"
                                className="form-label"
                            >
                                {__("Username")}
                            </label>
                            <div className="ms-auto position-relative">
                                <div className="position-absolute top-50 translate-middle-y search-icon px-3">
                                    <i
                                        className="fa fa-user"
                                        aria-hidden="true"
                                    />
                                </div>
                                <input
                                    type="text"
                                    onChange={handleChanged}
                                    value={data.username}
                                    name="username"
                                    className={`form-control radius-30 ps-5 ${
                                        errors.username ? "is-invalid" : ""
                                    } `}
                                    placeholder={__("Username")}
                                />
                            </div>
                            <div className="text-danger">
                                {errors.username && (
                                    <span>{errors.username}</span>
                                )}
                            </div>
                        </div>
                        <div className="col-12">
                            <label
                                htmlFor="inputChoosePassword"
                                className="form-label"
                            >
                                {__("Masukan Password")}
                            </label>
                            <div className="ms-auto position-relative">
                                <div className="position-absolute top-50 translate-middle-y search-icon px-3">
                                    <i className="bi bi-lock-fill" />
                                </div>
                                <input
                                    type="password"
                                    onChange={handleChanged}
                                    value={data.password}
                                    name="password"
                                    className={`form-control radius-30 ps-5 ${
                                        errors.password ? "is-invalid" : ""
                                    }`}
                                    placeholder={__("Masukan Password")}
                                />
                            </div>
                            <div className="text-danger">
                                {errors.password && (
                                    <span>{errors.password}</span>
                                )}
                            </div>
                        </div>
                        <div className="col-12">
                            <label
                                htmlFor="inputChoosePassword"
                                className="form-label"
                            >
                                {__("Konfirmasi Password")}
                            </label>
                            <div className="ms-auto position-relative">
                                <div className="position-absolute top-50 translate-middle-y search-icon px-3">
                                    <i className="bi bi-lock-fill" />
                                </div>
                                <input
                                    type="password"
                                    onChange={handleChanged}
                                    value={data.password_confirmation}
                                    name="password_confirmation"
                                    className={`form-control radius-30 ps-5 ${
                                        errors.password_confirmation
                                            ? "is-invalid"
                                            : ""
                                    }`}
                                    placeholder={__("Konfirmasi Password")}
                                />
                            </div>
                            <div className="text-danger">
                                {errors.password_confirmation && (
                                    <span>{errors.password_confirmation}</span>
                                )}
                            </div>
                        </div>

                        <div className="col-12 mt-4">
                            <div className="d-grid">
                                <button
                                    disabled={processing}
                                    type="submit"
                                    className="btn btn-md btn-primary radius-30"
                                >
                                    {processing ? (
                                        <span
                                            className="spinner-border spinner-border-sm"
                                            role="status"
                                            aria-hidden="true"
                                        ></span>
                                    ) : (
                                        <> {__("Daftar")}</>
                                    )}
                                </button>
                            </div>
                        </div>
                        <div className="col-12">
                            <p className="mb-0">
                                {__("Sudah punya akun?")}{" "}
                                <a href={route("login")}>{__("Login")}</a>
                            </p>
                        </div>
                    </div>
                </form>
            </Auth>
        </>
    );
}

Register.layout = (page) => <App children={page} headerTop={false} />;
export default Register;
