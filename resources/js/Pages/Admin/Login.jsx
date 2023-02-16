import React from "react";
import "../../css/admin.css";
import "../../css/admin-light-theme.css";
import "../../css/admin-header-colors.css";
import "../../css/admin-dark-theme.css";
import "../../css/bootstrap-extended.css";
import { useForm } from "@inertiajs/react";
import Toaster from "../../Components/Libs/Toaster";
function Login() {
    const { data, setData, processing, post, errors } = useForm({
        email: "",
        password: "",
    });

    const loginadmin = (e) => {
        e.preventDefault();
        post(route("admin.login.action"), {
            preserveScroll: true,
            preserveState: true,
        });
    };
    return (
        <div className="wrapper">
            <Toaster />
            <main className="authentication-content mt-5">
                <div className="container-fluid">
                    <div className="row mt-4">
                        <div className="col-12 col-lg-4 mx-auto">
                            <div className="card shadow rounded-5 overflow-hidden">
                                <div className="card-body p-4 p-sm-5">
                                    <form
                                        onSubmit={loginadmin}
                                        className="form-body"
                                    >
                                        <div className="row g-3">
                                            <div className="col-12">
                                                <label
                                                    htmlFor="inputEmailAddress"
                                                    className="form-label"
                                                >
                                                    Email Address
                                                </label>
                                                <div className="ms-auto position-relative">
                                                    <div className="position-absolute top-50 translate-middle-y search-icon px-3">
                                                        <i className="bi bi-envelope-fill" />
                                                    </div>
                                                    <input
                                                        name="email"
                                                        onChange={(e) => {
                                                            setData({
                                                                ...data,
                                                                email: e.target
                                                                    .value,
                                                            });
                                                        }}
                                                        value={data.email}
                                                        type="email"
                                                        className="form-control radius-30 ps-5"
                                                        placeholder="Email Address"
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-12">
                                                <label
                                                    htmlFor="inputChoosePassword"
                                                    className="form-label"
                                                >
                                                    Enter Password
                                                </label>
                                                <div className="ms-auto position-relative">
                                                    <div className="position-absolute top-50 translate-middle-y search-icon px-3">
                                                        <i className="bi bi-lock-fill" />
                                                    </div>
                                                    <input
                                                        type="password"
                                                        name="password"
                                                        onChange={(e) => {
                                                            setData({
                                                                ...data,
                                                                password:
                                                                    e.target
                                                                        .value,
                                                            });
                                                        }}
                                                        value={data.password}
                                                        className="form-control radius-30 ps-5"
                                                        id="inputChoosePassword"
                                                        placeholder="Enter Password"
                                                    />
                                                </div>
                                            </div>

                                            <div className="col-12">
                                                <div className="d-grid">
                                                    <button
                                                        disabled={processing}
                                                        type="submit"
                                                        className="btn btn-primary radius-30"
                                                    >
                                                        {processing ? (
                                                            <span
                                                                className="spinner-border spinner-border-sm"
                                                                role="status"
                                                                aria-hidden="true"
                                                            ></span>
                                                        ) : (
                                                            "Login"
                                                        )}
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default Login;
