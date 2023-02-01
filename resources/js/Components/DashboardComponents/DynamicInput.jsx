import React, { useEffect, useState } from "react";

function DynamicInput({ col, max = 4, min = 3, name, value = [""] }) {
    
    const [values, setValues] = useState(value);

    useEffect(() => {
        if (values.length < min && value !== "") {
            setValues([...values, ""]);
        }
    }, [values]);

    const handleAddValue = () => {
        if (values.length < max) {
            setValues([...values, ""]);
        }
    };

    const handleRemoveValue = (index) => {
        const newValues = values.filter((value, i) => i !== index);
        setValues(newValues);
    };

    const handleValueChange = (index, value) => {
        const newValues = values.map((v, i) => (i === index ? value : v));
        setValues(newValues);
    };

    return (
        <>
            {values.map((value, index) => (
                <div className={`col-${col} dynamicinput`}>
                    <input
                        className="input-form"
                        placeholder={name + " " + (index + 1)}
                        type="text"
                        value={value}
                        onChange={(e) =>
                            handleValueChange(index, e.target.value)
                        }
                    />
                    {index > min - 1 && (
                        <button
                            className="btn-transparent btn-remove"
                            onClick={() => handleRemoveValue(index)}
                        >
                            <i className="fas fa-times"></i>
                        </button>
                    )}
                </div>
            ))}

            {values.length < max && (
                <button
                    className="btn btn-transparent "
                    onClick={handleAddValue}
                >
                    <i className="fas fa-plus"></i> {name}
                </button>
            )}
        </>
    );
}

export default DynamicInput;
