"use client";

import Link from "next/link";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { UserPlus } from "lucide-react";

interface AuthPromptModalProps {
  open: boolean;
  onClose: () => void;
}

export default function AuthPromptModal({ open, onClose }: AuthPromptModalProps) {
  return (
    <Modal open={open} onClose={onClose}>
      <div className="text-center py-2">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent)]/10">
          <UserPlus className="h-6 w-6 text-[var(--accent)]" />
        </div>
        <h3 className="text-lg font-bold mb-2">Save your work</h3>
        <p className="text-sm text-[var(--muted)] mb-6">
          Create a free account to save your signature and unlock more templates.
        </p>
        <div className="flex flex-col gap-2">
          <Link href="/sign-up">
            <Button className="w-full">Sign up free</Button>
          </Link>
          <button
            onClick={onClose}
            className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            Continue without saving
          </button>
        </div>
      </div>
    </Modal>
  );
}
