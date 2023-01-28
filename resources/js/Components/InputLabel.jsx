import React from "react";
import { __ } from "../Libs/Lang";

function InputLabel({
    icon = false,
    label,
    type = "text",
    name,
    value,
    id,
    ...props
}) {
    return (
        <div className="rbt-form-group">
            <label htmlFor={id}>
                {icon && <i className={icon} />}
                {__(label)}
            </label>
            <input
                {...props}
                name={name}
                id={id}
                className={` ${props.errors ? "invalid" : ""}`}
                type={type}
                value={value || ""}
            />
        </div>
    );
}

export default InputLabel;
