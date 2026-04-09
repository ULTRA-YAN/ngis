"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Pen, LayoutDashboard, Palette, Settings, BarChart3 } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
  { label: "Brand Kit", href: "/brand-kit", icon: Palette },
  { label: "Settings", href: "/settings", icon: Settings },
];

export default function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-56 flex-col border-r border-[var(--sidebar-border)] bg-[var(--sidebar)]">
      <div className="flex h-14 items-center gap-2 border-b border-[var(--sidebar-border)] px-4">
        <Pen className="h-5 w-5 text-[var(--accent)]" />
        <span className="text-lg font-bold tracking-tight">SigCraft</span>
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                isActive
                  ? "bg-[var(--accent)]/10 text-[var(--accent)] font-medium"
                  : "text-[var(--muted)] hover:bg-[var(--card)] hover:text-[var(--foreground)]"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center justify-end border-t border-[var(--sidebar-border)] p-3">
        <ThemeToggle />
      </div>
    </aside>
  );
}
