import { Link, useForm, usePage } from "@inertiajs/react";
import React from "react";
import AlertBootstrap from "../../Components/AlertBootstrap";
import InputGroup from "../../Components/InputGroup";
import Toaster from "../../Components/Libs/Toaster";
import App from "../../Layouts/App";
import Auth from "../../Layouts/Auth";
import { __ } from "../../Libs/lang";

function ForgotPassword({ token, email }) {
    const { flash } = usePage().props;
    const { data, setData, post, processing, errors } = useForm({
        email: email,
        token: token,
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
        post(route("password.update", token), {
            preserveState: true,
            preserveScroll: true,
        });
    };
    return (
        <>
            <Toaster />
            <Auth title="Login">
                <form onSubmit={submitForm} className="">
                    <div className="row g-3">
                        <div className="col-12">
                            <label
                                htmlFor="inputEmailAddress"
                                className="form-label"
                            >
                                {__("Password Baru")}
                            </label>
                            <div className="ms-auto position-relative">
                                <div className="position-absolute top-50 translate-middle-y search-icon px-3">
                                    <i className="bi bi-envelope-fill" />
                                </div>
                                <input
                                    type="email"
                                    onChange={handleChanged}
                                    value={data.email}
                                    readOnly
                                    name="password"
                                    className={`form-control radius-30 ps-5 ${
                                        errors.email ? "is-invalid" : ""
                                    } `}
                                    id="inputEmailAddress"
                                    placeholder="Email Address"
                                />
                            </div>
                        </div>
                        <div className="col-12">
                            <label
                                htmlFor="inputEmailAddress"
                                className="form-label"
                            >
                                {__("Password Baru")}
                            </label>
                            <div className="ms-auto position-relative">
                                <div className="position-absolute top-50 translate-middle-y search-icon px-3">
                                    <i className="bi bi-envelope-fill" />
                                </div>
                                <input
                                    type="password"
                                    onChange={handleChanged}
                                    value={data.password}
                                    name="password"
                                    className={`form-control radius-30 ps-5 ${
                                        errors.password ? "is-invalid" : ""
                                    } `}
                                    id="inputEmailAddress"
                                    placeholder={__("Password Baru")}
                                />
                            </div>
                            <div className="invalid-feedbac text-sm text-danger ">
                                {errors.password ? errors.password : ""}
                            </div>
                        </div>
                        <div className="col-12">
                            <label
                                htmlFor="inputEmailAddress"
                                className="form-label"
                            >
                                {__("Konfirmasi Password Baru")}
                            </label>
                            <div className="ms-auto position-relative">
                                <div className="position-absolute top-50 translate-middle-y search-icon px-3">
                                    <i className="bi bi-envelope-fill" />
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
                                    } `}
                                    id="inputEmailAddress"
                                    placeholder={__("Konfirmasi Password Baru")}
                                />
                            </div>
                            <div className="invalid-feedbac text-sm text-danger ">
                                {errors.password_confirmation
                                    ? errors.password_confirmation
                                    : ""}
                            </div>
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
                                        <> {__("Reset Password")}</>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            </Auth>
        </>
    );
}

ForgotPassword.layout = (page) => <App children={page} headerTop={false} />;
export default ForgotPassword;
