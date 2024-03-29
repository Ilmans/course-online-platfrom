import { router } from "@inertiajs/react";
import React, { useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import { toast } from "react-toastify";
import { __ } from "../../Libs/Lang";
function validation(file) {
    if (
        file.type != "image/jpg" &&
        file.type != "image/jpeg" &&
        file.type != "image/png"
    ) {
        return {
            code: "file-type-not-allowed",
            message: "File type not allowed",
        };
    }
    if (file.size > 1000000) {
        return {
            code: "file-too-large",
            message: "File is too large",
        };
    }
    return null;
}
function UploadCover({ previewCover, setPreviewCover }) {
    const [cover, setCover] = useState(null);
    const { getRootProps, getInputProps, fileRejections } = useDropzone({
        accept: "image/jpg, image/jpeg, image/png",
        validator: validation,
        onDrop: (acceptedFiles) => {
            const file = acceptedFiles[0];
            setCover(file);
            setPreviewCover(URL.createObjectURL(file));
        },
    });

    useEffect(() => {
        if (fileRejections.length > 0) {
            let message = fileRejections[0].errors[0].message;
            toast.error(message);
        
        }
    }, [fileRejections]);

    useEffect(() => {
        if (cover != null) {
            const formData = new FormData();
            formData.append("cover", cover);
            router.post(route("user.cover.update"), formData,{

                preserveScroll: true,
                preserveState: true,
            });
        }
    }, [cover]);
    return (
        <div className="rbt-tutor-information-right" {...getRootProps()}>
            <div className="tutor-btn">
                <button
                    onClick={() => {
                        document.getElementById("uploadcover").click();
                    }}
                    className="rbt-btn btn-sm btn-border color-white radius-round-10"
                >
                    {__("Drag / Klik untuk mengunggah sampul")}
                </button>
                <input
                    id="uploadcover"
                    className="hidden"
                    type="file"
                    {...getInputProps()}
                    accept="image/*"
                />
            </div>
        </div>
    );
}

export default UploadCover;
