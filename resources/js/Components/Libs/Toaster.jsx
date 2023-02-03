import React, { useEffect } from "react";
import "react-toastify/dist/ReactToastify.css";
import { toast, ToastContainer } from "react-toastify";
import { usePage } from "@inertiajs/react";
import { __ } from "../../Libs/Lang";
function Toaster({
    positon = "bottom-right",
    autoClose = 3000,
    hideProgressBar = false,
    newestOnTop = false,
    draggable = true,
    pauseOnHover = true,
}) {
    const { flash } = usePage().props;
    useEffect(() => {
        console.log(flash);
        if (flash != null) {
          
            let type = flash.type == "danger" ? "error" : flash.type;
            toast[type](flash.message);
        }
    }, [flash]);
    return (
        <>
            <ToastContainer
                position={positon}
                autoClose={autoClose}
                hideProgressBar={hideProgressBar}
                newestOnTop={newestOnTop}
                draggable={draggable}
                pauseOnHover={pauseOnHover}
            />
        </>
    );
}
export default Toaster;
