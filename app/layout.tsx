import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Reviora - Digital Study Observatory",
  description:
    "Explore the universe of knowledge. A futuristic study planner and reviewer organizer for students.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="flex h-full min-h-screen bg-background text-foreground">
        {/* Animated starfield background */}
        <div className="starfield" aria-hidden="true" />

        <Sidebar />
        <div className="relative z-10 flex flex-1 flex-col overflow-hidden">
          <Header />
          <main className="flex-1 overflow-y-auto p-4 pt-16 md:p-6 md:pt-6 lg:p-8 lg:pt-8">
            {children}
          </main>
          <footer className="relative border-t border-card-border px-6 py-3 text-center text-xs text-muted">
            Reviora &copy; {new Date().getFullYear()} - Explore the Universe of Knowledge
          </footer>
        </div>
      </body>
    </html>
  );
}
