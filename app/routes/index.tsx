import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
    component: HomePage,
});

function HomePage() {
    return (
        <main className="page-shell">
            <section className="welcome-card" aria-labelledby="welcome-title">
                <p className="eyebrow">React Forge Template</p>
                <h1 id="welcome-title">
                    Seu projeto está pronto para começar.
                </h1>
                <p className="welcome-copy">
                    O Vite executa a aplicação e o TanStack Router organiza as
                    rotas a partir dos arquivos em <code>app/routes</code>.
                </p>
            </section>
        </main>
    );
}
