import { useForm } from "@inertiajs/react";
import React from "react";
import InputLabel from "../InputLabel";
import Signature from "./Signature";

function ProfileForm({ user }) {
    const { data, setData, processing, post, errors } = useForm({
        first_name: user.first_name,
        last_name: user.last_name,
        username: user.username,
        phone: user.phone,
        email: user.email,
        bio: user.bio,
        work_as: user.work_as,
        skills: user.skills,
    });

    const onChange = (e) => {
        setData(e.target.name, e.target.value);
    };
    const updateProfile = (e) => {
        e.preventDefault();
        post(route("user.profile-information.update"), {
            preserveScroll: true,
            preserveState: true,
        });
    };
  

    return (
        <form
            onSubmit={updateProfile}
            className="rbt-profile-row rbt-default-form row row--15"
        >
            <div className="col-lg-6 col-md-6 col-sm-6 col-12">
                <InputLabel
                    label="First Name"
                    id="firstname"
                    name={"first_name"}
                    errors={errors.first_name}
                    value={data.first_name}
                    onChange={onChange}
                />
                {errors.first_name && (
                    <p className="invalid-text">{errors.first_name}</p>
                )}
            </div>
            <div className="col-lg-6 col-md-6 col-sm-6 col-12">
                <InputLabel
                    label="Last Name"
                    id="lastname"
                    name={"last_name"}
                    errors={errors.last_name}
                    value={data.last_name}
                    onChange={onChange}
                />
                {errors.last_name && (
                    <p className="invalid-text">{errors.last_name}</p>
                )}
            </div>
            <div className="col-lg-6 col-md-6 col-sm-6 col-12">
                <InputLabel
                    label="Username"
                    id="username"
                    readOnly={true}
                    name={"username"}
                    value={data.username}
                    onChange={onChange}
                />
            </div>
            <div className="col-lg-6 col-md-6 col-sm-6 col-12">
                <InputLabel
                    label="Phone"
                    id="phone"
                    errors={errors.phone}
                    name={"phone"}
                    type="number"
                    value={data.phone}
                    onChange={onChange}
                />
                {errors.phone && <p className="invalid-text">{errors.phone}</p>}
            </div>
            <div className="col-lg-6 col-md-6 col-sm-6 col-12">
                <InputLabel
                    label="Email"
                    id="email"
                    name={"email"}
                    errors={errors.email}
                    type="email"
                    value={data.email}
                    onChange={onChange}
                />
                {errors.email && <p className="invalid-text">{errors.email}</p>}
            </div>
            <div className="col-lg-6 col-md-6 col-sm-6 col-12">
                <InputLabel
                    label="Skills"
                    id="skills"
                    errors={errors.skills}
                    name={"skills"}
                    value={data.skills}
                    onChange={onChange}
                />
                {errors.skills && (
                    <p className="invalid-text">{errors.skills}</p>
                )}
            </div>
            <div className="col-lg-12 col-md-12 col-sm-12 col-12">
                <InputLabel
                    label="Pekerjaan"
                    id="skills"
                    errors={errors.work_as}
                    name={"work_as"}
                    value={data.work_as}
                    onChange={onChange}
                />
                {errors.work_as && (
                    <p className="invalid-text">{errors.work_as}</p>
                )}
            </div>
            <div className="col-12">
                <div className="rbt-form-group">
                    <label htmlFor="bio">Bio</label>
                    <textarea
                        id="bio"
                        cols={20}
                        className={` ${errors.bio ? "invalid" : ""}`}
                        name={"bio"}
                        rows={5}
                        defaultValue={data.bio}
                        onChange={onChange}
                    />
                </div>
                {errors.bio && <p className="invalid-text">{errors.bio}</p>}
            </div>
           
            <div className="col-12 mt--20">
                <div className="rbt-form-group">
                    <button type="submit" className="rbt-btn btn-gradient">
                        {processing ? (
                            <i className="fa fa-spinner fa-spin"></i>
                        ) : (
                            "Update"
                        )}
                    </button>
                </div>
            </div>
        </form>
    );
}

export default ProfileForm;
