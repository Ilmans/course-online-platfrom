import React from "react";
import { __ } from "../../Libs/Lang";

function InputWithLabel({ label, value, col, type, name, errors, ...props }) {
    return (
        <div className={`col-${col}`}>
            <label className="form-label">{__(label)}</label>
            <input
                {...props}
                type={type}
                name={name}
                className={`form-control ${errors[name] ? "is-invalid" : ""}`}
                value={value}
            />
            <div className="invalid-feedback">
                {errors[name] ? errors[name] : ""}
            </div>
        </div>
    );
}

export default InputWithLabel;
