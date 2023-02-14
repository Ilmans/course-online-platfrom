import { router } from "@inertiajs/react";
import React from "react";
import { __ } from "../../../Libs/Lang";

function Trx({ feeCheckout }) {
    const [fee, setFee] = React.useState(feeCheckout);
    return (
        <div className="mt-4 row">
            <h5>Pajak Transaksi</h5>
            <div className="mt-4">
                {/* input group with button */}
                <div className="input-group mb-3">
                    <input
                        type="text"
                        onChange={(e) => setFee(e.target.value)}
                        className="form-control"
                        value={fee}
                        placeholder="Pajak transaksi"
                        aria-label="Recipient's username"
                        aria-describedby="button-addon2"
                    />
                    <button
                        onClick={() => {
                            router.put(
                                route("admin.settings.fee"),
                                {
                                    fee_checkout: fee,
                                },
                                {
                                    preserveState: true,
                                    preserveScroll: true,
                                }
                            );
                        }}
                        className="btn btn-dark"
                        type="button"
                        id="button-addon2"
                    >
                        {__("Perbarui")}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Trx;
