import Link from "next/link";
import { Pen } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--card-border)] bg-[var(--card)]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2 text-sm text-[var(--muted)]">
            <Pen className="h-4 w-4" />
            <span>SigCraft</span>
          </div>
          <div className="flex gap-6 text-sm text-[var(--muted)]">
            <Link href="/pricing" className="hover:text-[var(--foreground)] transition-colors">
              Pricing
            </Link>
            <Link href="/sign-in" className="hover:text-[var(--foreground)] transition-colors">
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
