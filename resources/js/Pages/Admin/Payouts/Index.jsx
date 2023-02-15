import { router } from "@inertiajs/react";
import React, { useCallback } from "react";
import { Modal } from "react-bootstrap";
import BreadCrumb from "../../../Components/Dashboard/BreadCrumb";
import Pagination from "../../../Components/Dashboard/Pagination";
import HeadSeo from "../../../Components/HeadSeo";
import Toaster from "../../../Components/Libs/Toaster";
import Admin from "../../../Layouts/Admin";
import { __ } from "../../../Libs/Lang";
import InputWithLabel from "../../../Components/Dashboard/InputWithLabel";
import { debounce } from "lodash";

function Index({ payouts, filters }) {
    const [detailPayout, setDetailPayout] = React.useState(null);
    const [processing, setProcessing] = React.useState(false);
    const [saveFilters, setSaveFilters] = React.useState(filters);

    const reload = (params) => {
        router.reload({
            data: params,
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {},
        });
    };
    const search = useCallback(
        debounce((e) => {
            reload({
                ...saveFilters,
                search: e.target.value,
            });
        }, 500),
        []
    );

    const setStatus = (status) => {
        if (detailPayout) {
            setProcessing(true);
            router.put(
                route("admin.payout.setStatus", detailPayout.id),
                {
                    status: status,
                },
                {
                    preserveState: true,
                    preserveScroll: true,
                    onSuccess: () => {
                        setProcessing(false);
                        setDetailPayout(null);
                    },
                }
            );
        }
    };
    return (
        <>
            <HeadSeo title={"Payouts"} />
            <BreadCrumb page={"Admin"} subpage={"Payouts"} />
            <Toaster />

            <div className="row">
                <div className="col-12 col-lg-12 d-flex">
                    <div className="card w-100">
                        <div className="card-header py-3">
                            <div className="row g-3">
                                <div className="col-lg-4 col-md-6 me-auto">
                                    <div className="ms-auto position-relative">
                                        <div className="position-absolute top-50 translate-middle-y search-icon px-3">
                                            <i className="bi bi-search" />
                                        </div>
                                        <input
                                            className="form-control ps-5"
                                            type="text"
                                            onChange={search}
                                            defaultValue={saveFilters.search}
                                            placeholder="search transactions"
                                        />
                                    </div>
                                </div>
                                <div className="col-lg-2  col-6 col-md-3">
                                    <select
                                        onChange={(e) => {
                                            reload({
                                                ...saveFilters,
                                                status: e.target.value,
                                            });
                                        }}
                                        defaultValue={saveFilters.status}
                                        className="form-select"
                                    >
                                        <option value="all">All Status</option>
                                        <option value="pending">Pending</option>
                                        <option value="approved">
                                            Success
                                        </option>
                                        <option value="processing">
                                            {" "}
                                            Processing
                                        </option>
                                    </select>
                                </div>
                                <div className="col-lg-2 col-6 col-md-3">
                                    {/* <select
                                        onChange={(e) => {
                                            setSaveFilters({
                                                ...saveFilters,
                                                show: e.target.value,
                                            });
                                        }}
                                        defaultValue={saveFilters.show}
                                        className="form-select"
                                    >
                                        <option value={10}>Show 10</option>
                                        <option value={30}>Show 30</option>
                                        <option value={50}>Show 50</option>
                                        <option value="100">Show 100</option>
                                    </select> */}
                                </div>
                            </div>
                        </div>
                        <div className="card-body">
                            <div className="table-responsive">
                                <table className="table align-middle">
                                    <thead className="table-light">
                                        <tr>
                                            <th>{__("User")}</th>

                                            <th>{__("Jumlah")}</th>
                                            <th>{__("Tanggal")}</th>
                                            <th>{__("Status")}</th>

                                            <th>{__("Aksi")}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {payouts.data.map((payout) => (
                                            <tr key={payout.id}>
                                                <td>{payout.user.username}</td>

                                                <td>{payout.amount}</td>
                                                <td>{payout.created_at}</td>
                                                <td>
                                                    {payout.status ==
                                                        "pending" && (
                                                        <span className="badge bg-warning">
                                                            {__(
                                                                "Menunggu Konfirmasi"
                                                            )}
                                                        </span>
                                                    )}
                                                    {payout.status ==
                                                        "approved" && (
                                                        <span className="badge bg-success">
                                                            {__("Berhasil")}
                                                        </span>
                                                    )}
                                                    {payout.status ==
                                                        "processing" && (
                                                        <span className="badge bg-info">
                                                            {__("Di Proses")}
                                                        </span>
                                                    )}
                                                </td>
                                                <td>
                                                    {/* VIEW */}
                                                    <button
                                                        onClick={() => {
                                                            router.delete(
                                                                route(
                                                                    "admin.payout.destroy",
                                                                    payout.id
                                                                ),
                                                                {
                                                                    preserveState: true,
                                                                    preserveScroll: true,
                                                                }
                                                            );
                                                        }}
                                                        className="btn"
                                                    >
                                                        {/* delete */}
                                                        <i className="bi bi-trash text-danger" />
                                                    </button>
                                                    <button
                                                        onClick={() => {
                                                            setDetailPayout(
                                                                payout
                                                            );
                                                        }}
                                                        className="btn btn-sm btn-primary "
                                                    >
                                                        <i className="bi bi-eye " />{" "}
                                                        {__("Lihat Detail")}
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            {payouts.data.length > 0 && (
                                <Pagination meta={payouts.links} />
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Modal Detail */}
            <Modal show={detailPayout} onHide={() => setDetailPayout(null)}>
                <Modal.Header closeButton>
                    <Modal.Title>
                        Detail Payout #{detailPayout && detailPayout.id}
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <InputWithLabel
                        label={"Bank"}
                        col={12}
                        name="Bank"
                        value={detailPayout && detailPayout.bank_name}
                        readOnly
                        errors={{}}
                    />
                    <InputWithLabel
                        label={"Nomor Rekening"}
                        col={12}
                        name="Nomor Rekening"
                        value={detailPayout && detailPayout.bank_account_number}
                        readOnly
                        errors={{}}
                    />
                    <InputWithLabel
                        label={"Nama Pemilik Rekening"}
                        col={12}
                        name="Nama Pemilik Rekening"
                        value={detailPayout && detailPayout.bank_account_name}
                        readOnly
                        errors={{}}
                    />
                    <InputWithLabel
                        label={"Jumlah"}
                        col={12}
                        name="Jumlah"
                        value={detailPayout && detailPayout.amount}
                        readOnly
                        errors={{}}
                    />
                    <InputWithLabel
                        label={"Tanggal"}
                        col={12}
                        name="Tanggal"
                        value={detailPayout && detailPayout.created_at}
                        readOnly
                        errors={{}}
                    />
                </Modal.Body>
                <div className="col-12 mt-4 mb-4 ">
                    <div className="d-flex justify-content-center">
                        <>
                            <button
                                disabled={processing}
                                onClick={() => {
                                    setStatus("approved");
                                }}
                                className="btn btn-sm btn-success me-2"
                            >
                                <i className="bi bi-check-circle" />{" "}
                                {__("Setujui")}
                            </button>

                            <button
                                disabled={processing}
                                onClick={() => {
                                    setStatus("processing");
                                }}
                                className="btn btn-sm btn-primary ms-2"
                            >
                                {/* process */}
                                <i className="bi bi-arrow-repeat" />{" "}
                                {__("Tandai Sedang Diproses")}
                            </button>
                            <button
                                disabled={processing}
                                onClick={() => {
                                    setStatus("pending");
                                }}
                                className="btn btn-sm btn-warning ms-2"
                            >
                                {/* tandai pending */}
                                <i className="fa fa-clock-o" />{" "}
                                {__("Tandai Pending")}
                            </button>
                        </>
                    </div>
                </div>
            </Modal>
        </>
    );
}

Index.layout = (page) => <Admin children={page} />;
export default Index;
