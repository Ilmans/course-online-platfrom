import { useForm } from "@inertiajs/react";
import React from "react";
import { Modal } from "react-bootstrap";
import ReactQuill from "react-quill";

import "react-quill/dist/quill.snow.css";
import { toast } from "react-toastify";

function Unpublish({ course, disabled, children, variant = "primary" }) {
    const [show, setShow] = React.useState(false);
    const { data, setData, put, processing } = useForm({
        status: "unpublished",
        reason: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (data.reason == "") {
            toast.error("Alasan tidak boleh kosong");
            return;
        }
        put(
            route("admin.course.set", {
                course: course.id,
                status: data.status,
            }),
            {
                preserveScroll: true,
                preserveState: true,
                onSuccess: () => {
                    setShow(false);
                },
            }
        );
    };

    return (
        <>
            <Modal
                onHide={() => setShow(false)}
                show={show}
                backdrop="static"
                keyboard={false}
                // large
                size="lg"
            >
                <Modal.Header closeButton>
                    <Modal.Title>Unpublish Course</Modal.Title>
                </Modal.Header>
                <form id="unpublishedform" onSubmit={handleSubmit}>
                    <Modal.Body>
                        <label htmlFor="">Masukan alasan : </label>
                        <ReactQuill
                            theme="snow"
                            onChange={(value) =>
                                setData({ ...data, reason: value })
                            }
                            value={data.reason}
                            modules={{
                                toolbar: [
                                    ["bold", "italic", "underline"],
                                    [{ list: "ordered" }, { list: "bullet" }],
                                    ["blockquote", "code-block"],
                                ],
                            }}
                            formats={[
                                "bold",
                                "italic",
                                "underline",
                                "blockquote",
                                "list",
                                "bullet",
                                "indent",
                            ]}
                        />
                    </Modal.Body>
                    <Modal.Footer>
                        <button
                            type="submit"
                            disabled={processing}
                            className="btn btn-primary"
                        >
                            {processing ? (
                                <i className="fa fa-spinner fa-spin"></i>
                            ) : (
                                <>Unpublish</>
                            )}
                        </button>
                    </Modal.Footer>
                </form>
            </Modal>
            <button
                onClick={() => setShow(true)}
                disabled={disabled}
                type="button"
                className={`btn btn-${variant} mx-2`}
            >
                {processing ? (
                    <i className="fa fa-spinner fa-spin"></i>
                ) : (
                    <>{children}</>
                )}
            </button>
        </>
    );
}

export default Unpublish;
