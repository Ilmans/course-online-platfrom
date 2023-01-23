import { usePage } from "@inertiajs/react";
import React, { useState } from "react";
import { Alert, Button } from "react-bootstrap";
function AlertBootstrap({
    variant,
    isShow = false,
    dismissable = true,
    children,
}) {
    const [show, setShow] = useState(isShow);

    return (
        <>
            <Alert
                show={show}
                variant="danger"
                dismissible={dismissable}
                onClose={() => setShow(!show)}
            >
                {children}
            </Alert>
        </>
    );
}

export default AlertBootstrap;
