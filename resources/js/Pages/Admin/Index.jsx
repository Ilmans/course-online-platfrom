import React from "react";
import ChartStatus from "../../Components/Course/ChartStatus";

import Admin from "../../Layouts/Admin";
import { __ } from "../../Libs/Lang";
import ChartDashboard from "./ChartDashboard";
function Index({ summary, courses_count, grafiktransactions }) {
    console.log(summary);
    return (
        <>
            <div>
                {/*start content*/}

                <div className="row row-cols-1 row-cols-lg-2 row-cols-xl-4">
                    <div className="col">
                        <div className="card rounded-4">
                            <div className="card-body">
                                <div className="d-flex align-items-center">
                                    <div className>
                                        <p className="mb-1">
                                            {__("Total Transaksi")}
                                        </p>
                                        <h4 className="mb-0">
                                            Rp {summary.transactions.alltime}
                                        </h4>
                                        <p className="mb-0 mt-2 font-13">
                                            <span>
                                                Rp{" "}
                                                {summary.transactions.thismonth}{" "}
                                                {__("Bulan ini")}
                                            </span>
                                        </p>
                                    </div>
                                    <div className="ms-auto widget-icon bg-primary text-white">
                                        <i className="bi bi-basket2" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col">
                        <div className="card rounded-4">
                            <div className="card-body">
                                <div className="d-flex align-items-center">
                                    <div className>
                                        <p className="mb-1">
                                            {__("Total Pendapatan")}
                                        </p>
                                        <h4 className="mb-0">
                                            Rp {summary.incomes.alltime}
                                        </h4>
                                        <p className="mb-0 mt-2 font-13">
                                            <i className="bi bi-arrow-up" />
                                            <span>
                                                Rp {summary.incomes.thismonth}{" "}
                                                {__("Bulan ini")}
                                            </span>
                                        </p>
                                    </div>
                                    <div className="ms-auto widget-icon bg-success text-white">
                                        <i className="bi bi-currency-dollar" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col">
                        <div className="card rounded-4">
                            <div className="card-body">
                                <div className="d-flex align-items-center">
                                    <div className>
                                        <p className="mb-1">
                                            {__("Jumlah Kursus")}
                                        </p>
                                        <h4 className="mb-0">
                                            {summary.courses.alltime}
                                        </h4>
                                        <p className="mb-0 mt-2 font-13">
                                            <span>
                                                {summary.courses.thismonth}{" "}
                                                {__("Bulan ini")}
                                            </span>
                                        </p>
                                    </div>
                                    <div className="ms-auto widget-icon bg-orange text-white">
                                        {/* icon which related to courses */}
                                        <i className="fas fa-book" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col">
                        <div className="card rounded-4">
                            <div className="card-body">
                                <div className="d-flex align-items-center">
                                    <div className>
                                        <p className="mb-1">
                                            {__("Jumlah User")}
                                        </p>
                                        <h4 className="mb-0">
                                            {summary.users.alltime}
                                        </h4>
                                        <p className="mb-0 mt-2 font-13">
                                            <span>
                                                {summary.users.thismonth}{" "}
                                                {__("Bulan ini")}
                                            </span>
                                        </p>
                                    </div>
                                    <div className="ms-auto widget-icon bg-info text-white">
                                        <i className="bi bi-people-fill" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/*end row*/}
                <div className="row">
                    <div className="col-12 col-lg-8 col-xl-8 d-flex">
                        <div className="card w-100 rounded-4">
                            <div className="card-body">
                                <div className="d-flex align-items-center mb-3">
                                    <h6 className="mb-0">
                                        {__("Grafik Bulanan")}
                                    </h6>
                                </div>
                                <div className="d-flex align-items-center gap-3">
                                    <div className>
                                        <h4 className="text-success mb-0">
                                            {grafiktransactions.total_count}
                                        </h4>
                                        <p className="mb-0">Transaksi Sukses</p>
                                    </div>
                                    <div className="vr" />
                                    <div className>
                                        <h4 className="text-pink mb-0">
                                            {grafiktransactions.total_trx.toLocaleString()}
                                        </h4>
                                        <p className="mb-0">
                                            Transaksi Sukses (RP)
                                        </p>
                                    </div>
                                    <div className>
                                        <h4 className="text-warning mb-0">
                                            {grafiktransactions.total_income.toLocaleString()}
                                        </h4>
                                        <p className="mb-0">Pendapatan (RP)</p>
                                    </div>
                                </div>
                                <ChartDashboard
                                    grafiktransactions={grafiktransactions}
                                />
                            </div>
                        </div>
                    </div>
                    <div className="col-12 col-lg-4 col-xl-4 d-flex">
                        <div className="card w-100 rounded-4">
                            <div className="card-body">
                                <div className="d-flex align-items-center mb-3">
                                    <h6 className="mb-0">
                                        {__("Kursus Berdasarkan Status")}
                                    </h6>
                                </div>
                                <ChartStatus courses_count={courses_count} />
                            </div>
                            <ul className="list-group list-group-flush mb-0 shadow-none">
                                <li className="list-group-item bg-transparent border-top">
                                    <i className="bi bi-circle-fill me-2 font-weight-bold text-primary" />{" "}
                                    Published{" "}
                                    <span className="float-end">
                                        {courses_count.published}
                                    </span>
                                </li>
                                <li className="list-group-item bg-transparent">
                                    <i className="bi bi-circle-fill me-2 font-weight-bold text-orange" />{" "}
                                    Pending{" "}
                                    <span className="float-end">
                                        {courses_count.pending}
                                    </span>
                                </li>
                                <li className="list-group-item bg-transparent">
                                    <i className="bi bi-circle-fill me-2 font-weight-bold text-secondary" />{" "}
                                    Draft{" "}
                                    <span className="float-end">
                                        {courses_count.draft}
                                    </span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                {/*end row*/}
                <div className="row row-cols-1 row-cols-lg-4 radial-charts g-4">
                    <div className="col">
                        <div className="card rounded-4">
                            <div className="card-body">
                                <div className="text-center">
                                    <p className="mb-1">Orders</p>
                                    <h4 className>9,254</h4>
                                </div>
                                <div className>
                                    <div id="chart3" />
                                </div>
                                <div className="text-center">
                                    <p className="mb-1">Completed</p>
                                    <h4 className>5632</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col">
                        <div className="card rounded-4">
                            <div className="card-body">
                                <div className="text-center">
                                    <p className="mb-1">Unique Visitors</p>
                                    <h4 className>5,2684</h4>
                                </div>
                                <div className>
                                    <div id="chart4" />
                                </div>
                                <div className="text-center">
                                    <p className="mb-1">
                                        Increased since Last Week
                                    </p>
                                    <h4 className>25%</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col">
                        <div className="card rounded-4">
                            <div className="card-body">
                                <div className="text-center">
                                    <p className="mb-1">Impressions</p>
                                    <h4 className>7,362</h4>
                                </div>
                                <div className>
                                    <div id="chart5" />
                                </div>
                                <div className="text-center">
                                    <p className="mb-1">
                                        Increased since Last Week
                                    </p>
                                    <h4 className>45%</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col">
                        <div className="card rounded-4">
                            <div className="card-body">
                                <div className="text-center">
                                    <p className="mb-1">Followers</p>
                                    <h4 className>4278K</h4>
                                </div>
                                <div className>
                                    <div id="chart6" />
                                </div>
                                <div className="text-center">
                                    <p className="mb-1">
                                        Increased since Last Week
                                    </p>
                                    <h4 className>55%</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/*end row*/}
                <div className="row">
                    <div className="col-12 col-lg-12 col-xl-12 d-flex">
                        <div className="card rounded-4 w-100">
                            <div className="card-body">
                                <div className="d-flex align-items-center mb-3">
                                    <h6 className="mb-0">
                                        Top Selling Products
                                    </h6>
                                    <div className="fs-5 ms-auto dropdown">
                                        <div
                                            className="dropdown-toggle dropdown-toggle-nocaret cursor-pointer"
                                            data-bs-toggle="dropdown"
                                        >
                                            <i className="bi bi-three-dots" />
                                        </div>
                                        <ul className="dropdown-menu">
                                            <li>
                                                <a
                                                    className="dropdown-item"
                                                    href="#"
                                                >
                                                    Action
                                                </a>
                                            </li>
                                            <li>
                                                <a
                                                    className="dropdown-item"
                                                    href="#"
                                                >
                                                    Another action
                                                </a>
                                            </li>
                                            <li>
                                                <hr className="dropdown-divider" />
                                            </li>
                                            <li>
                                                <a
                                                    className="dropdown-item"
                                                    href="#"
                                                >
                                                    Something else here
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className>
                                    <div className="d-flex align-items-start gap-3">
                                        <div className="product-box border">
                                            <img
                                                src="assets/images/products/05.png"
                                                alt="product img"
                                            />
                                        </div>
                                        <div className="flex-grow-1">
                                            <div className="progress-wrapper">
                                                <p className="my-2">
                                                    iPhone 11 - A24512{" "}
                                                    <span className="float-end">
                                                        (4,216 Orders){" "}
                                                        <span className="ms-3 fw-bold">
                                                            42%
                                                        </span>
                                                    </span>
                                                </p>
                                                <div
                                                    className="progress"
                                                    style={{
                                                        height: "4px",
                                                    }}
                                                >
                                                    <div
                                                        className="progress-bar bg-primary"
                                                        role="progressbar"
                                                        style={{
                                                            width: "42%",
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <hr />
                                    <div className="d-flex align-items-start gap-3">
                                        <div className="product-box border">
                                            <img
                                                src="assets/images/products/07.png"
                                                alt="product img"
                                            />
                                        </div>
                                        <div className="flex-grow-1">
                                            <div className="progress-wrapper">
                                                <p className="my-2">
                                                    iPhone 11 - A24512{" "}
                                                    <span className="float-end">
                                                        (4,216 Orders){" "}
                                                        <span className="ms-3 fw-bold">
                                                            42%
                                                        </span>
                                                    </span>
                                                </p>
                                                <div
                                                    className="progress"
                                                    style={{
                                                        height: "4px",
                                                    }}
                                                >
                                                    <div
                                                        className="progress-bar bg-primary"
                                                        role="progressbar"
                                                        style={{
                                                            width: "42%",
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <hr />
                                    <div className="d-flex align-items-start gap-3">
                                        <div className="product-box border">
                                            <img
                                                src="assets/images/products/09.png"
                                                alt="product img"
                                            />
                                        </div>
                                        <div className="flex-grow-1">
                                            <div className="progress-wrapper">
                                                <p className="my-2">
                                                    iPhone 11 - A24512{" "}
                                                    <span className="float-end">
                                                        (4,216 Orders){" "}
                                                        <span className="ms-3 fw-bold">
                                                            42%
                                                        </span>
                                                    </span>
                                                </p>
                                                <div
                                                    className="progress"
                                                    style={{
                                                        height: "4px",
                                                    }}
                                                >
                                                    <div
                                                        className="progress-bar bg-primary"
                                                        role="progressbar"
                                                        style={{
                                                            width: "42%",
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <hr />
                                    <div className="d-flex align-items-start gap-3">
                                        <div className="product-box border">
                                            <img
                                                src="assets/images/products/02.png"
                                                alt="product img"
                                            />
                                        </div>
                                        <div className="flex-grow-1">
                                            <div className="progress-wrapper">
                                                <p className="my-2">
                                                    iPhone 11 - A24512{" "}
                                                    <span className="float-end">
                                                        (4,216 Orders){" "}
                                                        <span className="ms-3 fw-bold">
                                                            42%
                                                        </span>
                                                    </span>
                                                </p>
                                                <div
                                                    className="progress"
                                                    style={{
                                                        height: "4px",
                                                    }}
                                                >
                                                    <div
                                                        className="progress-bar bg-primary"
                                                        role="progressbar"
                                                        style={{
                                                            width: "42%",
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <hr />
                                    <div className="d-flex align-items-start gap-3">
                                        <div className="product-box border">
                                            <img
                                                src="assets/images/products/04.png"
                                                alt="product img"
                                            />
                                        </div>
                                        <div className="flex-grow-1">
                                            <div className="progress-wrapper">
                                                <p className="my-2">
                                                    iPhone 11 - A24512{" "}
                                                    <span className="float-end">
                                                        (4,216 Orders){" "}
                                                        <span className="ms-3 fw-bold">
                                                            42%
                                                        </span>
                                                    </span>
                                                </p>
                                                <div
                                                    className="progress"
                                                    style={{
                                                        height: "4px",
                                                    }}
                                                >
                                                    <div
                                                        className="progress-bar bg-primary"
                                                        role="progressbar"
                                                        style={{
                                                            width: "42%",
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/*end row*/}
                <div className="row row-cols-1 row-cols-lg-3">
                    <div className="col">
                        <div className="card rounded-4">
                            <div className="card-body">
                                <div className="d-flex align-items-center justify-content-between mb-3">
                                    <div className>
                                        <h4 className="mb-0">24.5K</h4>
                                        <p className="mb-0">
                                            Facebook Followers
                                        </p>
                                    </div>
                                    <div className="fs-2 text-facebook">
                                        <i className="bi bi-facebook" />
                                    </div>
                                </div>
                                <div id="chart7" />
                            </div>
                        </div>
                    </div>
                    <div className="col">
                        <div className="card rounded-4">
                            <div className="card-body">
                                <div className="d-flex align-items-center justify-content-between mb-3">
                                    <div className>
                                        <h4 className="mb-0">37.8K</h4>
                                        <p className="mb-0">
                                            Twitter Followers
                                        </p>
                                    </div>
                                    <div className="fs-2 text-twitter">
                                        <i className="bi bi-twitter" />
                                    </div>
                                </div>
                                <div id="chart8" />
                            </div>
                        </div>
                    </div>
                    <div className="col">
                        <div className="card rounded-4">
                            <div className="card-body">
                                <div className="d-flex align-items-center justify-content-between mb-3">
                                    <div className>
                                        <h4 className="mb-0">56.9K</h4>
                                        <p className="mb-0">
                                            Youtube Subscribers
                                        </p>
                                    </div>
                                    <div className="fs-2 text-youtube">
                                        <i className="bi bi-youtube" />
                                    </div>
                                </div>
                                <div id="chart9" />
                            </div>
                        </div>
                    </div>
                </div>
                {/*end row*/}
             
                {/*end row*/}

                {/*end page main*/}
                {/*start overlay*/}
                <div className="overlay nav-toggle-icon" />
                {/*end overlay*/}
                {/*Start Back To Top Button*/}
                <a href="javaScript:;" className="back-to-top">
                    <i className="bx bxs-up-arrow-alt" />
                </a>
            </div>
        </>
    );
}

Index.layout = (page) => <Admin children={page} />;
export default Index;
