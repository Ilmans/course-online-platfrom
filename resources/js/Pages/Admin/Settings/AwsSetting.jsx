import { useForm } from "@inertiajs/react";
import React from "react";
import InputWithLabel from "../../../Components/Dashboard/InputWithLabel";
import { __ } from "../../../Libs/Lang";

function AwsSetting({ settings }) {
    const { data, setData, put, errors, processing } = useForm({
        aws_access_key_id: settings.aws_access_key_id,
        aws_secret_access_key: settings.aws_secret_access_key,
        aws_default_region: settings.aws_default_region,
        aws_bucket: settings.aws_bucket,
        aws_url: settings.aws_url,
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
                <h5 className="mb-0">Amazon AWS</h5>
            </div>
            <div className="card-body">
                <div className="border p-3 rounded">
                    <form onSubmit={updateAws} className="row g-3">
                        <InputWithLabel
                            col={12}
                            name={"aws_access_key_id"}
                            value={data.aws_access_key_id}
                            label={"AWS Access Key ID"}
                            errors={errors}
                            onChange={onChange}
                        />
                        <InputWithLabel
                            col={12}
                            name={"aws_secret_access_key"}
                            value={data.aws_secret_access_key}
                            label={"AWS Secret Access Key"}
                            errors={errors}
                            onChange={onChange}
                        />
                        <InputWithLabel
                            col={12}
                            name={"aws_default_region"}
                            value={data.aws_default_region}
                            label={"AWS Default Region"}
                            errors={errors}
                            onChange={onChange}
                        />
                        <InputWithLabel
                            col={12}
                            name={"aws_bucket"}
                            value={data.aws_bucket}
                            label={"AWS Bucket"}
                            errors={errors}
                            onChange={onChange}
                        />
                        <InputWithLabel
                            col={12}
                            name={"aws_url"}
                            value={data.aws_url}
                            label={"AWS URL"}
                            errors={errors}
                            onChange={onChange}
                        />
                        <div className="col-12">
                            <button
                                type="submit"
                                disabled={processing}
                                className="btn btn-sm btn-dark px-4"
                            >
                                {__("Perbarui")} Aws
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default AwsSetting;
