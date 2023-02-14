import "./bootstrap";
// import "../css/app.css";
// import "../scss/style.scss";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import "react-loading-skeleton/dist/skeleton.css";

import React from "react";
import { render } from "react-dom";
import { createInertiaApp, router } from "@inertiajs/react";

import { resolvePageComponent } from "laravel-vite-plugin/inertia-helpers";
 


createInertiaApp({
    progress: false,
    title: (title) => `${title}`,
    resolve: (name) =>
        resolvePageComponent(
            `./Pages/${name}.jsx`,
            import.meta.glob("./Pages/**/*.jsx")
        ),
    setup({ el, App, props }) {
        return render(<App {...props} />, el);
    },
});
