"use client";

import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from "react";

const fieldClass =
  "w-full rounded-xl border border-bone-100/10 bg-ink-950 px-3 py-2.5 text-sm text-bone-100 outline-none transition-colors placeholder:text-bone-100/25 focus:border-gold-500/60";

interface FormFieldProps {
  label: string;
  error?: string;
  children: ReactNode;
}

export function FormField({ label, error, children }: FormFieldProps) {
  return (
    <label className="block space-y-1.5">
      <span className="text-xs font-bold uppercase tracking-[0.16em] text-bone-100/55">
        {label}
      </span>
      {children}
      {error ? (
        <span className="block text-xs text-crimson-400" role="alert">
          {error}
        </span>
      ) : null}
    </label>
  );
}

export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`${fieldClass} ${props.className ?? ""}`} />;
}

export function TextArea(
  props: InputHTMLAttributes<HTMLTextAreaElement> & { rows?: number },
) {
  const { rows = 3, ...rest } = props;
  return (
    <textarea
      {...rest}
      rows={rows}
      className={`${fieldClass} resize-y ${props.className ?? ""}`}
    />
  );
}

export function SelectInput(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={`${fieldClass} ${props.className ?? ""}`} />;
}

export function CheckboxInput(
  props: InputHTMLAttributes<HTMLInputElement> & { label: string },
) {
  const { label, ...rest } = props;
  return (
    <label className="flex items-center gap-2 text-sm text-bone-100/80">
      <input
        type="checkbox"
        {...rest}
        className="h-4 w-4 rounded border-bone-100/20 bg-ink-950 text-crimson-600"
      />
      {label}
    </label>
  );
}

export const inputClass = fieldClass;
