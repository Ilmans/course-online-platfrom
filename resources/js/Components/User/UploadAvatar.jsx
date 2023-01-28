import { router } from "@inertiajs/react";
import React, { useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import { toast } from "react-toastify";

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

function UploadAvatar({ user }) {
    const [image, setImage] = useState(null);
    const [avatar, setAvatar] = useState(null);
    const { getRootProps, getInputProps, fileRejections } = useDropzone({
        accept: "image/jpg, image/jpeg, image/png",
        validator: validation,
        onDrop: (acceptedFiles) => {
            const file = acceptedFiles[0];
            setAvatar(file);
            setImage(URL.createObjectURL(file));
        },
    });

    useEffect(() => {
        if (fileRejections.length > 0) {
            let message = fileRejections[0].errors[0].message;
            toast.error(message);
        }
    }, [fileRejections]);

    useEffect(() => {
        if (avatar != null) {
            const formData = new FormData();
            formData.append("avatar", avatar);
            router.post(route("user.avatar.update"), formData, {
                preserveScroll: true,
                preserveState: true,
            });
        }
    }, [avatar]);

    return (
        <>
            <div
                {...getRootProps({ className: "dropzone" })}
                className="thumbnail rbt-avatars size-lg position-relative "
            >
                <img
                    src={image != null ? image : user.image}
                    alt="avatar"
                    width={"50px"}
                    height="20px"
                />
                <div className="rbt-edit-photo-inner">
                    <button
                        type="button"
                        onClick={() => {
                            document.getElementById("uploadavatar").click();
                        }}
                        className="rbt-edit-photo"
                        title="Upload Photo"
                    >
                        <i className="feather-camera" />
                    </button>
                    {/* hidden input */}

                    <input
                        type="file"
                        accept="image/*"
                        id="uploadavatar"
                        {...getInputProps()}
                    />
                </div>
            </div>
        </>
    );
}

export default UploadAvatar;
