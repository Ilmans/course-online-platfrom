import React from "react";
import HeadSeo from "../../Components/HeadSeo";
import BreadCrumb from "../../Components/Dashboard/BreadCrumb";
import Admin from "../../Layouts/Admin";
import { __ } from "../../Libs/Lang";
import NoData from "../../Components/NoData";
import { Modal } from "react-bootstrap";
import InputWithLabel from "../../Components/Dashboard/InputWithLabel";
import { Link, router, useForm } from "@inertiajs/react";
import Toaster from "../../Components/Libs/Toaster";
import Trx from "./../Admin/Settings/Trx";
function Payments({ payment_methods, feeCheckout }) {
    const [show, setShow] = React.useState(false);
    const { data, setData, post, errors, processing } = useForm({
        bank_type: "",
        bank_number: "",
        bank_name: "",
        bank_account: "",
        status: "",
    });

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value });
    };

    const store = (e) => {
        e.preventDefault();

        post(route("admin.payments.store"), {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                setShow(false);
            },
        });
    };

    const setStatus = (e, id) => {
        const status = e.target.checked ? "Active" : "Inactive";
        router.put(
            route("admin.payment.setStatus", id),
            {
                status: status,
            },
            {
                preserveScroll: true,
                preserveState: true,
            }
        );
    };

    return (
        <>
            <HeadSeo title="Pengaturan Pembayaran" />
            <BreadCrumb page="Admin" subpage="Pengaturan pembayaran" />
            <Toaster />
            {/* modal create bank */}
            <Modal
                show={show}
                onHide={() => setShow(false)}
                backdrop="static"
                keyboard={false}
            >
                <Modal.Header closeButton>
                    <Modal.Title>Tambah Rekening</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <form onSubmit={store}>
                        <div className="">
                            <InputWithLabel
                                col={12}
                                label="Bank"
                                type="text"
                                onChange={handleChange}
                                errors={errors}
                                name="bank_type"
                                placeholder="BCA/BRI/DANA/OVO/ETC"
                            />
                        </div>
                        <div className="mt-4">
                            <InputWithLabel
                                col={12}
                                label="No Rekening/Ewallet"
                                type="number"
                                onChange={handleChange}
                                errors={errors}
                                name="bank_number"
                                placeholder="no rekening"
                            />
                        </div>
                        <div className="mt-4">
                            <InputWithLabel
                                col={12}
                                label="Atas Nama"
                                type="text"
                                onChange={handleChange}
                                errors={errors}
                                name="bank_name"
                                placeholder="Ilman s"
                            />
                        </div>
                        <div className="mt-4">
                            <div className="col-12">
                                <select
                                    className={`form-control ${
                                        errors.status ? "is-invalid" : ""
                                    }`}
                                    name="status"
                                    onChange={handleChange}
                                >
                                    <option value="">Pilih Status</option>
                                    <option value="Active">Aktif</option>
                                    <option value="Inactive">
                                        Tidak Aktif
                                    </option>
                                </select>
                                <div className="invalid-feedback">
                                    {errors.status ? errors.status : ""}
                                </div>
                            </div>
                        </div>
                        <div className="mt-4">
                            <button
                                disabled={processing}
                                type="submit"
                                className="btn btn-dark btn-sm"
                            >
                                {processing ? (
                                    <i className="fa fa-spinner fa-spin"></i>
                                ) : (
                                    "Simpan"
                                )}
                            </button>
                        </div>
                    </form>
                </Modal.Body>
            </Modal>

            <div className="row">
                <div className="col-12" col-lg-12>
                    <div className="card w-100">
                        <div className="card-header py-3">
                            <Trx feeCheckout={feeCheckout} />
                        </div>
                    </div>
                </div>
                <div className="col-12 col-lg-12 d-flex">
                    <div className="card w-100">
                        <div className="card-header py-3">
                            <div className="row g-3">
                                <div className="col-lg-12 col-md-6 me-auto">
                                    <div className="ms-auto position-relative d-flex justify-content-between">
                                        <h5>Daftar Rekening</h5>
                                        <button
                                            onClick={() => setShow(true)}
                                            className="btn btn-sm btn-dark"
                                        >
                                            Tambah Rekening
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="card-body">
                            <div className="table-responsive">
                                <table className="table align-middle">
                                    <thead className="table-light">
                                        <tr>
                                            <th></th>
                                            <th>{__("Bank")}</th>
                                            <th>{__("Nomor Rek/Bank")}</th>

                                            <th>{__("Nama Pemilik")}</th>
                                            <th>{__("Status")}</th>

                                            <th>{__("Aksi")}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {payment_methods.data.length == 0 && (
                                            <tr>
                                                <td colSpan="6">
                                                    <NoData button={false} />
                                                </td>
                                            </tr>
                                        )}
                                        {payment_methods.data.map(
                                            (paymentMethod, i) => (
                                                <tr key={i}>
                                                    <td>{i + 1}</td>
                                                    <td>
                                                        {
                                                            paymentMethod.bank_type
                                                        }
                                                    </td>
                                                    <td>
                                                        {
                                                            paymentMethod.bank_number
                                                        }
                                                    </td>
                                                    <td>
                                                        {
                                                            paymentMethod.bank_name
                                                        }
                                                    </td>
                                                    <td>
                                                        <div className="form-check form-switch">
                                                            <input
                                                                className="form-check-input"
                                                                type="checkbox"
                                                                onChange={(e) =>
                                                                    setStatus(
                                                                        e,
                                                                        paymentMethod.id
                                                                    )
                                                                }
                                                                checked={
                                                                    paymentMethod.status ==
                                                                    "Active"
                                                                }
                                                                id="flexSwitchCheckDefault"
                                                            />
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <Link
                                                            method="delete"
                                                            href={route(
                                                                "admin.payment.destroy",
                                                                {
                                                                    id: paymentMethod.id,
                                                                }
                                                            )}
                                                            class="text-danger"
                                                            data-bs-toggle="tooltip"
                                                            data-bs-placement="bottom"
                                                            title=""
                                                            data-bs-original-title="Delete"
                                                            aria-label="Delete"
                                                        >
                                                            <i class="bi bi-trash-fill"></i>
                                                        </Link>
                                                    </td>
                                                </tr>
                                            )
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

Payments.layout = (page) => <Admin children={page} />;
export default Payments;
