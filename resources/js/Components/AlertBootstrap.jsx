import { usePage } from "@inertiajs/react";
import React, { useState } from "react";
import { Alert, Button } from "react-bootstrap";
function AlertBootstrap({
    variant = "danger",
    isShow = false,
    dismissable = true,
    children,
    ...props
}) {
    const [show, setShow] = useState(isShow);

    return (
        <>
            <Alert
            {...props}
                show={show}
                variant= {variant}
                dismissible={dismissable}
                onClose={() => setShow(!show)}
            >
                {children}
            </Alert>
        </>
    );
}

export default AlertBootstrap;
