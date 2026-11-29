import { createRoute } from "@tanstack/react-router";
import { Route as rootRoute } from "./__root";
import { HomePage } from "~/pages/home";

const homeRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    component: HomePage,
});

export const routeTree = rootRoute.addChildren([homeRoute]);
