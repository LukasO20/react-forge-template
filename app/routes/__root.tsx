import { createRootRoute, HeadContent, Outlet } from "@tanstack/react-router";

export const Route = createRootRoute({
    head: () => ({
        meta: [
            { charSet: "utf-8" },
            {
                name: "viewport",
                content: "width=device-width, initial-scale=1",
            },
            { title: "React Forge Template" },
        ],
    }),
    component: RootLayout,
});

function RootLayout() {
    return (
        <>
            <HeadContent />
            <Outlet />
        </>
    );
}
