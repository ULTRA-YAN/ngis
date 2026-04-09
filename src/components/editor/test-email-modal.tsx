"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { Mail, Check, AlertCircle } from "lucide-react";

interface TestEmailModalProps {
  open: boolean;
  onClose: () => void;
  signatureHtml: string;
  defaultEmail?: string;
}

type Status = "idle" | "sending" | "success" | "error";

export default function TestEmailModal({
  open,
  onClose,
  signatureHtml,
  defaultEmail = "",
}: TestEmailModalProps) {
  const [email, setEmail] = useState(defaultEmail);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [remaining, setRemaining] = useState<number | null>(null);

  const handleSend = async () => {
    if (!email) return;
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/signatures/test-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ recipientEmail: email, signatureHtml }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Failed to send");
        return;
      }

      setStatus("success");
      if (data.remaining !== undefined) setRemaining(data.remaining);
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  };

  const handleClose = () => {
    setStatus("idle");
    setErrorMsg("");
    onClose();
  };

  return (
    <Modal open={open} onClose={handleClose} title="Send test email">
      {status === "success" ? (
        <div className="text-center py-4">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--success)]/10">
            <Check className="h-6 w-6 text-[var(--success)]" />
          </div>
          <h4 className="font-semibold mb-1">Check your inbox!</h4>
          <p className="text-sm text-[var(--muted)]">
            Test email sent to <strong>{email}</strong>
          </p>
          {remaining !== null && (
            <p className="text-xs text-[var(--muted)] mt-2">
              {remaining} test emails remaining this hour
            </p>
          )}
          <Button variant="outline" onClick={handleClose} className="mt-4">
            Close
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-start gap-3 rounded-lg bg-[var(--accent)]/5 p-3">
            <Mail className="h-5 w-5 text-[var(--accent)] mt-0.5 shrink-0" />
            <p className="text-sm text-[var(--muted)]">
              We&apos;ll send a sample email with your signature attached so you can see exactly how it looks in your inbox.
            </p>
          </div>

          <Input
            label="Recipient email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            error={errorMsg || undefined}
          />

          <div className="rounded-lg border border-[var(--card-border)] px-3 py-2">
            <p className="text-xs text-[var(--muted)]">
              <strong>Subject:</strong> Test: Your SigCraft Email Signature
            </p>
          </div>

          {status === "error" && errorMsg && (
            <div className="flex items-center gap-2 text-sm text-[var(--destructive)]">
              <AlertCircle className="h-4 w-4" />
              {errorMsg}
            </div>
          )}

          <Button
            onClick={handleSend}
            disabled={!email || status === "sending"}
            className="w-full"
          >
            {status === "sending" ? (
              <><LoadingSpinner className="h-4 w-4" /> Sending...</>
            ) : (
              <><Mail className="h-4 w-4" /> Send test email</>
            )}
          </Button>
        </div>
      )}
    </Modal>
  );
}
