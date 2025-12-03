import React from "react";
import "./globals.css";

export const metadata = {
    title: "OAuth App | CS391 Jude Hosmer", 
    description: "CS391 OAuth Assignment made by Jude Hosmer",
};

function Header() {
    return (
        <header className="px-8 py-4 border-b font-semibold text-gray-800">
            CS391 OAuth | Jude Hosmer
        </header>
    );
}

export default function RootLayout({children,}: 
    {
    children: React.ReactNode;
}) {
    return (<html lang="en">
        <body className="min-h-screen bg-white text-gray-900">
        <Header/>
        {children}
        </body>
        </html>);
}
