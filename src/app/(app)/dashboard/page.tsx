"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, FileSignature, BarChart3 } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Your Signatures</h1>
          <p className="text-sm text-[var(--muted)]">Create and manage your email signatures</p>
        </div>
        <Link href="/editor/new">
          <Button>
            <Plus className="h-4 w-4" />
            New Signature
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent)]/10">
              <FileSignature className="h-5 w-5 text-[var(--accent)]" />
            </div>
            <div>
              <p className="text-2xl font-bold">0</p>
              <p className="text-xs text-[var(--muted)]">Signatures</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--success)]/10">
              <BarChart3 className="h-5 w-5 text-[var(--success)]" />
            </div>
            <div>
              <p className="text-2xl font-bold">0</p>
              <p className="text-xs text-[var(--muted)]">Emails tracked</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4">
            <Badge variant="free">Free plan</Badge>
            <Link href="/settings/billing" className="text-sm text-[var(--accent)] hover:underline">
              Upgrade
            </Link>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <FileSignature className="mb-4 h-12 w-12 text-[var(--muted-foreground)]" />
            <h3 className="text-lg font-semibold">No signatures yet</h3>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Create your first professional email signature in under 2 minutes.
            </p>
            <Link href="/editor/new" className="mt-4">
              <Button>
                <Plus className="h-4 w-4" />
                Create signature
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
