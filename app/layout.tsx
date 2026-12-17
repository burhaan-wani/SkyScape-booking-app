import type { Metadata } from "next";
import { Geist, Geist_Mono, Nunito } from "next/font/google";
import "./globals.css";
import Header from "@/components/navbar/Header";
import ToastProvider from "@/components/providers/ToastProvider";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});
const nunito = Nunito({
    variable: "--font-nunito",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "SkyScape",
    description:
        "Your one stop solution for finding your dream place, rooms and what not.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            className={`${geistSans.variable} ${geistMono.variable} ${nunito.variable} h-full antialiased`}
        >
            <body className="min-h-full flex flex-col">
                <Header />
                <ToastProvider>{children}</ToastProvider>
            </body>
        </html>
    );
}
