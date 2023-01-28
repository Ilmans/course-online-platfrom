import { useForm } from "@inertiajs/react";
import React, { useState } from "react";
import { __ } from "../../Libs/Lang";
import InputLabel from "../InputLabel";

function SocialLinks({ social_links }) {
    const [social, setSocial] = useState(JSON.parse(social_links || "{}"));
    console.log(social);
    const { data, setData, post, processing, errors } = useForm({
        facebook: social.facebook || "",

        instagram: social.instagram || "",
        website: social.website || "",
    });
    const handleChange = (e) => {
        setData(e.target.name, e.target.value);
    };
    const submit = (e) => {
        e.preventDefault();
        post(route("user.social_links.update"));
    };
    return (
        <form
            onSubmit={submit}
            className="rbt-profile-row rbt-default-form row row--15"
        >
            <div className="col-12">
                <InputLabel
                    label="Facebook"
                    icon="feather-facebook"
                    errors={errors.facebook}
                    id="facebook"
                    name="facebook"
                    value={data.facebook}
                    onChange={handleChange}
                    type="text"
                    placeholder="https://facebook.com/"
                />
                {errors.facebook && (
                    <p className="invalid-text">{errors.facebook}</p>
                )}
            </div>
            <div className="col-12">
                <InputLabel
                    label=" Instagram"
                    icon="feather-instagram"
                    id="instagram"
                    name="instagram"
                    errors={errors.instagram}
                    value={data.instagram}
                    onChange={handleChange}
                    type="text"
                    placeholder="https://instagram.com/"
                />
                {errors.instagram && (
                    <p className="invalid-text">{errors.instagram}</p>
                )}
            </div>
            <div className="col-12">
                <InputLabel
                    label=" Website"
                    icon="feather-globe"
                    id="website"
                    name="website"
                    errors={errors.website}
                    value={data.website}
                    onChange={handleChange}
                    type="text"
                    placeholder="https://website.com/"
                />
                {errors.website && (
                    <p className="invalid-text">{errors.website}</p>
                )}
            </div>

            <div className="col-12 mt--10">
                <div className="rbt-form-group">
                    <button type="submit" className="rbt-btn btn-gradient">
                        {processing ? (
                            <i className="fa fa-spinner fa-spin"></i>
                        ) : (
                            __("Simpan")
                        )}
                    </button>
                </div>
            </div>
        </form>
    );
}

export default SocialLinks;
