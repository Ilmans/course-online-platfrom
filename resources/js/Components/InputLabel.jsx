import React from "react";
import { __ } from "../Libs/Lang";

function InputLabel({ label, type = "text", name, value, id, ...props }) {
    return (
        <div className="rbt-form-group">
            <label htmlFor={id}>{__(label)}</label>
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
