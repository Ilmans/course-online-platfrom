import React, { useCallback } from "react";
import BreadCrumb from "../../../Components/Dashboard/Breadcrumb";
import HeadSeo from "../../../Components/HeadSeo";
import Admin from "../../../Layouts/Admin";
import { __ } from "../../../Libs/Lang";
import Pagination from "../../../Components/Dashboard/Pagination";
import { Link, router } from "@inertiajs/react";
import { debounce } from "lodash";
import Toaster from "../../../Components/Libs/Toaster";
import { Modal } from "react-bootstrap";
import Show from "./Show";
function Index({ order_histories, filters }) {
    const [saveFilters, setSaveFilters] = React.useState(filters);
    const [showHistory, setShowHistory] = React.useState(null);
    const getData = (data) => {
        router.reload({
            data: data,
            only: ["order_histories"],
        });
    };

    const search = debounce(
        useCallback((e) => {
            setSaveFilters({ ...saveFilters, search: e.target.value });
        }, []),
        500
    );

    React.useEffect(() => {
        if (saveFilters != filters) {
            getData(saveFilters);
        }
    }, [saveFilters]);

    const setStatus = (e, id) => {
        const status = e.target.checked ? "success" : "pending";
        router.put(
            route("admin.transaction.set", { id: id, status: status }),
            {}
        );
    };
    return (
        <>
            <HeadSeo title="Daftar Transaksi" />
            <BreadCrumb page={"Admin"} subpage={__("Daftar Transaksi")} />
            <Toaster />
            {/* modal */}
            {showHistory && (
                <Show
                    showHistory={showHistory}
                    setShowHistory={setShowHistory}
                />
            )}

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
                                <div className="col-lg-2 col-6 col-md-3">
                                    <select
                                        onChange={(e) => {
                                            setSaveFilters({
                                                ...saveFilters,
                                                status: e.target.value,
                                            });
                                        }}
                                        defaultValue={saveFilters.status}
                                        className="form-select"
                                    >
                                        <option value="all">All Status</option>
                                        <option value="pending">Pending</option>
                                        <option value="success">Success</option>
                                    </select>
                                </div>
                                <div className="col-lg-2 col-6 col-md-3">
                                    <select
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
                                    </select>
                                </div>
                            </div>
                        </div>
                        <div className="card-body">
                            <div className="table-responsive">
                                <table className="table align-middle">
                                    <thead className="table-light">
                                        <tr>
                                            <th>Order ID</th>
                                            <th>{__("Pembeli")}</th>
                                            <th>{__("Kursus")}</th>

                                            <th>{__("Harga")}</th>
                                            <th>{__("Sukses")}</th>
                                            <th>{__("Metode")}</th>
                                            <th>{__("Tanggal")}</th>
                                            <th>{__("Aksi")}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {order_histories.data.map((history) => (
                                            <tr key={history.id}>
                                                <td>
                                                    #{history.order_reference}
                                                </td>
                                                <td>{history.user.username}</td>
                                                <td>{history.course.name}</td>

                                                <td>
                                                    {history.price.toLocaleString()}
                                                </td>
                                                <td>
                                                    {/* toggle */}
                                                    <div className="form-check form-switch">
                                                        <input
                                                            className="form-check-input"
                                                            type="checkbox"
                                                            onChange={(e) =>
                                                                setStatus(
                                                                    e,
                                                                    history.id
                                                                )
                                                            }
                                                            checked={
                                                                history.status ==
                                                                "success"
                                                            }
                                                            id="flexSwitchCheckDefault"
                                                        />
                                                    </div>
                                                </td>
                                                <td>
                                                    <span className="badge bg-success">
                                                        {history.payment_details ===
                                                        null
                                                            ? "Manual"
                                                            : "MIDTRANS"}
                                                    </span>
                                                </td>
                                                <td>
                                                    {history.created_at
                                                        .split("T")[0]
                                                        .split("-")
                                                        .reverse()
                                                        .join("-")}
                                                </td>
                                                <td>
                                                    {/* only Delete */}

                                                    {/* VIEW */}
                                                    <button
                                                        onClick={() => {
                                                            setShowHistory(
                                                                history
                                                            );
                                                        }}
                                                        className="btn"
                                                    >
                                                        <i className="bi bi-eye-fill text-primary"></i>
                                                    </button>
                                                    <Link
                                                        method="delete"
                                                        href={route(
                                                            "admin.transaction.destroy",
                                                            {
                                                                id: history.id,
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
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            {order_histories.data.length > 0 && (
                                <Pagination meta={order_histories.links} />
                            )}
                        </div>
                    </div>
                </div>
            </div>
            {/*end row*/}
        </>
    );
}

Index.layout = (page) => <Admin children={page} />;
export default Index;
