import { Head, router, useForm, usePage } from "@inertiajs/react";
import React, { useEffect } from "react";
import { toast } from "react-toastify";
import App from "../../../Layouts/App";
import { __ } from "../../../Libs/Lang";
import Toaster from "../../../Components/Libs/Toaster";
import axios from "axios";
function Checkout({ course, summary, snapToken, orderId }) {
    const { user, config } = usePage().props;
    const [processing, setProcessing] = React.useState(false);

    const { data, setData, post } = useForm({
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email,
        payment_method: summary.is_free ? "manual" : "automatic",
        course_id: course.id,
        order_reference: orderId,
        status: null,
        price: summary.totalPrice,
        payment_details: null,
    });

    useEffect(() => {
        if (data.status !== null) {
            post(route("course.do_payment"));
        }
    }, [data.status]);

    const onChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value });
    };

    const doPayment = () => {
        if (!data.first_name || !data.last_name) {
            toast.error("Mohon isi data yang diperlukan");
            return;
        }
        setProcessing(true);
        if (data.payment_method === "automatic") {
            midtrans();
        } else {
            setData({ ...data, status: "pending" });
        }
    };

    const midtrans = () => {
        router.reload({
            only: ["snapToken"],
            replace: true,
            onSuccess: function ({ props }) {
                if (props.snapToken == null || props.snapToken == "") {
                    toast.error(
                        "Terjadi kesalahan,silahkan pilih metode pembayaran lainnya"
                    );
                    setProcessing(false);

                    return;
                } else {
                    snapMidtrans(props.snapToken);
                }
            },
        });
    };

    const snapMidtrans = (snaptoken) => {
        snap.pay(snaptoken, {
            onSuccess: function (result) {
                setData({
                    ...data,
                    payment_details: result,
                    status: "success",
                });
                setProcessing(false);
            },
            onPending: function (result) {
                setData({
                    ...data,
                    payment_details: result,
                    status: "pending",
                });
                setProcessing(false);
            },
            onClose: () => {
                setProcessing(false);
                window.location.reload();
            },

            onError: function (result) {
                setProcessing(false);
                toast.error(
                    "Terjadi kesalahan,silahkan pilih metode pembayaran lainnya"
                );
            },
        });
    };

    return (
        <>
            <Toaster />
            <Head>
                <title>{__("Checkout")}</title>
                <script
                    src="https://app.sandbox.midtrans.com/snap/snap.js"
                    data-client-key={config.midtrans_client_key}
                ></script>
            </Head>
            <div className="checkout_area bg-color-white rbt-section-gap">
                <div className="container">
                    <div className="row g-5 checkout-form">
                        <div className="col-lg-7">
                            <div className="checkout-content-wrapper">
                                {/* Billing Address */}
                                <div id="billing-form">
                                    <h4 className="checkout-title">
                                        {__("Informasi Penagihan")}
                                    </h4>
                                    <div className="row">
                                        <div className="col-md-6 col-12 mb--20">
                                            <label>{__("Nama Depan")}</label>
                                            <input
                                                onChange={onChange}
                                                name="first_name"
                                                value={data.first_name}
                                                type="text"
                                                placeholder="First Name"
                                            />
                                        </div>
                                        <div className="col-md-6 col-12 mb--20">
                                            <label>{__("Nama Belakang")}</label>
                                            <input
                                                onChange={onChange}
                                                name="last_name"
                                                value={data.last_name}
                                                type="text"
                                                placeholder="Last Name"
                                            />
                                        </div>
                                        <div className="col-md-12 col-12 mb--20">
                                            <label>{__("Alamat Email")}</label>
                                            <input
                                                name="email"
                                                value={user.email}
                                                type="email"
                                                placeholder="Email Address"
                                                readOnly
                                            />
                                        </div>
                                    </div>
                                </div>
                                {/* Shipping Address */}
                                <div className="col-12 mb--60">
                                    <h4 className="checkout-title">
                                        {__("Tipe Pembayaran")}
                                    </h4>
                                    <div className="checkout-payment-method">
                                        <div className="single-method">
                                            <input
                                                type="radio"
                                                id="automatic"
                                                checked={
                                                    data.payment_method ===
                                                    "automatic"
                                                }
                                                onChange={(e) => {
                                                    if (summary.is_free) {
                                                        toast.error(
                                                            "Tidak bisa menggunakan metode pembayaran otomatis untuk kursus gratis"
                                                        );
                                                    } else {
                                                        setData({
                                                            ...data,
                                                            payment_method:
                                                                "automatic",
                                                        });
                                                    }
                                                }}
                                                name="payment-method"
                                                defaultValue="check"
                                            />
                                            <label htmlFor="automatic">
                                                Otomatis
                                            </label>
                                        </div>
                                        <div className="single-method">
                                            <input
                                                checked={
                                                    data.payment_method ===
                                                    "manual"
                                                }
                                                onChange={(e) => {
                                                    setData({
                                                        ...data,
                                                        payment_method:
                                                            "manual",
                                                    });
                                                }}
                                                type="radio"
                                                id="manual"
                                                name="payment-method"
                                                defaultValue="bank"
                                            />
                                            <label htmlFor="manual">
                                                Manual
                                            </label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-5">
                            <div className="row pl--50 pl_md--0 pl_sm--0">
                                {/* Cart Total */}
                                <div className="col-12 mb--60">
                                    <div className="checkout-cart-total">
                                        <ul>
                                            <li>
                                                {course.name}{" "}
                                                <span>
                                                    Rp{" "}
                                                    {summary.price.toLocaleString()}
                                                </span>
                                            </li>
                                        </ul>
                                        <p>
                                            Sub Total{" "}
                                            <span>
                                                Rp{" "}
                                                {summary.price.toLocaleString()}
                                            </span>
                                        </p>
                                        <p>
                                            {__("Diskon")}{" "}
                                            <span>
                                                {summary.discountPrice.toLocaleString()}{" "}
                                                ({summary.discountPercentage} %)
                                            </span>
                                        </p>
                                        <p>
                                            {__("Pajak")}{" "}
                                            <span>
                                                {summary.fee.toLocaleString()}
                                            </span>
                                        </p>
                                        <h4 className="mt--30">
                                            {__("Jumlah Total")}{" "}
                                            <span>
                                                Rp{" "}
                                                {summary.totalPrice.toLocaleString()}
                                            </span>
                                        </h4>
                                    </div>
                                </div>
                                {/* Payment Method */}
                                <div className="plceholder-button mt--50">
                                    <button
                                        disabled={processing}
                                        onClick={doPayment}
                                        className="rbt-btn btn-gradient hover-icon-reverse"
                                    >
                                        <span className="icon-reverse-wrapper">
                                            <span className="btn-text">
                                                {processing ? (
                                                    <i className="fa fa-spinner fa-spin" />
                                                ) : (
                                                    <>
                                                        {summary.is_free ? (
                                                            <>
                                                                {__(
                                                                    "Daftar Gratis"
                                                                )}
                                                            </>
                                                        ) : (
                                                            <>
                                                                {__(
                                                                    "Lanjutkan Pembayaran"
                                                                )}
                                                            </>
                                                        )}
                                                    </>
                                                )}
                                            </span>
                                            <span className="btn-icon">
                                                <i className="feather-arrow-right" />
                                            </span>
                                            <span className="btn-icon">
                                                <i className="feather-arrow-right" />
                                            </span>
                                        </span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

Checkout.layout = (page) => <App children={page} />;
export default Checkout;
