"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { ApiError } from "@/lib/api/client";
import { loginSchema, type LoginInput } from "@/lib/schemas";
import { useMemberStore } from "@/lib/store";
import { siteConfig } from "@/lib/config";

const MAX_ATTEMPTS = 5;
const LOCKOUT_MS = 30_000;

function currentTimeMs() {
  return Date.now();
}

export default function LoginForm() {
  const loginWithCredentials = useMemberStore((s) => s.loginWithCredentials);
  const [attempts, setAttempts] = useState(0);
  const [lockedUntil, setLockedUntil] = useState(0);
  const [now, setNow] = useState(currentTimeMs);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
    mode: "onBlur",
  });

  useEffect(() => {
    if (lockedUntil <= currentTimeMs()) return;
    timer.current = setInterval(() => setNow(currentTimeMs()), 250);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [lockedUntil]);

  const lockedMs = Math.max(0, lockedUntil - now);
  const isLocked = lockedMs > 0;

  const onSubmit = async (values: LoginInput) => {
    if (isLocked) {
      setError("root", {
        message: `Too many attempts. Try again in ${Math.ceil(lockedMs / 1000)}s.`,
      });
      return;
    }

    try {
      await loginWithCredentials(values.email, values.password);
      setAttempts(0);
    } catch (error) {
      const next = attempts + 1;
      setAttempts(next);
      if (next >= MAX_ATTEMPTS) {
        setLockedUntil(currentTimeMs() + LOCKOUT_MS);
        setAttempts(0);
      }
      const message =
        error instanceof ApiError
          ? error.detail
          : "Unable to sign in. Check your credentials and try again.";
      setError("root", { message });
    }
  };

  return (
    <div className="relative flex min-h-svh items-center justify-center overflow-hidden bg-ink-950 px-5">
      <div className="absolute inset-0 bg-stripes-gold opacity-30" />
      <div className="absolute inset-0 bg-grain" />

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-md rounded-3xl border border-gold-500/15 bg-ink-800/90 p-8 backdrop-blur"
      >
        <div className="mb-8 flex flex-col items-center text-center">
          <Image
            src="/Main Logo Colored.png"
            alt="Liceo Esports Cavite crest"
            width={88}
            height={70}
            className="h-16 w-auto"
            priority
          />
          <h1 className="mt-4 font-display text-3xl tracking-[0.12em] text-bone-100">
            MEMBER <span className="text-gold-500">PORTAL</span>
          </h1>
          <p className="mt-2 text-sm text-bone-100/50">
            Sign in with your institutional account.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          autoComplete="on"
          className="space-y-5"
        >
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-xs font-bold uppercase tracking-[0.18em] text-bone-100/60"
            >
              LPU Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="username"
              inputMode="email"
              spellCheck={false}
              maxLength={254}
              placeholder={`you@${siteConfig.emailDomain}`}
              {...register("email")}
              className="w-full rounded-xl border border-bone-100/10 bg-ink-950 px-4 py-3 text-sm text-bone-100 outline-none transition-colors placeholder:text-bone-100/25 focus:border-gold-500/60"
            />
            {errors.email && (
              <p className="mt-1.5 text-xs text-crimson-400" role="alert">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-xs font-bold uppercase tracking-[0.18em] text-bone-100/60"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              maxLength={128}
              placeholder="••••••••"
              {...register("password")}
              className="w-full rounded-xl border border-bone-100/10 bg-ink-950 px-4 py-3 text-sm text-bone-100 outline-none transition-colors placeholder:text-bone-100/25 focus:border-gold-500/60"
            />
            {errors.password && (
              <p className="mt-1.5 text-xs text-crimson-400" role="alert">
                {errors.password.message}
              </p>
            )}
          </div>

          {errors.root && (
            <p className="text-xs text-crimson-400" role="alert">
              {errors.root.message}
            </p>
          )}

          {isLocked && (
            <p className="text-xs text-champagne-400" role="status">
              Login temporarily locked. Retry in {Math.ceil(lockedMs / 1000)}s.
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting || isLocked}
            className="w-full rounded-xl bg-crimson-600 py-3.5 text-sm font-bold uppercase tracking-[0.2em] text-bone-100 transition-colors hover:bg-crimson-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? "Signing in..." : "Enter the Portal"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-bone-100/35">
          Not a member yet? Message us on{" "}
          <a
            href={siteConfig.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold-400 underline underline-offset-2 transition-colors hover:text-champagne-400"
          >
            Facebook
          </a>{" "}
          to register.
        </p>
      </motion.div>
    </div>
  );
}
