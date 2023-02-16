import { defineConfig } from "vite";
import laravel from "laravel-vite-plugin";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugins: [
        laravel({
            input: "resources/js/app.jsx",
            ssr: "resources/js/ssr.jsx",
            refresh: true,
        }),
        react(),
    ],

    resolve: {
        alias: {
            "@": "/resources/js",
        },
    },
    build: {
        chunkSizeWarningLimit: 1600,
    },
    ssr: {
        noExternal: [
            "react-lazy-load-image-component",
            "lodash",
            "react-dropzone",
            "react-apexcharts",
        ],
    },
});
