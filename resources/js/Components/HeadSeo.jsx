import { Head, usePage } from "@inertiajs/react";
import React from "react";
import { __ } from "../Libs/Lang";
function HeadSeo({ title, image = null }) {
    const { config } = usePage().props;

    return (
        <Head>
            <title>
                {title
                    ? `${__(title)} | ${config.site_name}`
                    : config.site_name}
            </title>
            <meta name="description" content={config.site_description} />
            <meta name="keywords" content={config.site_keywords} />
            <meta name="author" content={config.site_author} />
            {/* favicon */}
            <link rel="shortcut icon" href="../../public/favicon.ico" />
            <meta name="robots" content="index, follow" />
            <meta name="googlebot" content="index, follow" />
            <meta name="google" content="notranslate" />
            <meta name="google-site-verification" content="" />
            <meta name="msvalidate.01" content="" />
            <meta
                name="viewport"
                content="width=device-width, initial-scale=1"
            />

            {/* image when share url */}
            <meta
                property="og:image"
                content={image ? image : config.site_logo}
            />
        </Head>
    );
}

export default HeadSeo;
