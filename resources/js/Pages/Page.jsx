import React from "react";
import HeadSeo from "../Components/HeadSeo";
import App from "../Layouts/App";
function Page({ page }) {
    return (
        <>
            <HeadSeo title={page.title} />
            <div className="rbt-overlay-page-wrapper">
                <div className="breadcrumb-image-container breadcrumb-style-max-width">
                    <div className="breadcrumb-image-wrapper">
                        <img
                            src="assets/images/bg/bg-image-10.jpg"
                            alt="Education Images"
                        />
                    </div>
                    <div className="breadcrumb-content-top text-center">
                        <h1 className="title">{page.title}</h1>
                        <p className="mb--20">{page.subtitle}</p>
                        <ul className="page-list">
                            <li className="rbt-breadcrumb-item">
                                <a href="index.html">Home</a>
                            </li>
                            <li>
                                <div className="icon-right">
                                    <i className="feather-chevron-right" />
                                </div>
                            </li>
                            <li className="rbt-breadcrumb-item active">
                                {page.title}
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="rbt-putchase-guide-area breadcrumb-style-max-width rbt-section-gapBottom">
                    <div className="rbt-article-content-wrapper">
                        <div className="post-thumbnail mb--30 position-relative wp-block-image alignwide">
                            {page.thumbnail && (
                                <img
                                    className="w-100"
                                    src={page.thumbnail}
                                    alt="Blog Images"
                                />
                            )}
                        </div>
                        <div className="content">
                            <div
                                dangerouslySetInnerHTML={{
                                    __html: page.details,
                                }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

Page.layout = (pagee) => <App children={pagee} />;
export default Page;
