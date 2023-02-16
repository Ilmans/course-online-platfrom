import React from "react";
import App from "../Layouts/App";
import { __ } from "../Libs/Lang";
function Error({ status }) {
    return (
        <div>
            <div className="rbt-error-area rbt-section-gap">
                <div className="error-area">
                    <div className="container">
                        <div className="row justify-content-center text-center">
                            <div className="col-10">
                                <img
                                    width="200px"
                                    height="200px"
                                    src="https://s.udemycdn.com/error_page/error-desktop-2x-v1.jpg"
                                    alt=""
                                />
                                <h3 className="sub-title text-dark text-muted">
                                    {status}{" "}
                                </h3>
                                <p>
                                    {__(
                                        "Kami tidak dapat menemukan halaman yang Anda cari."
                                    )}
                                </p>
                                <a
                                    className="rbt-btn btn-gradient icon-hover"
                                    href={route("home")}
                                >
                                    <span className="btn-text">
                                        {__("Kembali ke Beranda")}
                                    </span>
                                    <span className="btn-icon">
                                        <i className="feather-arrow-right" />
                                    </span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

Error.layout = (page) => <App children={page} />;
export default Error;
