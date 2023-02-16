import { useForm } from "@inertiajs/react";
import React from "react";
import InputWithLabel from "../../../Components/Dashboard/InputWithLabel";
import { __ } from "../../../Libs/Lang";
function Google({ settings }) {
    const { data, setData, put, errors, processing } = useForm({
        google_client_id: settings.google_client_id,
        google_client_secret: settings.google_client_secret,
        google_redirect: settings.google_redirect,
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
                <h5 className="mb-0">Google Settings</h5>
            </div>
            <div className="card-body">
                <div className="border p-3 rounded">
                    <form onSubmit={updateAws} className="row g-3">
                        <InputWithLabel
                            col={12}
                            name={"google_client_id"}
                            value={data.google_client_id}
                            label={"Google Client ID"}
                            errors={errors}
                            onChange={onChange}
                        />
                        <InputWithLabel
                            col={12}
                            name={"google_client_secret"}
                            value={data.google_client_secret}
                            label={"Google Client Secret"}
                            errors={errors}
                            onChange={onChange}
                        />
                        <InputWithLabel
                            col={12}
                            name={"google_redirect"}
                            value={data.google_redirect}
                            label={"Google Redirect"}
                            errors={errors}
                            onChange={onChange}
                        />

                        
                        <div className="col-12">
                            <button
                                type="submit"
                                disabled={processing}
                                className="btn btn-sm btn-dark px-4"
                            >
                                {__("Perbarui")} Google Settings
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Google;
