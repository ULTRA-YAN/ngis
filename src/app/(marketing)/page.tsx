"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Pen, Zap, Shield, Palette, ArrowRight, Check, Copy, Sparkles } from "lucide-react";
import { generateClassic } from "@/components/editor/html-templates";
import { DEFAULT_SIGNATURE_COLORS } from "@/types/signature";
import { copyToClipboard, cn } from "@/lib/utils";

export default function HomePage() {
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [email, setEmail] = useState("");
  const [copied, setCopied] = useState(false);

  const previewHtml = useMemo(() => {
    return generateClassic(
      {
        fullName: name || "Jane Smith",
        jobTitle: title || "Photographer",
        company: "",
        phone: "",
        email: email || "jane@example.com",
        website: "",
        instagram: "",
        facebook: "",
        linkedin: "",
        photoUrl: "",
        logoUrl: "",
      },
      DEFAULT_SIGNATURE_COLORS
    );
  }, [name, title, email]);

  const handleCopy = async () => {
    const ok = await copyToClipboard(previewHtml);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="space-y-16">
      {/* Hero */}
      <section className="pt-16 pb-4">
        <div className="mx-auto max-w-4xl text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/20 bg-[var(--accent)]/5 px-4 py-1.5 text-sm text-[var(--accent)] font-medium">
            <Sparkles className="h-4 w-4" />
            Free forever for individuals
          </div>

          <h1 className="text-5xl font-bold tracking-tight sm:text-7xl leading-[1.1]">
            Email signatures
            <br />
            <span className="bg-gradient-to-r from-[var(--accent)] to-[#8b5cf6] bg-clip-text text-transparent">
              that impress
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-lg text-[var(--muted)] leading-relaxed">
            Create a stunning, professional email signature in under 2 minutes.
            No design skills needed. Works in Gmail, Outlook, Apple Mail, and every email client.
          </p>

          <div className="flex items-center justify-center gap-4 pt-2">
            <Link href="/sign-up">
              <Button size="lg" className="text-base px-8 py-3 h-auto">
                Build your signature
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Demo */}
      <section className="-mt-8">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] shadow-xl shadow-black/5 overflow-hidden">
            {/* Window chrome */}
            <div className="flex items-center gap-2 border-b border-[var(--card-border)] px-4 py-3 bg-[var(--background)]">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-[#ff5f56]" />
                <div className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
                <div className="h-3 w-3 rounded-full bg-[#27ca3f]" />
              </div>
              <span className="ml-2 text-xs text-[var(--muted)]">sigcraft.com/editor</span>
            </div>

            <div className="grid md:grid-cols-2 divide-x divide-[var(--card-border)]">
              {/* Left: Quick form */}
              <div className="p-6 space-y-4">
                <p className="text-sm font-semibold text-[var(--muted)] uppercase tracking-wide">
                  Try it — type your info
                </p>
                <Input
                  label="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Smith"
                />
                <Input
                  label="Your title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Photographer"
                />
                <Input
                  label="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@example.com"
                />
                <div className="pt-2 flex gap-2">
                  <Button onClick={handleCopy} variant="outline" size="sm">
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? "Copied!" : "Copy HTML"}
                  </Button>
                  <Link href="/editor/new">
                    <Button size="sm">
                      Customize fully
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Right: Live preview */}
              <div className="p-6 bg-white">
                <p className="text-xs font-medium text-[#999] mb-3">LIVE PREVIEW</p>
                <div dangerouslySetInnerHTML={{ __html: previewHtml }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">Everything you need</h2>
          <p className="mt-2 text-[var(--muted)]">Professional signatures, zero complexity</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Pen,
              title: "Beautiful templates",
              desc: "20+ professionally designed templates for every industry and style",
            },
            {
              icon: Zap,
              title: "Works everywhere",
              desc: "Table-based HTML that renders perfectly in Gmail, Outlook, Apple Mail & more",
            },
            {
              icon: Shield,
              title: "Email tracking",
              desc: "Know when your emails are opened and which links get clicked",
            },
            {
              icon: Palette,
              title: "Brand Kit",
              desc: "Save your colors, fonts, logo for consistent signatures across your team",
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="group rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-6 transition-all hover:border-[var(--accent)]/30 hover:shadow-lg hover:shadow-[var(--accent)]/5"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-white transition-colors">
                <feature.icon className="h-5 w-5" />
              </div>
              <h3 className="mb-1.5 font-semibold">{feature.title}</h3>
              <p className="text-sm text-[var(--muted)] leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Social proof / CTA */}
      <section className="text-center pb-4">
        <div className="mx-auto max-w-2xl rounded-2xl border border-[var(--accent)]/20 bg-gradient-to-br from-[var(--accent)]/5 to-transparent p-12">
          <h2 className="text-3xl font-bold mb-3">Ready to level up your emails?</h2>
          <p className="text-[var(--muted)] mb-6">
            Join thousands of professionals who make great first impressions with every email.
          </p>
          <Link href="/sign-up">
            <Button size="lg" className="text-base px-8 py-3 h-auto">
              Get started free
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
