import { Link } from '@inertiajs/react';
import React from 'react'
import Toaster from '../../Components/Libs/Toaster';
import { __ } from '../../Libs/Lang';
import "../../../scss/managecourse.scss";
function Header({
    course,
    processing,
    submit,
    duration,
    data,
    oldData,
    hideButton = false,
}) {
    return (
        <header>
            <Toaster />
            <div className="left">
                <Link href={route("instructor.courses")}>
                    {/*  back icon */}
                    <i className="fas fa-arrow-left"></i> Kembali ke kursus
                </Link>
                <p className="course-title">{course.data.name}</p>
                <button className="status">{course.data.status}</button>
                <p className="duration">{duration} {__('Video telah di unggah')}</p>
            </div>
            <div className="right">
                {!hideButton && (
                    <button
                        onClick={submit}
                        disabled={processing || data == oldData}
                        className="btn btn-dark"
                    >
                        {processing ? (
                            <>
                                <i className="fa fa-spinner fa-spin" />{" "}
                                {__("Saving")}
                            </>
                        ) : (
                            __("Simpan")
                        )}
                    </button>
                )}
            </div>
        </header>
    );
}

export default Header