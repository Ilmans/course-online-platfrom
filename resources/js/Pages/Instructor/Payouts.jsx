import React, { useEffect, useState } from "react";
import Instructor from "../../Layouts/Instructor";
import HeadSeo from "../../Components/HeadSeo";
import BreadCrumb from "../../Components/Dashboard/BreadCrumb";
import { __ } from "../../Libs/Lang";
import NoData from "../../Components/NoData";
import Pagination from "../../Components/Dashboard/Pagination";
import Select from "react-select";
import InputWithLabel from "../../Components/Dashboard/InputWithLabel";
import { useForm } from "@inertiajs/react";
import Toaster from "../../Components/Libs/Toaster";
import { Alert } from "react-bootstrap";
const banks = [
    { label: "BNI", value: "bni" },
    { label: "BRI", value: "bri" },
    { label: "BCA", value: "bca" },
    { label: "Mandiri", value: "mandiri" },
    { label: "Permata", value: "permata" },
    { label: "CIMB Niaga", value: "cimb" },
    { label: "Danamon", value: "danamon" },
    { label: "BTPN", value: "btpn" },
    { label: "OVO", value: "ovo" },
    { label: "DANA", value: "dana" },
    { label: "Gopay", value: "gopay" },
    { label: "LinkAja", value: "linkaja" },
];

function Payouts({ payouts, tenLastHistory, balance }) {
    const [fromHistory, setFromHistory] = useState(false);
    const [optionsHistory, setOptionsHistory] = useState([]);
    // setOptionsHistory(tenLastHistory);
    useEffect(() => {
        const data = tenLastHistory.map((history) => {
            return {
                label:
                    history.bank_name +
                    " - " +
                    history.bank_account_name +
                    "(" +
                    history.bank_account_number +
                    ")",
                value: history.id,
            };
        });
        setOptionsHistory(data);
    }, [tenLastHistory]);

    const { data, setData, errors, post, processing, reset } = useForm({
        from_history: "",
        bank_name: "",
        bank_account_name: "",
        bank_account_number: "",
        amount: "",
    });

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value });
    };

    const submit = (e) => {
        e.preventDefault();
        post(route("instructor.payout.request"), {
            preserveScroll: true,
            preserveState: true,
        });
    };

    useEffect(() => {
        reset();
    }, [fromHistory]);
    return (
        <>
            <HeadSeo title="Payouts" />
            <BreadCrumb page="Instruktur" subpage="Payouts" />
            <Toaster />

            <div className="row">
                <div className="col-12">
                    <Alert variant="info">
                        <p> Saldo Anda : Rp {balance.toLocaleString()}</p>
                    </Alert>
                </div>
                <div className="col-12 col-lg-9 d-flex">
                    <div className="card w-100">
                        <div className="card-header py-3">
                            <div className="row g-3">
                                <div className="col-lg-4 col-md-6 me-auto">
                                    <h5 className="mb-0">
                                        {__("Riwayat Penarikan Dana")}
                                    </h5>
                                </div>
                                {/* <div className="col-lg-2">
                                    <button
                                        onClick={() => setShow(true)}
                                        className="btn btn-sm btn-dark"
                                    >
                                        <i className="bi bi-plus" /> Buat Diskon
                                    </button>
                                </div> */}
                            </div>
                        </div>
                        <div className="card-body">
                            <div className="table-responsive">
                                <table className="table align-middle">
                                    <thead className="table-light">
                                        <tr>
                                            <th>ID</th>
                                            <th>Bank</th>
                                            <th>Atas Nama</th>
                                            <th>Tujuan/Rekening</th>
                                            <th>Jumlah</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {payouts.data.length == 0 && (
                                            <tr>
                                                <td colSpan="6">
                                                    <NoData button={false} />
                                                </td>
                                            </tr>
                                        )}
                                        {payouts.data.map((payout) => (
                                            <tr key={payout.id}>
                                                <td># {payout.id}</td>
                                                <td>{payout.bank_name}</td>
                                                <td>
                                                    {payout.bank_account_name}
                                                </td>

                                                <td>
                                                    {payout.bank_account_number}
                                                </td>
                                                <td>
                                                    Rp{" "}
                                                    {payout.amount.toLocaleString()}
                                                </td>
                                                <td>
                                                    {payout.status ==
                                                        "pending" && (
                                                        <span className="badge bg-warning">
                                                            {__(
                                                                "Belum Di Proses"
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
                                                        "failed" && (
                                                        <span className="badge bg-danger">
                                                            {__("Gagal")}
                                                        </span>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <Pagination meta={payouts.links} />
                        </div>
                    </div>
                </div>
                <div className="col-12 col-lg-3 d-flex">
                    <div className="card w-100">
                        <div className="card-header py-3">
                            <h5 className="mb-0">Request Penarikan Dana</h5>
                        </div>
                        <div className="card-body">
                            <form onSubmit={submit} className="row g-3">
                                <div className="col-12">
                                    <input
                                        onChange={() =>
                                            setFromHistory(!fromHistory)
                                        }
                                        type="checkbox"
                                    />{" "}
                                    <label htmlFor="">
                                        {" "}
                                        Pilih dari riwayat
                                    </label>
                                </div>

                                {fromHistory ? (
                                    <>
                                        <div className="col-12">
                                            <label
                                                htmlFor="history"
                                                className="form-label"
                                            >
                                                Daftar Rekening
                                            </label>
                                            <Select
                                                onChange={(e) => {
                                                    setData({
                                                        ...data,
                                                        from_history: e.value,
                                                    });
                                                }}
                                                value={optionsHistory.filter(
                                                    (option) =>
                                                        option.value ===
                                                        data.from_history
                                                )}
                                                className="is-invalid"
                                                isMulti={false}
                                                name="from_history"
                                                options={optionsHistory}
                                            />
                                            <div className="invalid-feedback">
                                                {errors.from_history &&
                                                    errors.from_history}
                                            </div>
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <div className="col-12">
                                            <label
                                                htmlFor="bank_name"
                                                className="form-label"
                                            >
                                                Bank
                                            </label>

                                            <Select
                                                onChange={(e) => {
                                                    setData({
                                                        ...data,
                                                        bank_name: e.value,
                                                    });
                                                }}
                                                value={banks.filter((bank) => {
                                                    return (
                                                        bank.value ===
                                                        data.bank_name
                                                    );
                                                })}
                                                className="is-invalid"
                                                isMulti={false}
                                                name="bank_name"
                                                options={banks}
                                            />
                                            <div className="invalid-feedback">
                                                {errors.bank_name &&
                                                    errors.bank_name}
                                            </div>
                                        </div>
                                        <InputWithLabel
                                            label="Atas Nama"
                                            col={12}
                                            errors={errors}
                                            name="bank_account_name"
                                            type="text"
                                            onChange={handleChange}
                                        />
                                        <InputWithLabel
                                            label="Nomor Rekening"
                                            col={12}
                                            errors={errors}
                                            name="bank_account_number"
                                            type="text"
                                            onChange={handleChange}
                                        />
                                    </>
                                )}
                                <InputWithLabel
                                    label="Jumlah"
                                    col={12}
                                    errors={errors}
                                    name="amount"
                                    type="number"
                                    onChange={handleChange}
                                />

                                <div className="col-12">
                                    <button
                                        type="submit"
                                        className="btn btn-dark w-100"
                                    >
                                        {__("Request Penarikan")}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

Payouts.layout = (page) => <Instructor children={page} />;
export default Payouts;
