import { useForm } from "@inertiajs/react";
import React from "react";
import InputWithLabel from "../../../Components/Dashboard/InputWithLabel";
import { __ } from "../../../Libs/Lang";
function Smtp({ settings }) {
    const { data, setData, put, errors, processing } = useForm({
        mail_driver: settings.mail_driver,
        mail_host: settings.mail_host,
        mail_port: settings.mail_port,
        mail_username: settings.mail_username,
        mail_password: settings.mail_password,
        mail_encryption: settings.mail_encryption,
    });

    const onChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value });
    };

    const updateAws = (e) => {
        e.preventDefault();
        put(route("admin.settings.put"), {
            preserveScroll: true,
        });
    };
    return (
        <div className="card">
            <div className="card-header py-3 bg-transparent">
                <h5 className="mb-0">Mail Settings</h5>
            </div>
            <div className="card-body">
                <div className="border p-3 rounded">
                    <form onSubmit={updateAws} className="row g-3">
                        <InputWithLabel
                            col={12}
                            name={"mail_driver"}
                            value={data.mail_driver}
                            label={"Mail Driver"}
                            errors={errors}
                            onChange={onChange}
                        />
                        <InputWithLabel
                            col={12}
                            name={"mail_host"}
                            value={data.mail_host}
                            label={"Mail Host"}
                            errors={errors}
                            onChange={onChange}
                        />
                        <InputWithLabel
                            col={12}
                            name={"mail_port"}
                            value={data.mail_port}
                            label={"Mail Port"}
                            errors={errors}
                            onChange={onChange}
                        />
                        <InputWithLabel
                            col={12}
                            name={"mail_username"}
                            value={data.mail_username}
                            label={"Mail Username"}
                            errors={errors}
                            onChange={onChange}
                        />
                        <InputWithLabel
                            col={12}
                            name={"mail_password"}
                            value={data.mail_password}
                            label={"Mail Password"}
                            errors={errors}
                            onChange={onChange}
                        />
                        <div className="col-12">
                            <label
                                htmlFor="mail_encryption"
                                className="form-label"
                            >
                                {__("Mail Encryption")}
                            </label>
                            <select
                                name="mail_encryption"
                                id="mail_encryption"
                                className="form-select"
                                value={data.mail_encryption}
                                onChange={onChange}
                            >
                                <option value="tls">TLS</option>
                                <option value="ssl">SSL</option>
                            </select>
                        </div>
                        <div className="col-12">
                            <button
                                type="submit"
                                disabled={processing}
                                className="btn btn-sm btn-dark px-4"
                            >
                                {__("Perbarui")} Mail
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Smtp;
