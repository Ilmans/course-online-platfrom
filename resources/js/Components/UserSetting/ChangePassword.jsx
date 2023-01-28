import { useForm } from "@inertiajs/react";
import React from "react";
import { __ } from "../../Libs/Lang";
import InputLabel from "../InputLabel";

function ChangePassword() {
    const { data, setData, processing, post, errors, reset } = useForm({
        current_password: "",
        password: "",
        password_confirmation: "",
    });
    const onChange = (e) => {
        setData(e.target.name, e.target.value);
    };

    const submit = (e) => {
        e.preventDefault();
        post(route("user.password.update"), {
            preserveScroll: true,
            preserveState: true,
            onSuccess: reset,
        });
    };
    return (
        <form
            onSubmit={submit}
            className="rbt-profile-row rbt-default-form row row--15"
        >
            <div className="col-12">
                <InputLabel
                    label="Current Password"
                    id="currentpassword"
                    type="password"
                    errors={errors.current_password}
                    name="current_password"
                    value={data.current_password}
                    onChange={onChange}
                />
                {errors.current_password && (
                    <p className="invalid-text">{errors.current_password}</p>
                )}
            </div>
            <div className="col-12">
                <InputLabel
                    label="New Password"
                    id="newpassword"
                    type="password"
                    errors={errors.password}
                    name="password"
                    value={data.password}
                    onChange={onChange}
                />
                {errors.password && (
                    <p className="invalid-text">{errors.password}</p>
                )}
            </div>
            <div className="col-12">
                <InputLabel
                    label="Confirm Password"
                    id="confirmpassword"
                    type="password"
                    name="password_confirmation"
                    value={data.password_confirmation}
                    onChange={onChange}
                />
            </div>
            <div className="col-12 mt--10">
                <div className="rbt-form-group">
                    <button
                        type="submit"
                        className="rbt-btn btn-gradient"
                        href="#"
                    >
                        {processing ? (
                            <span
                                className="spinner-border spinner-border-sm"
                                role="status"
                                aria-hidden="true"
                            ></span>
                        ) : (
                            __("Ubah kata sandi")
                        )}
                    </button>
                </div>
            </div>
        </form>
    );
}

export default ChangePassword;
