import React, { useEffect } from "react";
import BreadCrumb from "../../Components/Dashboard/BreadCrumb";
import HeadSeo from "../../Components/HeadSeo";
import Admin from "../../Layouts/Admin";
import InputWithLabel from "../../Components/Dashboard/InputWithLabel";
import { useForm } from "@inertiajs/react";
import { __ } from "../../Libs/Lang";
import { toast } from "react-toastify";
import Toaster from "../../Components/Libs/Toaster";
import Trx from "./Settings/Trx";
function Settings({ settings }) {
    const [siteImage, setSiteImage] = React.useState(
        `/images/logo/${settings.site_logo}`
    );

    const { data, setData, post, processing, errors } = useForm({
        site_name: settings.site_name || "",
        site_logo: settings.site_logo || "",
        new_site_logo: null,
        site_description: settings.site_description || "",
        site_email: settings.site_email || "",
        site_phone: settings.site_phone || "",
        site_address: settings.site_address || "",
        facebook: settings.facebook || "",
        twitter: settings.twitter || "",
        instagram: settings.instagram || "",

        site_linkedin: settings.site_linkedin || "",
    });

    const onChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value });
    };
    console.log(data);
    const onUploadImage = (e) => {
        e.preventDefault();
        // min 250x82 max 300x250
        // const file = e.target.files[0];
        // const reader = new FileReader();
        // reader.onload = (e) => {
        //     const image = new Image();
        //     image.src = e.target.result;
        //     image.onload = () => {
        //         if (image.width > 250 && image.height > 100) {
        //             toast.error("Ukuran logo tidak sesuai ,maximal 250x100");
        //             return;
        //         } else {
        //             setData({ ...data, new_site_logo: file });
        //             setSiteImage(e.target.result);
        //         }
        //     };
        // };

        // reader.readAsDataURL(file);
        setSiteImage(URL.createObjectURL(e.target.files[0]));
        setData({ ...data, new_site_logo: e.target.files[0] });
    };

    const onSubmit = (e) => {
        e.preventDefault();
        post(route("admin.settings.update"), {
            headers: {
                "Content-Type": "multipart/form-data",
            },
            preserveScroll: true,
        });
    };

    return (
        <>
            <HeadSeo title="Pengaturan Website" />
            <BreadCrumb page={"Website"} subpage={"Pengaturan"} />
            <Toaster />
            <div className="row">
                <div className="col-lg-12 mx-auto">
                    <div className="card">
                        <div className="card-header py-3 bg-transparent">
                            <div className="d-sm-flex align-items-center">
                                <h5 className="mb-2 mb-sm-0">
                                    {__("Pengaturan Umum")}
                                </h5>
                                <div class="ms-auto">
                                    <button
                                        disabled={processing}
                                        onClick={onSubmit}
                                        type="button"
                                        class="btn btn-primary"
                                    >
                                        {__("Simpan Perubahan")}
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="card-body">
                            <div className="row g-3">
                                <div className="col-12 col-lg-8">
                                    <div className="card shadow-none bg-light border">
                                        <div className="card-body">
                                            <form className="row g-3">
                                                <InputWithLabel
                                                    label="Nama Website"
                                                    col={12}
                                                    placeholder="Nama Website"
                                                    type="text"
                                                    name="site_name"
                                                    value={data.site_name}
                                                    onChange={onChange}
                                                    errors={errors}
                                                />
                                                <div className="col-12 col-lg-12">
                                                    <label className="form-label">
                                                        {" "}
                                                        Logo{" "}
                                                    </label>
                                                    <div className="d-flex gap-4 align-items-center">
                                                        <div>
                                                            <img
                                                                src={siteImage}
                                                                alt="Logo"
                                                            />
                                                        </div>
                                                        <input
                                                            type="file"
                                                            onChange={
                                                                onUploadImage
                                                            }
                                                            accept="image/*"
                                                            name="site_logo"
                                                            className="form-control"
                                                        />
                                                    </div>
                                                </div>

                                                <div className="col-12">
                                                    <label className="form-label">
                                                        {__(
                                                            "Deskripsi Website"
                                                        )}
                                                    </label>
                                                    <textarea
                                                        className="form-control"
                                                        placeholder="Full description"
                                                        rows={4}
                                                        cols={4}
                                                        value={
                                                            data.site_description
                                                        }
                                                        name="site_description"
                                                        onChange={onChange}
                                                    />
                                                </div>
                                            </form>
                                          
                                        </div>
                                    </div>
                                </div>
                                <div className="col-12 col-lg-4">
                                    <div className="card shadow-none bg-light border">
                                        <div className="card-body">
                                            <div className="row g-3">
                                                <InputWithLabel
                                                    col={12}
                                                    label="Site Email"
                                                    placeholder="Site Email"
                                                    type="email"
                                                    name="site_email"
                                                    value={data.site_email}
                                                    onChange={onChange}
                                                    errors={errors}
                                                />
                                                <InputWithLabel
                                                    col={12}
                                                    label="Site Phone"
                                                    placeholder="Site Phone"
                                                    type="number"
                                                    name="site_phone"
                                                    value={data.site_phone}
                                                    onChange={onChange}
                                                    errors={errors}
                                                />

                                                <div className="col-12">
                                                    <label className="form-label">
                                                        {" "}
                                                        Site Address{" "}
                                                    </label>
                                                    <textarea
                                                        className="form-control"
                                                        placeholder="site address"
                                                        rows={4}
                                                        cols={4}
                                                        value={
                                                            data.site_address
                                                        }
                                                        name="site_address"
                                                        onChange={onChange}
                                                    />
                                                </div>
                                                {/* facebook */}
                                                <InputWithLabel
                                                    col={12}
                                                    label="Facebook"
                                                    placeholder="Facebook"
                                                    type="text"
                                                    name="facebook"
                                                    value={data.facebook}
                                                    onChange={onChange}
                                                    errors={errors}
                                                />
                                                {/* twitter */}
                                                <InputWithLabel
                                                    col={12}
                                                    label="Twitter"
                                                    placeholder="Twitter"
                                                    type="text"
                                                    name="twitter"
                                                    value={data.twitter}
                                                    onChange={onChange}
                                                    errors={errors}
                                                />
                                                {/* instagram */}
                                                <InputWithLabel
                                                    col={12}
                                                    label="Instagram"
                                                    placeholder="Instagram"
                                                    type="text"
                                                    name="instagram"
                                                    value={data.instagram}
                                                    onChange={onChange}
                                                    errors={errors}
                                                />
                                                {/* linkedin */}
                                                <InputWithLabel
                                                    col={12}
                                                    label="Linkedin"
                                                    placeholder="Linkedin"
                                                    type="text"
                                                    name="linkedin"
                                                    value={data.linkedin}
                                                    onChange={onChange}
                                                    errors={errors}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/*end row*/}
                        </div>
                    </div>
                </div>
            </div>
            {/*end row*/}
        </>
    );
}

Settings.layout = (page) => <Admin children={page} />;
export default Settings;
