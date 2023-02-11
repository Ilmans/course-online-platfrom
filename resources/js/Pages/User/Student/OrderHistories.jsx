import { Link } from "@inertiajs/react";
import React from "react";
import Toaster from "../../../Components/Libs/Toaster";
import App from "../../../Layouts/App";
import LeftBar from "../../../Layouts/Student/LeftBar";
import { __ } from "../../../Libs/Lang";
function OrderHistories({ orderHistories }) {
    return (
        <>
            <Toaster />
            <div>
                <div className="rbt-dashboard-area mt-4 t rbt-section-overlayping-top rbt-section-gapBottom">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-12">
                                {/* Start Dashboard Top  */}

                                {/* End Dashboard Top  */}
                                <div className="row g-5">
                                    {/* leftbar */}
                                    <LeftBar />
                                    {/*  */}

                                    <div className="col-lg-9">
                                        <div className="rbt-dashboard-content bg-color-white rbt-shadow-box">
                                            <div className="content">
                                                <div className="section-title">
                                                    <h4 className="rbt-title-style-3">
                                                        {__(
                                                            "Riwayat Transaksi"
                                                        )}
                                                    </h4>
                                                </div>
                                                <div className="rbt-dashboard-table table-responsive mobile-table-750">
                                                    <table className="rbt-table table table-borderless">
                                                        <thead>
                                                            <tr>
                                                                <th>
                                                                    Order ID
                                                                </th>
                                                                <th>
                                                                    {__(
                                                                        "Kursus"
                                                                    )}
                                                                </th>
                                                                <th>
                                                                    {__(
                                                                        "Tanggal"
                                                                    )}
                                                                </th>
                                                                <th>
                                                                    {__(
                                                                        "Harga"
                                                                    )}
                                                                </th>
                                                                <th>Status</th>
                                                                <th></th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {orderHistories.map(
                                                                (history) => (
                                                                    <tr>
                                                                        <th>
                                                                            <Link
                                                                                href={
                                                                                    history.status ==
                                                                                    "pending"
                                                                                        ? route(
                                                                                              "course.checkout.success",
                                                                                              history.id
                                                                                          )
                                                                                        : "#"
                                                                                }
                                                                            >
                                                                                {
                                                                                    history.order_reference
                                                                                }
                                                                            </Link>
                                                                        </th>
                                                                        <td>
                                                                            <Link
                                                                                href={route(
                                                                                    "course.show",
                                                                                    history
                                                                                        .course
                                                                                        .slug
                                                                                )}
                                                                            >
                                                                                {
                                                                                    history
                                                                                        .course
                                                                                        .name
                                                                                }
                                                                            </Link>
                                                                        </td>
                                                                        <td>
                                                                            {
                                                                                history.created_at
                                                                            }
                                                                        </td>

                                                                        <td>
                                                                            {history.price.toLocaleString()}
                                                                        </td>
                                                                        <td>
                                                                            <span
                                                                                className={`rbt-badge-5 bg-color-${
                                                                                    history.status ==
                                                                                    "success"
                                                                                        ? "success"
                                                                                        : "warning"
                                                                                }-opacity color-${
                                                                                    history.status ==
                                                                                    "success"
                                                                                        ? "success"
                                                                                        : "warning"
                                                                                }`}
                                                                            >
                                                                                {
                                                                                    history.status
                                                                                }
                                                                            </span>
                                                                        </td>
                                                                        <td>
                                                                            {history.status ==
                                                                            "success" ? (
                                                                                <>
                                                                                    <button
                                                                                        onClick={() => {
                                                                                            // go to new tab
                                                                                            window.open(
                                                                                                route(
                                                                                                    "invoice",
                                                                                                    history.id
                                                                                                ),
                                                                                                "_blank"
                                                                                            );
                                                                                        }}
                                                                                        className="btn btn-sm  btn-primary"
                                                                                    >
                                                                                        {__(
                                                                                            "Faktur"
                                                                                        )}{" "}
                                                                                        <i className="fas fa-eye"></i>
                                                                                    </button>
                                                                                </>
                                                                            ) : (
                                                                                <>
                                                                                    {history.payment_details !=
                                                                                        null && (
                                                                                        <button
                                                                                            onClick={() => {
                                                                                                window.open(
                                                                                                    JSON.parse(
                                                                                                        history.payment_details
                                                                                                    )
                                                                                                        .pdf_url,
                                                                                                    "_blank"
                                                                                                );
                                                                                            }}
                                                                                            className="btn btn-sm btn-secondary"
                                                                                        >
                                                                                            {__(
                                                                                                "Download"
                                                                                            )}
                                                                                        </button>
                                                                                    )}
                                                                                </>
                                                                            )}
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
                            </div>
                        </div>
                    </div>
                </div>
                {/* End Card Style */}
            </div>
        </>
    );
}

OrderHistories.layout = (page) => <App children={page} />;
export default OrderHistories;
