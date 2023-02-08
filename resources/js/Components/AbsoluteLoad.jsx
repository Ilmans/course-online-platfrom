import React from "react";

function AbsoluteLoad() {
    return (
        <div
            style={{
                position: "absolute",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",

                width: "100%",
                height: "100%",
                zIndex: "999",
                backgroundColor: "rgba(0,0,0,0.2)",
            }}
        >
            <i
                className="spinner-border"
                style={{
                    position: "absolute",
                    top: "20%",
                    left: "20%",
                    color: "#fff",
                    fontWeight: "50px",
                    width: "15rem",
                    height: "15rem",
                }}
            />
        </div>
    );
}

export default AbsoluteLoad;
