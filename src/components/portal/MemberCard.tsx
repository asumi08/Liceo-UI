"use client";

import Image from "next/image";
import { QRCodeSVG } from "qrcode.react";
import { motion } from "framer-motion";
import { RefreshCcw } from "lucide-react";
import { useState } from "react";
import RequirePermission from "@/components/auth/RequirePermission";
import { useMemberStore } from "@/lib/store";

export default function MemberCard() {
  const member = useMemberStore((s) => s.member);
  const [session, setSession] = useState(() => Date.now());

  const payload = JSON.stringify({
    org: "LICEO-ESPORTS-CAVITE",
    reg: member.registrationId,
    usr: member.username,
    ts: session,
  });

  return (
    <RequirePermission permission="portal:card:view">
      <div className="mx-auto max-w-lg">
        <header className="mb-8 text-center">
          <h1 className="font-display text-5xl tracking-wide text-bone-100">
            MEMBER <span className="text-gold-500">CARD</span>
          </h1>
          <p className="mt-2 text-sm text-bone-100/50">
            Present this at the RFID/QR scanner when you walk into any org
            event.
          </p>
        </header>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2rem] border border-bone-100/10 bg-ink-900 p-7"
        >
          <div className="absolute inset-0 bg-stripes-gold opacity-20" />
          <div className="absolute inset-0 bg-grain" />

          <div className="relative">
            <div className="flex items-start">
              <Image
                src="/Main Logo Colored.png"
                alt="Liceo Esports Cavite crest"
                width={72}
                height={57}
                className="h-12 w-auto"
              />
            </div>

            <div className="mt-6 flex justify-center">
              <QRCodeSVG
                value={payload}
                size={256}
                level="M"
                fgColor="#fffdf8"
                bgColor="transparent"
                className="h-auto w-full max-w-56"
              />
            </div>

            <div className="mt-6 flex items-end justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold-400">
                  Registration ID
                </p>
                <p className="font-mono text-xl tracking-wider text-bone-100">
                  {member.registrationId}
                </p>
                <p className="mt-1 text-sm text-bone-100/60">
                  {member.displayName} · @{member.username}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSession(Date.now())}
                className="flex items-center gap-2 rounded-full border border-bone-100/15 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-bone-100/70 transition-colors hover:border-gold-500/50 hover:text-gold-400"
              >
                <RefreshCcw size={13} />
                Refresh
              </button>
            </div>
          </div>
        </motion.div>

        <ul className="mt-8 space-y-2 text-sm text-bone-100/45">
          <li>Turn your screen brightness up before scanning.</li>
          <li>
            The code embeds a timestamp; hit Refresh if it was generated a while
            ago.
          </li>
          <li>
            One scan per session. Sharing your card locks your attendance
            record.
          </li>
        </ul>
      </div>
    </RequirePermission>
  );
}
