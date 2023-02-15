import { Link, useForm, usePage } from "@inertiajs/react";
import React from "react";
import AlertBootstrap from "../../Components/AlertBootstrap";
import InputGroup from "../../Components/InputGroup";
import Toaster from "../../Components/Libs/Toaster";
import App from "../../Layouts/App";
import Auth from "../../Layouts/Auth";
import { __ } from "../../Libs/lang";

function Login() {
    const { flash } = usePage().props;
    const { data, setData, post, processing, errors } = useForm({
        email: "",
        password: "",
        rememberme: false,
    });

    const handleChanged = (e) => {
        setData(
            e.target.name,
            e.target.type === "checkbox" ? e.target.checked : e.target.value
        );
    };

    const submitForm = (e) => {
        e.preventDefault();
        post(route("authenticate"), {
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
                        <span>OR SIGN IN WITH EMAIL</span>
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
                                    placeholder="Email Address"
                                />
                            </div>
                            <div className="invalid-feedbac text-sm text-danger ">
                                {errors.email ? errors.email : ""}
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
                                    className="form-control radius-30 ps-5"
                                    id="inputChoosePassword"
                                    placeholder="Enter Password"
                                />
                            </div>
                        </div>
                        <div className="col-6">
                            <div className="form-check form-switch">
                                <input
                                    className="form-check-input"
                                    type="checkbox"
                                    id="flexSwitchCheckChecked"
                                    defaultChecked
                                />
                                <label
                                    className="form-check-label"
                                    htmlFor="flexSwitchCheckChecked"
                                >
                                    Remember Me
                                </label>
                            </div>
                        </div>
                        <div className="col-6 text-end">
                            {" "}
                            <a
                                href={route("password.request")}
                                className="text-dark"
                            >
                                Forgot Password ?
                            </a>
                        </div>
                        <div className="col-12">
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
                                        <> {__("Login")}</>
                                    )}
                                </button>
                            </div>
                        </div>
                        <div className="col-12">
                            <p className="mb-0">
                                {__("Belum punya akun?")}{" "}
                                <Link href={route("register")}>
                                    {__("Daftar Sekarang")}
                                </Link>
                            </p>
                        </div>
                    </div>
                </form>

                {/* <form onSubmit={submitForm} className="max-width-auto ">
                    <InputGroup
                        label="Email"
                        name="email"
                        isInvalid={errors.email}
                        invalidMessage={errors.email ? errors.email : ""}
                        value={data.email}
                        onChange={handleChanged}
                    />
                    <InputGroup
                        label="Password"
                        isInvalid={errors.password}
                        invalidMessage={errors.password ? errors.password : ""}
                        name="password"
                        type="password"
                        value={data.password}
                        onChange={handleChanged}
                    />
                    <div className="row mb--30">
                        <div className="col-lg-6">
                            <div className="rbt-checkbox">
                                <input
                                    onChange={handleChanged}
                                    type="checkbox"
                                    checked={data.rememberme}
                                    id="rememberme"
                                    name="rememberme"
                                    className="invalid"
                                />
                                <label htmlFor="rememberme">
                                    {__("Ingat Saya")}
                                </label>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="rbt-lost-password text-end">
                                <Link className="a rbt-btn-link" href="#">
                                    {__("Lupa Password?")}
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="form-submit-group">
                        <button
                            type="submit"
                            className="rbt-btn btn-md btn-gradient hover-icon-reverse w-100"
                        >
                            {processing ? (
                                <span
                                    className="spinner-border spinner-border-sm"
                                    role="status"
                                    aria-hidden="true"
                                ></span>
                            ) : (
                                <span className="icon-reverse-wrapper">
                                    <span className="btn-text">Log In</span>
                                    <span className="btn-icon">
                                        <i className="feather-arrow-right" />
                                    </span>
                                    <span className="btn-icon">
                                        <i className="feather-arrow-right" />
                                    </span>
                                </span>
                            )}
                        </button>
                        
                    </div>
                </form> */}
            </Auth>
        </>
    );
}

Login.layout = (page) => <App children={page} headerTop={false} />;
export default Login;
