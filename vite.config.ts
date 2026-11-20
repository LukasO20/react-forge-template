import { tanstackRouter } from "@tanstack/router-plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
    plugins: [
        tanstackRouter({
            target: "react",
            routesDirectory: "./app/routes",
            generatedRouteTree: "./app/routeTree.gen.ts",
            autoCodeSplitting: true,
            quoteStyle: "double",
            semicolons: true,
        }),
        react(),
        tailwindcss(),
    ],
    resolve: {
        tsconfigPaths: true,
    },
});
