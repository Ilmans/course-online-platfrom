import React, { useState } from "react";

function Tabs({ children, activeTab = 0, responsive, mid = false }) {
    const [activeTabId, setActiveTabId] = useState(activeTab);

    const handleTabClick = (event) => {
        setActiveTabId(event.target.id);
    };

    return (
        <>
            <div
                className={`${
                    responsive ? responsive : "col-lg-10 offset-lg-1"
                } `}
            >
                <div className="advance-tab-button">
                    <ul
                        className="nav nav-tabs tab-button-style-2"
                        id="myTab-4"
                        role="tablist"
                    >
                        {children.map((child, index) => (
                            <li
                                key={index}
                                onClick={child.props.onClick}
                                className="nav-item "
                                role="presentation"
                            >
                                <a
                                    className={`tab-button ${
                                        activeTabId == child.props.id
                                            ? "active"
                                            : ""
                                    }`}
                                    id={index}
                                    data-bs-toggle="tab"
                                    href={`#${child.props.id}`}
                                    role="tab"
                                    aria-controls="home-4"
                                    aria-selected="true"
                                    onClick={handleTabClick}
                                >
                                    <div className="title">
                                        {child.props.title}
                                    </div>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <div className="col-lg-12 ">
                <div
                    className={`tab-content ${
                        mid ? "advance-tab-content-style-2" : ""
                    } `}
                >
                    {children.map((child, index) => (
                        <div
                            key={index}
                            className={`tab-pane fade ${
                                activeTabId == child.props.id
                                    ? "show active"
                                    : ""
                            }`}
                            id={child.props.id}
                            role="tabpanel"
                            aria-labelledby="home-tab-4"
                        >
                            <div className="content">
                                {child.props.children}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}

function Tab({ children, title, id, onClick }) {
    return <>{children}</>;
}

Tabs.Tab = Tab;
export default Tabs;
