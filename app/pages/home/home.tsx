import Logo from "../../../public/logo.svg";

export const HomePage = () => {
    return (
        <main className="page-shell">
            <section
                className="welcome-card w-full max-w-3xl"
                aria-labelledby="welcome-title"
            >
                <p className="flex items-center gap-2 eyebrow">
                    <img src={Logo} alt="Logo" className="logo" />
                    React Forge Template
                </p>
                <h1 id="welcome-title">Your project is ready to go!</h1>
                <p className="welcome-copy">
                    Start building your application with React, TypeScript,
                    Vite, and TanStack Router. The project conventions and
                    examples help you keep new features consistent.
                </p>

                <section className="help-section" aria-labelledby="help-title">
                    <h2 id="help-title">Need a hand getting started?</h2>
                    <p>Ask your coding assistant to help with tasks like:</p>
                    <ul className="prompt-list">
                        <li>
                            “Set up this project for my application named Acme.”
                        </li>
                        <li>
                            “Create a page that follows the project
                            conventions.”
                        </li>
                        <li>
                            “Explain how routes are organized in this project.”
                        </li>
                    </ul>
                </section>

                <section className="help-section" aria-labelledby="tools-title">
                    <h2 id="tools-title">Some useful tools for your IDE</h2>
                    <ul
                        className="tool-chip-list"
                        aria-label="Recommended IDE tools"
                    >
                        <li>Prettier</li>
                        <li>ESLint</li>
                        <li>Material Icon Theme</li>
                        <li>Tailwind CSS Intellisense</li>
                    </ul>
                </section>
            </section>
        </main>
    );
};
