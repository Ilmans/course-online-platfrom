import React from "react";
import Instructor from "../../Layouts/Instructor";
import { __ } from "../../Libs/Lang";
import RatingStar from "../../Components/RatingStar";
import GrafikDashboard from "./GrafikDashboard";
function Dashboard({ summary,grafik }) {
    return (
        <>
            <div className="row row-cols-1 row-cols-lg-4">
                <div className="col">
                    <div className="card rounded-4 overflow-hidden">
                        <div className="card-body">
                            <div className="d-flex align-items-center justify-content-between mb-3">
                                <div className>
                                    <h5 className="mb-0">
                                        {summary.total_income}
                                    </h5>
                                    <p className="mb-0">
                                        Dari {summary.total_orders} Transaksi
                                    </p>
                                </div>
                                <div className="fs-4">
                                    <i className="bi bi-cup-hot" />
                                </div>
                            </div>
                            <div id="chart5" />
                        </div>
                    </div>
                </div>
                <div className="col">
                    <div className="card rounded-4 overflow-hidden">
                        <div className="card-body">
                            <div className="d-flex align-items-center justify-content-between mb-3">
                                <div className>
                                    <h5 className="mb-0">
                                        {summary.total_students}
                                    </h5>
                                    <p className="mb-0">
                                        {__("Peserta Kursus Anda")}
                                    </p>
                                </div>
                                <div className="fs-4">
                                    <i className="bi bi-people" />
                                </div>
                            </div>
                            <div id="chart2" />
                        </div>
                    </div>
                </div>
                <div className="col">
                    <div className="card rounded-4 overflow-hidden">
                        <div className="card-body">
                            <div className="d-flex align-items-center justify-content-between mb-3">
                                <div className>
                                    <h5 className="mb-0">
                                        {summary.course_reviews} ({" "}
                                        {summary.course_avg_rating})
                                    </h5>
                                    <p className="mb-0">
                                        {__("Review Kursus")}
                                    </p>
                                </div>
                                <div className="fs-4">
                                    {/* related icon with course review */}
                                    <i className="bi bi-star" />
                                </div>
                            </div>
                            <div id="chart3" />
                        </div>
                    </div>
                </div>
                <div className="col">
                    <div className="card rounded-4 overflow-hidden">
                        <div className="card-body">
                            <div className="d-flex align-items-center justify-content-between mb-3">
                                <div className>
                                    <h5 className="mb-0">
                                        {summary.instructor_reviews} ({" "}
                                        {summary.instructor_avg_rating})
                                    </h5>
                                    <p className="mb-0">
                                        {" "}
                                        {__("Review Instruktur")}
                                    </p>
                                </div>
                                <div className="fs-4">
                                    <i className="bi bi-star" />
                                </div>
                            </div>
                            <div id="chart4" />
                        </div>
                    </div>
                </div>
            </div>
            <div>
                <div className="card rounded-4">
                    <div className="card-body">
                        <div className="d-flex align-items-center mb-3">
                            <h6 className="mb-0">Grafik</h6>
                            <div className="fs-5 ms-auto dropdown">
                                <div
                                    className="dropdown-toggle dropdown-toggle-nocaret cursor-pointer"
                                    data-bs-toggle="dropdown"
                                >
                                    <i className="bi bi-three-dots" />
                                </div>
                             
                            </div>
                        </div>
                      <GrafikDashboard grafik={grafik}/>
                    </div>
                </div>

                {/*end row*/}
            </div>
        </>
    );
}

Dashboard.layout = (page) => <Instructor children={page} />;
export default Dashboard;
