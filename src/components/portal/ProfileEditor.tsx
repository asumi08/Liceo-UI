"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { ImagePlus, RotateCcw, Save } from "lucide-react";
import RequirePermission from "@/components/auth/RequirePermission";
import { profileSchema, type ProfileInput } from "@/lib/schemas";
import { useHasPermission, useMemberStore } from "@/lib/store";
import { validateImageFile } from "@/lib/security/sanitize";

const bannerPresets = ["#ad0009", "#460000", "#190000", "#a97625", "#d99e32"];
const accentPresets = ["#d99e32", "#fedf90", "#e03340", "#fffdf8", "#a97625"];

const inputClass =
  "w-full rounded-xl border border-bone-100/10 bg-ink-950 px-4 py-3 text-sm text-bone-100 outline-none transition-colors placeholder:text-bone-100/25 focus:border-gold-500/60 disabled:cursor-not-allowed disabled:opacity-50";
const labelClass =
  "mb-1.5 block text-xs font-bold uppercase tracking-[0.18em] text-bone-100/60";

export default function ProfileEditor() {
  const { member, updateProfile } = useMemberStore();
  const canEdit = useHasPermission("portal:profile:edit");
  const fileInput = useRef<HTMLInputElement>(null);
  const [avatarError, setAvatarError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors, isDirty },
  } = useForm<ProfileInput>({
    resolver: zodResolver(profileSchema),
    mode: "onBlur",
    defaultValues: {
      displayName: member.displayName,
      username: member.username,
      email: member.email,
      course: member.course,
      yearLevel: member.yearLevel as ProfileInput["yearLevel"],
      bio: member.bio,
      bannerColor: member.bannerColor,
      accentColor: member.accentColor,
    },
  });

  const draft = watch();

  const onSubmit = (values: ProfileInput) => {
    if (!canEdit) return;
    updateProfile(values);
    reset(values);
  };

  const onAvatarPick = (file: File | undefined) => {
    if (!file || !canEdit) return;
    const issue = validateImageFile(file);
    if (issue) {
      setAvatarError(issue);
      return;
    }
    setAvatarError(null);
    const reader = new FileReader();
    reader.onload = () => updateProfile({ avatarUrl: String(reader.result) });
    reader.readAsDataURL(file);
  };

  return (
    <RequirePermission permission="portal:profile:view">
      <div className="pb-28">
        <header className="mb-8">
          <h1 className="font-display text-5xl tracking-wide text-bone-100">
            PROFILE <span className="text-gold-500">SETTINGS</span>
          </h1>
          <p className="mt-2 text-sm text-bone-100/50">
            How you appear across the org: rosters, leaderboards, and event
            check-ins.
          </p>
        </header>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="grid items-start gap-8 lg:grid-cols-[1.2fr_1fr]"
        >
          <fieldset
            disabled={!canEdit}
            className="min-w-0 space-y-6 border-0 p-0"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="displayName" className={labelClass}>
                  Display Name
                </label>
                <input
                  id="displayName"
                  maxLength={32}
                  autoComplete="nickname"
                  {...register("displayName")}
                  className={inputClass}
                />
                {errors.displayName && (
                  <p className="mt-1.5 text-xs text-crimson-400" role="alert">
                    {errors.displayName.message}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="username" className={labelClass}>
                  Username
                </label>
                <input
                  id="username"
                  maxLength={20}
                  autoComplete="username"
                  spellCheck={false}
                  {...register("username")}
                  className={inputClass}
                />
                {errors.username && (
                  <p className="mt-1.5 text-xs text-crimson-400" role="alert">
                    {errors.username.message}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="email" className={labelClass}>
                LPU Email
              </label>
              <input
                id="email"
                type="email"
                maxLength={254}
                autoComplete="email"
                {...register("email")}
                className={inputClass}
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-crimson-400" role="alert">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="course" className={labelClass}>
                  Course
                </label>
                <input
                  id="course"
                  maxLength={80}
                  {...register("course")}
                  className={inputClass}
                />
                {errors.course && (
                  <p className="mt-1.5 text-xs text-crimson-400" role="alert">
                    {errors.course.message}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="yearLevel" className={labelClass}>
                  Year Level
                </label>
                <select
                  id="yearLevel"
                  {...register("yearLevel")}
                  className={inputClass}
                >
                  {[
                    "1st Year",
                    "2nd Year",
                    "3rd Year",
                    "4th Year",
                    "Alumni",
                  ].map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
                {errors.yearLevel && (
                  <p className="mt-1.5 text-xs text-crimson-400" role="alert">
                    {errors.yearLevel.message}
                  </p>
                )}
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between">
                <label htmlFor="bio" className={labelClass}>
                  Bio
                </label>
                <span
                  className={`text-xs ${
                    (draft.bio?.length ?? 0) > 190
                      ? "text-crimson-400"
                      : "text-bone-100/35"
                  }`}
                >
                  {draft.bio?.length ?? 0}/190
                </span>
              </div>
              <textarea
                id="bio"
                rows={4}
                maxLength={190}
                {...register("bio")}
                className={`${inputClass} resize-none`}
                placeholder="Main role, roster, what you play…"
              />
              {errors.bio && (
                <p className="mt-1.5 text-xs text-crimson-400" role="alert">
                  {errors.bio.message}
                </p>
              )}
            </div>

            <div>
              <span className={labelClass}>Banner Color</span>
              <div className="flex flex-wrap items-center gap-3">
                {bannerPresets.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() =>
                      setValue("bannerColor", color, { shouldDirty: true })
                    }
                    aria-label={`Set banner color ${color}`}
                    className={`h-10 w-10 rounded-full border-2 transition-transform hover:scale-110 ${
                      draft.bannerColor === color
                        ? "border-gold-400"
                        : "border-transparent"
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
                <input
                  type="color"
                  aria-label="Custom banner color"
                  value={draft.bannerColor}
                  onChange={(e) =>
                    setValue("bannerColor", e.target.value, {
                      shouldDirty: true,
                    })
                  }
                  className="h-10 w-14 cursor-pointer rounded-lg border border-bone-100/15 bg-ink-950"
                />
              </div>
            </div>

            <div>
              <span className={labelClass}>Accent Color</span>
              <div className="flex flex-wrap items-center gap-3">
                {accentPresets.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() =>
                      setValue("accentColor", color, { shouldDirty: true })
                    }
                    aria-label={`Set accent color ${color}`}
                    className={`h-10 w-10 rounded-full border-2 transition-transform hover:scale-110 ${
                      draft.accentColor === color
                        ? "border-bone-100"
                        : "border-transparent"
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
                <input
                  type="color"
                  aria-label="Custom accent color"
                  value={draft.accentColor}
                  onChange={(e) =>
                    setValue("accentColor", e.target.value, {
                      shouldDirty: true,
                    })
                  }
                  className="h-10 w-14 cursor-pointer rounded-lg border border-bone-100/15 bg-ink-950"
                />
              </div>
            </div>
          </fieldset>

          <div className="lg:sticky lg:top-10">
            <p className={labelClass}>Preview</p>
            <div className="overflow-hidden rounded-3xl border border-bone-100/10 bg-ink-800">
              <div
                className="relative h-28 transition-colors duration-300"
                style={{ backgroundColor: draft.bannerColor }}
              >
                <div className="absolute inset-0 bg-grain" />
              </div>

              <div className="relative px-6">
                <button
                  type="button"
                  disabled={!canEdit}
                  onClick={() => fileInput.current?.click()}
                  className="group absolute -top-12 flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-4 border-ink-800 bg-ink-950 disabled:cursor-not-allowed"
                  aria-label="Upload avatar"
                >
                  {member.avatarUrl ? (
                    <Image
                      src={member.avatarUrl}
                      alt="Your avatar"
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  ) : (
                    <span
                      className="font-display text-4xl"
                      style={{ color: draft.accentColor }}
                    >
                      {draft.displayName?.slice(0, 1) || "?"}
                    </span>
                  )}
                  <span className="absolute inset-0 flex items-center justify-center bg-ink-950/70 opacity-0 transition-opacity group-hover:opacity-100">
                    <ImagePlus size={22} className="text-bone-100" />
                  </span>
                </button>
                <input
                  ref={fileInput}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  className="hidden"
                  onChange={(e) => {
                    onAvatarPick(e.target.files?.[0]);
                    e.target.value = "";
                  }}
                />
              </div>

              <div className="px-6 pb-6 pt-16">
                {avatarError && (
                  <p className="mb-3 text-xs text-crimson-400" role="alert">
                    {avatarError}
                  </p>
                )}
                <p className="font-display text-2xl tracking-wider text-bone-100">
                  {draft.displayName || "Your Name"}
                </p>
                <p className="text-sm" style={{ color: draft.accentColor }}>
                  @{draft.username || "username"}
                </p>

                <div className="mt-4 rounded-2xl bg-ink-950/70 p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-bone-100/40">
                    About Me
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-bone-100/75">
                    {draft.bio || "Tell the org who you are."}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between rounded-2xl border border-gold-500/15 bg-wine-900/40 px-4 py-3">
                  <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold-400">
                    Member ID
                  </span>
                  <span className="font-mono text-sm text-champagne-400">
                    {member.registrationId}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <AnimatePresence>
            {canEdit && isDirty && (
              <motion.div
                initial={{ opacity: 0, y: 48 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 48 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="fixed inset-x-4 bottom-5 z-50 mx-auto flex max-w-xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-gold-500/25 bg-ink-800/95 px-5 py-4 backdrop-blur md:left-64"
              >
                <p className="text-sm text-bone-100/75">
                  Careful: you have unsaved changes.
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => reset()}
                    className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-bone-100/60 transition-colors hover:text-bone-100"
                  >
                    <RotateCcw size={15} />
                    Reset
                  </button>
                  <button
                    type="submit"
                    className="flex items-center gap-2 rounded-xl bg-gold-500 px-5 py-2 text-sm font-bold text-ink-900 transition-colors hover:bg-champagne-400"
                  >
                    <Save size={15} />
                    Save Changes
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </div>
    </RequirePermission>
  );
}
