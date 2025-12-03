export default function HomePage() {
    return (
        <main className="px-8 py-6 space-y-4">
            <h1 className="text-3xl font-semibold">CS391 OAuth Assignment</h1>
            <h2 className="text-2xl font-semibold">Sign in using GitHub</h2>
            <a
                href="/api/oauth/github"
                className="inline-block rounded border border-black px-4 py-2 text-sm font-medium text-black no-underline transition hover:bg-blue-400"
            >
                Sign in with GitHub
            </a>
        </main>
    );
}
