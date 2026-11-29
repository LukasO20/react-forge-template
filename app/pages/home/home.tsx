export const HomePage = () => {
    return (
        <main className="page-shell">
            <section className="welcome-card" aria-labelledby="welcome-title">
                <p className="eyebrow">React Forge Template</p>
                <h1 id="welcome-title">Your project is ready to go!</h1>
                <p className="welcome-copy">
                    Vite runs the application and TanStack Router manages the
                    routes based on the files in <code>app/routes</code>.
                </p>
            </section>
        </main>
    );
};
