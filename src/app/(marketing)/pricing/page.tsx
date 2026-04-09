import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for getting started",
    features: [
      "1 signature",
      "5 templates",
      "Basic social icons",
      "Copy HTML to clipboard",
      "Installation guides",
    ],
    cta: "Get started",
    href: "/sign-up",
    variant: "outline" as const,
    badge: null,
  },
  {
    name: "Pro",
    price: "$6",
    period: "/month (billed annually)",
    description: "For professionals who mean business",
    features: [
      "Unlimited signatures",
      "All 20+ templates",
      "Brand Kit (colors, fonts, logo)",
      "Remove watermark",
      "Email open tracking",
      "Click tracking on links",
      "Scheduling link integration",
      "Priority support",
    ],
    cta: "Start Pro trial",
    href: "/sign-up",
    variant: "primary" as const,
    badge: "Most popular",
  },
  {
    name: "Teams",
    price: "$3",
    period: "/user/month (min 3 users)",
    description: "Centralized brand management",
    features: [
      "Everything in Pro",
      "Centralized signature management",
      "Department-based templates",
      "Banner campaigns (rotating CTAs)",
      "Brand enforcement",
      "Team analytics dashboard",
      "200 tracked emails/day per user",
    ],
    cta: "Start Teams trial",
    href: "/sign-up",
    variant: "outline" as const,
    badge: null,
  },
];

export default function PricingPage() {
  return (
    <div className="space-y-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold">Simple, transparent pricing</h1>
        <p className="mt-3 text-lg text-[var(--muted)]">
          Free for individuals. Affordable for teams. No surprises.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative rounded-xl border p-6 ${
              plan.badge
                ? "border-[var(--accent)] shadow-lg shadow-[var(--accent)]/10"
                : "border-[var(--card-border)]"
            } bg-[var(--card)]`}
          >
            {plan.badge && (
              <Badge variant="pro" className="absolute -top-2.5 left-6">
                {plan.badge}
              </Badge>
            )}
            <h3 className="text-xl font-bold">{plan.name}</h3>
            <p className="mt-1 text-sm text-[var(--muted)]">{plan.description}</p>
            <div className="mt-4">
              <span className="text-4xl font-bold">{plan.price}</span>
              <span className="text-sm text-[var(--muted)]">{plan.period}</span>
            </div>
            <ul className="mt-6 space-y-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]" />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link href={plan.href} className="block">
                <Button variant={plan.variant} className="w-full">
                  {plan.cta}
                </Button>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Nonprofit & Student */}
      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-8 text-center">
        <h2 className="text-xl font-bold">Nonprofits & Students</h2>
        <p className="mt-2 text-[var(--muted)]">
          Free Teams tier for verified nonprofits (up to 15 users). Free Pro for enrolled students.
        </p>
      </div>
    </div>
  );
}
