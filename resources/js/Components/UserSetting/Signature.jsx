import { router, usePage } from "@inertiajs/react";
import React, { useRef, useState } from "react";
import ReactSignatureCanvas from "react-signature-canvas";

function Signature() {
    const sigCanvas = useRef({});
    const { sign } = usePage().props.user;

    const clear = () => {
        sigCanvas.current.clear();
    };

    const save = async () => {
        let sign = sigCanvas.current.getTrimmedCanvas().toDataURL("image/png");

        router.post(
            route("user.sign.update"),
            {
                sign: sign,
            },
            {
                preserveScroll: true,
                preserveState: true,
                onSuccess: () => {
                    clear();
                },
            }
        );
    };

    return (
        <div className="row">
            <div className="signature-wrapper col-6">
                <ReactSignatureCanvas
                    ref={sigCanvas}
                    canvasProps={{
                        width: 500,
                        height: 200,
                        className: "sigCanvas",
                    }}
                />
            </div>
            <div className="col-6">
                <p>
                    Tanda tangan anda akan di tampilkan di sertifikat ketika
                    pendaftar kursus telah selesai. kosongkan jika anda tidak
                    memiliki kursus.
                </p>
                <p>Tanda tangan anda saat ini : </p>
                <img src={sign} alt="" />
            </div>
            <div className="col-12 mt--20">
                <div className="rbt-form-group">
                    <button
                        onClick={save}
                        type="submit"
                        className="rbt-btn btn-sm btn-gradient"
                    >
                        Simpan
                    </button>
                    <button
                        onClick={clear}
                        type="submit"
                        className="m-4 rbt-btn btn-sm btn-black"
                    >
                        reset
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Signature;
