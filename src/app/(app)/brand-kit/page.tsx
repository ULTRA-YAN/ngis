"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Palette } from "lucide-react";

export default function BrandKitPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Brand Kit</h1>
      <Card>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Palette className="mb-4 h-12 w-12 text-[var(--muted-foreground)]" />
            <h3 className="text-lg font-semibold">Brand Kit</h3>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Save your brand colors, fonts, logo, and social links. Available on Pro and Teams plans.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
