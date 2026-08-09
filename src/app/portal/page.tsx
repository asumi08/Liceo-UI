"use client";

import { motion } from "framer-motion";
import { Trophy, Lock, CalendarCheck2, CalendarX2, Clock3 } from "lucide-react";
import RequirePermission from "@/components/auth/RequirePermission";
import { achievements, attendance, events } from "@/lib/data";
import { useMemberStore } from "@/lib/store";
import type { Achievement } from "@/lib/types";

const rarityStyles: Record<Achievement["rarity"], string> = {
  common: "border-bone-100/15 text-bone-100/70",
  rare: "border-gold-500/40 text-gold-400",
  epic: "border-crimson-500/50 text-crimson-400",
  legendary: "border-champagne-400/60 text-champagne-400",
};

const statusIcon = {
  present: <CalendarCheck2 size={16} className="text-gold-400" />,
  late: <Clock3 size={16} className="text-champagne-400" />,
  absent: <CalendarX2 size={16} className="text-crimson-400" />,
};

export default function DashboardPage() {
  const member = useMemberStore((s) => s.member);
  const unlocked = achievements.filter((a) => a.unlockedAt).length;
  const nextEvent = events.find((e) => e.status === "upcoming");

  return (
    <RequirePermission permission="portal:dashboard:view">
      <div className="space-y-10">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold-500">
            {member.registrationId}
          </p>
          <h1 className="mt-1 font-display text-5xl tracking-wide text-bone-100">
            WELCOME BACK,{" "}
            <span className="text-gold-500">
              {member.displayName.split(" ")[0].toUpperCase()}
            </span>
          </h1>
          {nextEvent && (
            <p className="mt-3 text-sm text-bone-100/55">
              Next up:{" "}
              <span className="font-semibold text-bone-100">{nextEvent.title}</span>{" "}
              ({nextEvent.date} at {nextEvent.venue})
            </p>
          )}
        </motion.header>

        <section>
          <div className="mb-5 flex items-end justify-between">
            <h2 className="font-display text-3xl tracking-wider text-bone-100">
              ACHIEVEMENTS
            </h2>
            <p className="text-sm text-bone-100/50">
              {unlocked} / {achievements.length} unlocked
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {achievements.map((ach, i) => {
              const isUnlocked = Boolean(ach.unlockedAt);
              return (
                <motion.article
                  key={ach.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * i, duration: 0.5 }}
                  className={`rounded-2xl border bg-ink-800 p-5 ${
                    isUnlocked
                      ? rarityStyles[ach.rarity]
                      : "border-bone-100/8 opacity-45"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    {isUnlocked ? (
                      <Trophy size={20} />
                    ) : (
                      <Lock size={18} className="text-bone-100/40" />
                    )}
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
                      {ach.rarity}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl tracking-wider text-bone-100">
                    {ach.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-bone-100/55">
                    {ach.description}
                  </p>
                  {ach.unlockedAt && (
                    <p className="mt-3 text-xs text-bone-100/40">
                      Unlocked {ach.unlockedAt}
                    </p>
                  )}
                </motion.article>
              );
            })}
          </div>
        </section>

        <section>
          <h2 className="mb-5 font-display text-3xl tracking-wider text-bone-100">
            ATTENDANCE TIMELINE
          </h2>

          <ol className="relative space-y-6 border-l border-gold-500/20 pl-6">
            {attendance.map((record, i) => (
              <motion.li
                key={record.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * i, duration: 0.5 }}
                className="relative"
              >
                <span className="absolute -left-[31px] flex h-5 w-5 items-center justify-center rounded-full border border-gold-500/40 bg-ink-900">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
                </span>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-2xl border border-bone-100/8 bg-ink-800 px-5 py-4">
                  <div className="flex items-center gap-2">
                    {statusIcon[record.status]}
                    <span className="font-semibold text-bone-100">
                      {record.eventTitle}
                    </span>
                  </div>
                  <span className="text-xs uppercase tracking-[0.18em] text-bone-100/40">
                    {record.date}
                  </span>
                  <span className="ml-auto rounded-full bg-bone-100/5 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-bone-100/50">
                    via {record.method}
                  </span>
                </div>
              </motion.li>
            ))}
          </ol>
        </section>
      </div>
    </RequirePermission>
  );
}
