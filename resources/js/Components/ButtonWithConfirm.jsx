import React from "react";
import Popup from "reactjs-popup";
import { __ } from "../Libs/Lang";

function ButtonWithConfirm({ title,
    
    children, text, onConfirm, disabled,textConfirm = "Konfirmasi" }) {
    return (
        <Popup
            trigger={
                <button className="btn btn-transparent" disabled={disabled}>
                    {children}
                </button>
            }
            modal
            position="top center"
            nested
        >
            {(close) => (
                <div className="popup-need-confirm">
                    <div className="popup-content">
                        <div className="header title">{title} </div>
                        <button className="close-btn" onClick={close}>
                            &times;
                        </button>
                        <div className="body">
                            <p>{text}</p>
                        </div>
                        <div className="footer">
                            <button
                                onClick={() => {
                                    close();
                                }}
                                className="btn btn-danger"
                            >
                                {__("Batal")}
                            </button>
                            <button
                                className="btn btn-secondary"
                                onClick={() => {
                                    onConfirm();
                                    close();
                                }}
                            >
                                {__(textConfirm)}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </Popup>
    );
}

export default ButtonWithConfirm;
