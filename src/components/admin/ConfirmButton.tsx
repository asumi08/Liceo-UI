"use client";

import { useState } from "react";

interface ConfirmButtonProps {
  label: string;
  confirmLabel?: string;
  onConfirm: () => void | Promise<void>;
  disabled?: boolean;
  variant?: "danger" | "neutral";
}

export default function ConfirmButton({
  label,
  confirmLabel = "Confirm",
  onConfirm,
  disabled,
  variant = "danger",
}: ConfirmButtonProps) {
  const [armed, setArmed] = useState(false);
  const [busy, setBusy] = useState(false);

  const base =
    variant === "danger"
      ? "text-crimson-400 hover:bg-crimson-600/15"
      : "text-bone-100/60 hover:bg-bone-100/5 hover:text-bone-100";

  const handleClick = async () => {
    if (!armed) {
      setArmed(true);
      return;
    }
    setBusy(true);
    try {
      await onConfirm();
      setArmed(false);
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      type="button"
      disabled={disabled || busy}
      onClick={handleClick}
      onBlur={() => setArmed(false)}
      className={`rounded-lg px-2.5 py-1 text-xs font-bold uppercase tracking-[0.12em] transition-colors disabled:opacity-40 ${base}`}
    >
      {armed ? confirmLabel : label}
    </button>
  );
}
