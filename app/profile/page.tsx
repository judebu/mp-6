type ProfilePageProps = {
    searchParams: Promise<{
        login?: string;
        name?: string;
        primary_email?: string;
        avatar_url?: string;
    }>;
};

export default async function ProfilePage({ searchParams }: ProfilePageProps) {
    const sp = await searchParams;

    const login = sp?.login ?? "";
    const name = sp?.name ?? "";
    const email = sp?.primary_email ?? "";

    return (
        <main className="px-8 py-6 space-y-4">
            <h1 className="text-3xl font-semibold">User Profile</h1>

            <p className="text-gray-800">
                <strong>Name:</strong> {name}
            </p>
            <p className="text-gray-800">
                <strong>Login:</strong> {login}
            </p>
            <p className="text-gray-800">
                <strong>Email:</strong> {email}
            </p>
        </main>
    );
}
