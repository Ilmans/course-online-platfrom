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
        });
    };
    return (
        <>
        <Toaster />
            <Auth title="Login">
                {flash && flash.message && !processing && (
                    <div className="mt-4 mb-4">
                        <AlertBootstrap variant={flash.type} isShow={true} dismissable={false}>
                            <p>{flash.message}</p>
                        </AlertBootstrap>
                    </div>
                )}
                <form onSubmit={submitForm} className="max-width-auto ">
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
                </form>
            </Auth>
        </>
    );
}

Login.layout = (page) => <App children={page} />;
export default Login;
