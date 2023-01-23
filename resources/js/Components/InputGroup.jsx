import React, { useState } from "react";

function InputGroup({
    label,
    name,
    type = "text",
    value,
    required = true,
    ...props
}) {
    const [isFocused, setIsFocused] = useState(false);
    return (
        <>
            <div className={`form-group ${isFocused ? "focused" : ""}`}>
                <input
                    {...props}
                    name={name}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => {
                        value ? setIsFocused(true) : setIsFocused(false);
                    }}
                    value={value}
                    type={type}
                />
                <label>
                    {label} {required ? "*" : ""}
                </label>
                <span
                    className={`focus-border ${
                        props.isInvalid ? "invalid" : ""
                    }`}
                />
               <span className="invalid-message">{props.invalidMessage}</span>
            </div>
        </>
    );
}

export default InputGroup;
