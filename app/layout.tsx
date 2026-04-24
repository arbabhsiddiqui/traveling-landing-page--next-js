import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
    title: "TravelVista | Premium Travel Experiences",
    description: "Travel agency landing page with curated packages, exclusive deals, testimonials, and contact support.",
    metadataBase: new URL("https://travelvista.example"),
    openGraph: {
        title: "TravelVista | Premium Travel Experiences",
        description: "Book unforgettable travel packages with affordable pricing, custom itineraries, and full support.",
        type: "website",
    },
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en" className="scroll-smooth">
            <body className={`${inter.variable} font-sans bg-slate-50 text-slate-900`}>{children}</body>
        </html>
    );
}
