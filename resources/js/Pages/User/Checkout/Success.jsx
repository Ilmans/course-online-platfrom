import React from "react";
import App from "../../../Layouts/App";
import ButtonWithConfirm from "../../../Components/ButtonWithConfirm";
import { router, usePage } from "@inertiajs/react";
import { __ } from "../../../Libs/Lang";
function Success({ order_history, bank_list }) {
    const {config} = usePage().props;
    return (
        <>
            <div className="rbt-breadcrumb-default ptb--100 ptb_md--50 ptb_sm--30 bg-gradient-1">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="breadcrumb-inner text-center">
                                <img
                                    src="https://buildwithangga.com/themes/front/images/ill_success_checkout.svg"
                                    alt=""
                                />
                                <div className="col-md-6 offset-md-3 text-center">
                                    <h4>
                                        {order_history.status == "success"
                                            ? __("Pembayaran Berhasil")
                                            : __("Pembayaran Pending")}
                                    </h4>
                                    {order_history.payment_details != null ? (
                                        <>
                                            <p>
                                                Pembayaran akan di konfirmasi
                                                otomatis jika sudah dilakukan,
                                                maximal waktu 10 menit. Jika
                                                pembayaran belum terkonfirmasi
                                                dalam 10 menit, silahkan hubungi
                                                admin untuk konfirmasi
                                                pembayaran.
                                            </p>
                                        </>
                                    ) : (
                                        <p>
                                            Untuk pembayaran manual silahkan
                                            transfer ke rekening berikut :{" "}
                                            <br />
                                            {bank_list.map((bank) => (
                                                <>
                                                    <b>{bank.bank_type}</b>
                                                    <br />
                                                    No Rekening :{" "}
                                                    {bank.bank_number}
                                                    <br />
                                                    Atas Nama : {bank.bank_name}
                                                    <br />
                                                </>
                                            ))}
                                            <br />
                                            <p>
                                                Seteleh melakukan
                                                pembayaran,silahkan hubungi
                                                admin untuk kofirmasi.
                                            </p>
                                        </p>
                                    )}
                                    {order_history.payment_details != null && (
                                        <>
                                            <button
                                                onClick={() => {
                                                    window.location.href =
                                                        JSON.parse(
                                                            order_history.payment_details
                                                        ).pdf_url;
                                                }}
                                                className="btn  btn-dark"
                                            >
                                                {__("Unduh")}
                                            </button>{" "}
                                            <br />
                                        </>
                                    )}
                                    <button onClick={() => {
                                        window.location.href = `https://api.whatsapp.com/send?phone=${config.site_name}&text=Halo%20Admin%20Saya%20ingin%20konfirmasi%20pembayaran%20dengan%20nomor%20transaksi%20${order_history.id}`
                                    }} className="btn  btn-primary">
                                        Hubungi Admin
                                    </button>{" "}
                                    <br />
                                    <ButtonWithConfirm
                                        title={
                                            "Anda yakin ingin membatalkan transaksi ini?"
                                        }
                                        text="Jangan lakukan ini jika anda sudah melakukan pembayaran. "
                                        onConfirm={() => {
                                            router.delete(
                                                route(
                                                    "course.cancel_payment",
                                                    order_history.id
                                                )
                                            );
                                        }}
                                    >
                                        <button className="btn  btn-danger">
                                            Batalkan Transaksi
                                        </button>
                                    </ButtonWithConfirm>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

Success.layout = (page) => <App children={page} />;
export default Success;
