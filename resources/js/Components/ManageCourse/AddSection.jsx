import { router, useForm } from "@inertiajs/react";
import React from "react";

const AddSection = ({ addSectionShow, setAddSectionShow, course }) => {
    const { data, setData, post, errors } = useForm({
        section: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("instructor.course.section.store", course.id), {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                setAddSectionShow(false);
                setData("section", "");
            },
        });
    };
    return (
        <div className="row">
            {addSectionShow ? (
                <>
                    <div className="col-8 ">
                        <input
                            onChange={(e) => setData("section", e.target.value)}
                            value={data.section}
                            name="section"
                            type="text"
                            className={`input-form ${
                                errors.section ? "has-error" : ""
                            }`}
                            placeholder="Judul Sesi"
                        />
                        {errors.section && (
                            <p className="error">{errors.section}</p>
                        )}
                    </div>
                    <div className="col-2">
                        <button onClick={submit} className="btn btn-dark">
                            Save
                        </button>
                    </div>
                    <div className="col-2">
                        <button
                            onClick={() => setAddSectionShow(false)}
                            className="btn btn-dark"
                        >
                            Batal
                        </button>
                    </div>
                </>
            ) : (
                <button
                    onClick={() => setAddSectionShow(true)}
                    className="btn btn-transparent"
                >
                    + Sesi
                </button>
            )}
        </div>
    );
};

export default AddSection;
