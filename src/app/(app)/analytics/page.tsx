"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart3, Eye, MousePointerClick, Globe, TrendingUp } from "lucide-react";

// Demo data — will be replaced with real Supabase queries when auth is wired up
const DEMO_STATS = {
  totalOpens: 247,
  totalClicks: 43,
  openRate: 68,
  clickRate: 17,
  topLinks: [
    { url: "smithphotography.com", clicks: 18 },
    { url: "instagram.com/janesmithphoto", clicks: 14 },
    { url: "linkedin.com/in/janesmith", clicks: 11 },
  ],
  recentActivity: [
    { type: "open" as const, time: "2 minutes ago", country: "US" },
    { type: "click" as const, time: "15 minutes ago", country: "CA", link: "smithphotography.com" },
    { type: "open" as const, time: "1 hour ago", country: "GB" },
    { type: "open" as const, time: "2 hours ago", country: "US" },
    { type: "click" as const, time: "3 hours ago", country: "FR", link: "instagram.com/janesmithphoto" },
    { type: "open" as const, time: "5 hours ago", country: "DE" },
  ],
};

export default function AnalyticsPage() {
  const stats = DEMO_STATS;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Email Analytics</h1>
        <p className="text-sm text-[var(--muted)]">
          Track opens and clicks on your email signatures
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent)]/10">
              <Eye className="h-5 w-5 text-[var(--accent)]" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.totalOpens}</p>
              <p className="text-xs text-[var(--muted)]">Total opens</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/10">
              <MousePointerClick className="h-5 w-5 text-purple-500" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.totalClicks}</p>
              <p className="text-xs text-[var(--muted)]">Total clicks</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--success)]/10">
              <TrendingUp className="h-5 w-5 text-[var(--success)]" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.openRate}%</p>
              <p className="text-xs text-[var(--muted)]">Open rate</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/10">
              <BarChart3 className="h-5 w-5 text-orange-500" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.clickRate}%</p>
              <p className="text-xs text-[var(--muted)]">Click rate</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Top clicked links */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Top Clicked Links</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {stats.topLinks.map((link, i) => (
                <div key={link.url} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent)]/10 text-xs font-bold text-[var(--accent)]">
                    {i + 1}
                  </span>
                  <span className="flex-1 text-sm truncate">{link.url}</span>
                  <Badge variant="default">{link.clicks} clicks</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent activity */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {stats.recentActivity.map((event, i) => (
                <div key={i} className="flex items-center gap-3 text-sm">
                  {event.type === "open" ? (
                    <Eye className="h-4 w-4 text-[var(--accent)] shrink-0" />
                  ) : (
                    <MousePointerClick className="h-4 w-4 text-purple-500 shrink-0" />
                  )}
                  <span className="flex-1">
                    {event.type === "open" ? "Email opened" : `Clicked ${event.link}`}
                  </span>
                  <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
                    <Globe className="h-3 w-3" />
                    {event.country}
                  </div>
                  <span className="text-xs text-[var(--muted)] whitespace-nowrap">
                    {event.time}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pro upsell */}
      <Card>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold">Showing demo data</p>
              <p className="text-sm text-[var(--muted)]">
                Connect your Supabase account to see real tracking analytics.
              </p>
            </div>
            <Badge variant="pro">Pro feature</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
