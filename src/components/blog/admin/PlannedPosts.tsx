"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { importPlannedPosts, publishPlannedDrafts } from "@/app/admin/blog/planned-actions";

/** Import the written editorial plan as drafts, and optionally publish them all on their planned dates. */
export function PlannedPosts({ ready, total, notImported, drafts, authorSet }: { ready: number; total: number; notImported: number; drafts: number; authorSet: boolean }) {
  const router = useRouter();
  const [msg, setMsg] = useState("");
  const [pending, start] = useTransition();

  const run = (fn: typeof importPlannedPosts, confirmText?: string) => {
    if (confirmText && !confirm(confirmText)) return;
    setMsg("");
    start(async () => {
      const res = await fn();
      if (!res.ok) setMsg(res.error);
      else {
        setMsg(`Done: ${res.count} post${res.count === 1 ? "" : "s"}.${res.skipped?.length ? ` Skipped ${res.skipped.length} that need fixes (open them to see why).` : ""}`);
        router.refresh();
      }
    });
  };

  return (
    <section className="glass mt-8 rounded-3xl p-6">
      <p className="eyebrow text-accent">Editorial plan</p>
      <p className="mt-2 font-display text-lg font-bold">
        {ready} of {total} planned posts written · {notImported} not imported yet · {drafts} planned drafts waiting
      </p>
      <p className="mt-1 text-sm text-muted">
        Imported posts arrive as drafts with their dates, category, tags and cover set. Past dates publish as pre-dated; future dates are
        scheduled and go live on the day.
      </p>
      {!authorSet && <p className="mt-2 text-sm font-semibold text-red">Author details aren&rsquo;t set yet, so posts can be imported but not published.</p>}
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" disabled={pending || notImported === 0} onClick={() => run(importPlannedPosts)} className="h-11 rounded-full bg-accent px-5 font-display font-semibold text-on-accent disabled:opacity-50">
          {pending ? "Working…" : `Import ${notImported} as drafts`}
        </button>
        <button
          type="button"
          disabled={pending || drafts === 0 || !authorSet}
          onClick={() => run(publishPlannedDrafts, `Publish all ${drafts} planned drafts on their planned dates? Past dates go live now; future dates are scheduled.`)}
          className="glass h-11 rounded-full px-5 font-display font-semibold disabled:opacity-50"
        >
          Publish all on their dates
        </button>
      </div>
      {msg && <p className="mt-3 text-sm">{msg}</p>}
    </section>
  );
}
