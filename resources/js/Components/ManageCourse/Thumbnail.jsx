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
function Thumbnail({ data , setData}) {
    const [image, setImage] = useState(data.old_thumbnail);
    const { getInputProps, getRootProps, fileRejections } = useDropzone({
        accept: "image/jpg, image/jpeg, image/png",
        validator: validation,
        onDrop: (acceptedFiles) => {
            const file = acceptedFiles[0];
            setImage(URL.createObjectURL(file));
            setData({ ...data, thumbnail: file });
        },
    });
    useEffect(() => {
        if (fileRejections.length > 0) {
            let message = fileRejections[0].errors[0].message;
            toast.error(message);
        }
    }, [fileRejections]);
    return (
        <div {...getRootProps({ className: "dropzone" })} className="row">
            <div className="col-6">
                <img className="thumbnail-preview" src={image} alt="" />
            </div>
            <div className="col-6">
                <p>
                    Your promo video is a quick and compelling way for students
                    to preview what they’ll learn in your course. Students
                    considering your course are more likely to enroll if your
                    promo video is well-made. Learn how to make your promo video
                    awesome!
                </p>
                <input
                    {...getInputProps({style : {display : "block"}})}
                    accept="image/*"
                    id="thumbnail"
                    type="file"
                    className="input-form"
                />
            </div>
        </div>
    );
}

export default Thumbnail;
