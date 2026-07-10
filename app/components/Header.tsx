"use client";

import { usePathname } from "next/navigation";

const pageNames: Record<string, string> = {
  "/": "Dashboard",
  "/reviewers": "Reviewers",
  "/tasks": "Missions",
  "/timer": "Focus Timer",
  "/notes": "Notes",
};

export default function Header() {
  const pathname = usePathname();
  const currentPage = pageNames[pathname] || "Dashboard";

  return (
    <header className="relative hidden border-b border-card-border bg-background-secondary/50 backdrop-blur-sm px-6 py-4 md:block md:px-8">
      {/* Gradient glow line at bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
        aria-hidden="true"
      />
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-lg font-semibold text-foreground">
          {currentPage}
        </h2>
        <p className="text-xs text-muted">
          Digital Study Observatory
        </p>
      </div>
    </header>
  );
}
