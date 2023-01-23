import React, { useState } from "react";

function Tabs({ children, activeTab = 0 }) {
    const [activeTabId, setActiveTabId] = useState(activeTab);

    const handleTabClick = (event) => {
        setActiveTabId(event.target.id);
    };

    return (
        <>
            <div class="col-lg-10 offset-lg-1">
                <div class="advance-tab-button">
                    <ul
                        class="nav nav-tabs tab-button-style-2"
                        id="myTab-4"
                        role="tablist"
                    >
                        {children.map((child, index) => (
                            <li class="nav-item " role="presentation">
                                <a
                                    class={`tab-button ${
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
            <div class="col-lg-10 offset-lg-1">
                <div class="tab-content advance-tab-content-style-2">
                    {children.map((child, index) => (
                        <div
                            class={`tab-pane fade ${
                                activeTabId == child.props.id
                                    ? "show active"
                                    : ""
                            }`}
                            id={child.props.id}
                            role="tabpanel"
                            aria-labelledby="home-tab-4"
                        >
                            <div class="content">{child.props.children}</div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}

function Tab({ children, title, id }) {
    return <>{children}</>;
}

Tabs.Tab = Tab;
export default Tabs;
