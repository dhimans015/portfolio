"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, profile } from "../content";
import { Download, Menu, Moon, Sun } from "./icons";

const menuNav = [...nav, ["Writing", "/writing"] as const];

export function Header() {
  const path = usePathname();
  const isActive = (href: string) => path === href || path.startsWith(`${href}/`);
  const closeMenu = () => document.getElementById("menu")?.hidePopover();
  return (
    <header className="pointer-events-none sticky top-0 z-50 px-3 pt-3 print:hidden">
      <div className="glass pointer-events-auto mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 rounded-panel pr-2 pl-2.5">
        <Link href="/" className="group flex items-center gap-2.5">
          <span aria-hidden="true" className="flex size-9 items-center justify-center rounded-button bg-ink font-display text-sm font-semibold text-canvas transition-transform duration-300 group-hover:-rotate-6">
            {profile.initials}
          </span>
          <span className="text-[15px] font-semibold tracking-tight">{profile.name}</span>
        </Link>
        <nav className="flex items-center gap-1">
          {menuNav.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              className={`hidden h-9 items-center rounded-button px-3 text-sm transition-colors md:flex ${
                isActive(href) ? "bg-sunken text-ink" : "text-muted hover:bg-sunken/70 hover:text-ink"
              }`}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/resume"
            className="ml-1 hidden h-9 items-center gap-1.5 rounded-button bg-ink px-3.5 text-sm font-medium text-canvas transition-opacity hover:opacity-85 md:flex"
          >
            <Download className="size-3.5" />
            Resume
          </Link>
          <ThemeToggle />
          <button
            type="button"
            popoverTarget="menu"
            aria-label="Open menu"
            className="flex size-9 cursor-pointer items-center justify-center rounded-button text-muted transition-colors hover:bg-sunken hover:text-ink md:hidden"
          >
            <Menu />
          </button>
        </nav>
      </div>
      <div
        id="menu"
        popover="auto"
        className="glass pointer-events-auto inset-x-3 top-[76px] bottom-auto m-0 h-auto w-auto rounded-panel p-2 text-ink md:hidden"
      >
        <nav className="flex flex-col">
          {[...menuNav, ["Resume", "/resume"] as const].map(([label, href]) => (
            <Link
              key={href}
              href={href}
              onClick={closeMenu}
              className={`rounded-button px-3 py-3 transition-colors ${isActive(href) ? "bg-sunken text-ink" : "text-muted hover:bg-sunken"}`}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light and dark theme"
      className="flex size-9 cursor-pointer items-center justify-center rounded-button text-muted transition-colors hover:bg-sunken hover:text-ink"
    >
      <span className="dark:hidden">
        <Sun />
      </span>
      <span className="hidden dark:block">
        <Moon />
      </span>
    </button>
  );
}

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-button bg-ink px-5 text-sm font-medium text-canvas shadow-soft transition duration-200 hover:-translate-y-px hover:opacity-90"
    >
      <Download />
      Download PDF
    </button>
  );
}
