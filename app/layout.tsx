import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FocusForge - Study Planner & Reviewer Organizer",
  description:
    "Plan smarter. Study better. Track your progress. A lightweight study planner and reviewer organizer for students.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex h-full min-h-screen">
        <Sidebar />
        <div className="flex flex-1 flex-col overflow-hidden">
          <Header />
          <main className="flex-1 overflow-y-auto p-4 pt-16 md:p-6 md:pt-6 lg:p-8 lg:pt-8">
            {children}
          </main>
          <footer className="border-t border-card-border px-6 py-3 text-center text-xs text-muted">
            FocusForge &copy; {new Date().getFullYear()} - Built for students, by students.
          </footer>
        </div>
      </body>
    </html>
  );
}
