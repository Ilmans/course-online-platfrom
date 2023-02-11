import React from "react";
import { Modal } from "react-bootstrap";
import { __ } from "../../../Libs/Lang";
function Show({ showHistory, setShowHistory}) {
    return (
        <Modal
            show={showHistory}
            onHide={() => setShowHistory(null)}
            size="md"
            aria-labelledby="contained-modal-title-vcenter"
            centered
        >
            <Modal.Header closeButton>
                <Modal.Title id="contained-modal-title-vcenter">
                    Detail Transaksi
                </Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <div className="d-flex">
                    <div className="col-6">
                        <div className="mb-3">
                            <label className="form-label">Transaksi</label>
                        </div>
                    </div>
                    <div className="col-6">
                        <label className="">Order ID</label>
                        <p className="text-bold">
                            #{showHistory.order_reference}
                        </p>
                        <label className="form-label">Harga</label>
                        <p className="">
                            Rp {showHistory.price.toLocaleString()} + Tax Rp{" "}
                            {showHistory.tax.toLocaleString()}
                        </p>
                        <label className="form-label">Metode</label>
                        <br />
                        <p className="badge bg-secondary">
                            {showHistory.payment_details == null
                                ? "MANUAL"
                                : "MIDTRANS"}
                        </p>{" "}
                        -{" "}
                        <span
                            className={`text-${
                                showHistory.status == "success"
                                    ? "success"
                                    : "warning"
                            }`}
                        >
                            {showHistory.status == "success"
                                ? __("Sudah Dibayar")
                                : __("Belum Dibayar")}
                        </span>
                    </div>
                </div>
                <hr />
                <div className="d-flex">
                    <div className="col-6">
                        <div className="mb-3">
                            <label className="form-label">Lainnya</label>
                        </div>
                    </div>
                    <div className="col-6">
                        <label className="form-label">{__("Pembeli")} : </label>
                        <p className="text-bold">
                            {showHistory.user.email}
                            <br />
                            {showHistory.user.phone}
                        </p>

                        <label className="form-label">
                            {__("Penjual")}/Kursus Author
                        </label>

                        <br />
                        <p className="text-bold">
                            {showHistory.seller.email} <br />
                            {showHistory.seller.phone}
                        </p>
                        <label className="form-label">{__("Kursus")}</label>
                        <br />
                        <p className="text-bold">{showHistory.course.name}</p>
                    </div>
                </div>
            </Modal.Body>
            <Modal.Footer>
                <button
                    className="btn btn-danger"
                    onClick={() => setShowHistory(null)}
                >
                    Tutup
                </button>
            </Modal.Footer>
        </Modal>
    );
}

export default Show;
