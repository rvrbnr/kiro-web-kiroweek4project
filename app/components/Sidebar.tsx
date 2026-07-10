"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  CheckCircle,
  Clock,
  FileText,
  Telescope,
  Menu,
  X,
} from "lucide-react";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/reviewers", label: "Reviewers", icon: BookOpen },
  { href: "/tasks", label: "Missions", icon: CheckCircle },
  { href: "/timer", label: "Focus Timer", icon: Clock },
  { href: "/notes", label: "Notes", icon: FileText },
];

const pageNames: Record<string, string> = {
  "/": "Dashboard",
  "/reviewers": "Reviewers",
  "/tasks": "Missions",
  "/timer": "Focus Timer",
  "/notes": "Notes",
};

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const currentPage = pageNames[pathname] || "Dashboard";

  return (
    <>
      {/* Mobile top bar with hamburger and page title */}
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center gap-3 bg-background-secondary/95 backdrop-blur-md border-b border-card-border px-4 py-3 md:hidden">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-lg bg-background-secondary p-2 text-accent-cyan border border-card-border"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
        <span className="font-heading text-sm font-semibold text-foreground">
          {currentPage}
        </span>
      </div>

      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm md:hidden"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-40 flex h-full w-64 flex-col border-r border-card-border bg-background-secondary/95 backdrop-blur-md transition-transform duration-300 ease-in-out md:static md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Branding */}
        <div className="flex items-center gap-3 px-6 py-6">
          <Telescope className="h-7 w-7 text-accent-cyan animate-float" aria-hidden="true" />
          <h1 className="font-heading text-xl font-bold gradient-text">
            Reviora
          </h1>
        </div>

        {/* Navigation */}
        <nav aria-label="Main navigation" className="flex-1 px-3">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`group flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? "border-l-2 border-accent-cyan bg-primary/10 text-accent-cyan shadow-[inset_0_0_20px_rgba(0,212,255,0.05)]"
                        : "border-l-2 border-transparent text-muted hover:bg-primary/5 hover:text-foreground"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    <Icon
                      className={`h-5 w-5 transition-all duration-200 ${
                        isActive
                          ? "text-accent-cyan drop-shadow-[0_0_6px_rgba(0,212,255,0.6)]"
                          : "text-muted group-hover:text-primary"
                      }`}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer */}
        <div className="border-t border-card-border px-6 py-4">
          <p className="text-xs text-muted/70 italic">
            Explore the Universe of Knowledge
          </p>
        </div>
      </aside>
    </>
  );
}
