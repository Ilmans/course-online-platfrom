import { useForm } from "@inertiajs/react";
import React from "react";
import BreadCrumb from "../../../Components/Dashboard/BreadCrumb";
import InputWithLabel from "../../../Components/Dashboard/InputWithLabel";
import HeadSeo from "../../../Components/HeadSeo";
import Toaster from "../../../Components/Libs/Toaster";
import Admin from "../../../Layouts/Admin";
import { __ } from "../../../Libs/Lang";
import AwsSetting from "./AwsSetting";
import Google from "./Google";
import Smtp from "./Smtp";

function ThirdParty({ settings }) {
    const [midtransProduction, setMidtransProduction] = React.useState(
        settings.midtrans_is_production
    );
    const { data, setData, put, processing, errors } = useForm({
        midtrans_client_key: settings.midtrans_client_key,
        midtrans_server_key: settings.midtrans_server_key,
        midtrans_is_production: midtransProduction,
    });

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value });
    };

    const updateMidtrans = (e) => {
        e.preventDefault();
        put(route("admin.settings.put"), {
            preserveScroll: true,
        });
    };
    return (
        <>
            <HeadSeo title="Pengaturan Third Party" />
            <BreadCrumb page={"Pengaturan"} subpage={"Third Party"} />
            <Toaster />
            <div className="row">
                <div className="col-lg-6">
                    <div className="card">
                        <div className="card-header py-3 bg-transparent">
                            <h5 className="mb-0">Midtrans</h5>
                        </div>

                        <div className="card-body">
                            <div className="border p-3 rounded">
                                <form
                                    onSubmit={updateMidtrans}
                                    className="row g-3"
                                >
                                    <InputWithLabel
                                        col={12}
                                        label="Midtrans Client Key"
                                        placeholder="Midtrans Client Key"
                                        name="midtrans_client_key"
                                        errors={errors}
                                        value={data.midtrans_client_key}
                                        onChange={handleChange}
                                    />
                                    <InputWithLabel
                                        col={12}
                                        label="Midtrans Server Key"
                                        placeholder="Midtrans Server Key"
                                        name="midtrans_server_key"
                                        errors={errors}
                                        value={data.midtrans_server_key}
                                        onChange={handleChange}
                                    />
                                    <div className="mt-4 col-12">
                                        <div className="form-check form-switch">
                                            <input
                                                className="form-check-input"
                                                type="checkbox"
                                                id="midtrans_is_production"
                                                name="midtrans_is_production"
                                                checked={
                                                    midtransProduction == "on"
                                                }
                                                onChange={(e) => {
                                                    setMidtransProduction(
                                                        e.target.checked
                                                            ? "on"
                                                            : "off"
                                                    );
                                                    setData({
                                                        ...data,
                                                        midtrans_is_production:
                                                            e.target.checked
                                                                ? "on"
                                                                : "off",
                                                    });
                                                }}
                                            />
                                            <label
                                                className="form-check-label"
                                                htmlFor="midtrans_is_production"
                                            >
                                                Midtrans Production
                                            </label>
                                        </div>
                                    </div>
                                    <div className="col-12">
                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="btn btn-sm btn-dark px-4"
                                        >
                                            {__("Perbarui")} Midtrans
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                    <div className="card">
                        <Smtp settings={settings} />
                    </div>
                </div>
                <div className="col-lg-6">
                    <AwsSetting settings={settings} />
                    <Google settings={settings} />
                </div>
            </div>
        </>
    );
}

ThirdParty.layout = (page) => <Admin children={page} />;
export default ThirdParty;
