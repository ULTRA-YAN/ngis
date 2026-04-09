"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CreditCard } from "lucide-react";

export default function BillingPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Billing</h1>

      <Card>
        <CardHeader>
          <CardTitle>Subscription</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <CreditCard className="mb-4 h-10 w-10 text-[var(--muted-foreground)]" />
            <p className="text-sm text-[var(--muted)]">
              You are on the Free plan. Upgrade to unlock all templates, brand kit, and email tracking.
            </p>
            <Button className="mt-4">Upgrade to Pro</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
