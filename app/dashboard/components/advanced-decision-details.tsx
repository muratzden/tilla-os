"use client";

import { useState } from "react";
import type { MissionControlState } from "@/src/core/brand-os/types";
import type { KernelOutput } from "@/src/lib/brand-kernel/kernel-types";
import { calculateBrandReadiness } from "@/src/lib/brand/setup/brand-readiness";

type UILanguage = "tr" | "en";

type AdvancedDecisionDetailsProps = {
  kernel: Partial<KernelOutput> | null;
  missionControl: MissionControlState;
  brandReadiness: ReturnType<typeof calculateBrandReadiness>;
  uiLanguage: UILanguage;
};

export function AdvancedDecisionDetails({
  kernel,
  missionControl,
  brandReadiness,
  uiLanguage,
}: AdvancedDecisionDetailsProps) {
  const [open, setOpen] = useState(false);
  const t = uiLanguage === "tr" ? "tr" : "en";

  return (
    <section className="rounded-[2rem] border border-white/10 bg-white/[0.02] p-6">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between text-left"
      >
        <span className="text-xs font-semibold uppercase tracking-[0.28em] text-zinc-500">
          {uiLanguage === "tr"
            ? "Gelişmiş Karar Detayları"
            : "Advanced Decision Details"}
        </span>
        <span className="text-zinc-500">{open ? "−" : "+"}</span>
      </button>

      {open && (
        <div className="mt-5 space-y-4">
          <p className="text-sm leading-6 text-zinc-500">
            {uiLanguage === "tr"
              ? "Bu bölüm teknik ve denetim verilerini gösterir. Karar motoru verileri (adaylar, veto, anayasa bonus/cezası) buraya geldikçe dolacaktır."
              : "This section shows technical and audit data. Decision-engine data (candidates, veto, constitution bonus/penalty) will appear here once available."}
          </p>

          <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
            <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">
              Mission Control
            </div>
            <pre className="mt-3 whitespace-pre-wrap text-xs leading-5 text-zinc-400">
              {JSON.stringify(
                {
                  readinessScore: missionControl.readinessScore,
                  bottleneck: missionControl.bottleneck,
                  nextBestAction: missionControl.nextBestAction,
                  strategicFocus: missionControl.strategicFocus,
                  recommendedStudio: missionControl.recommendedStudio,
                  missingInputs: missionControl.missingInputs,
                },
                null,
                2,
              )}
            </pre>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
            <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">
              Readiness
            </div>
            <pre className="mt-3 whitespace-pre-wrap text-xs leading-5 text-zinc-400">
              {JSON.stringify(brandReadiness.sections, null, 2)}
            </pre>
          </div>

          {kernel?.manifesto && (
            <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                Manifesto
              </div>
              <pre className="mt-3 whitespace-pre-wrap text-xs leading-5 text-zinc-400">
                {JSON.stringify(kernel.manifesto, null, 2)}
              </pre>
            </div>
          )}

          {kernel?.constitution && (
            <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                Constitution
              </div>
              <pre className="mt-3 whitespace-pre-wrap text-xs leading-5 text-zinc-400">
                {JSON.stringify(kernel.constitution, null, 2)}
              </pre>
            </div>
          )}

          {kernel?.policies && kernel.policies.length > 0 && (
            <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                Decision Policies
              </div>
              <pre className="mt-3 whitespace-pre-wrap text-xs leading-5 text-zinc-400">
                {JSON.stringify(kernel.policies, null, 2)}
              </pre>
            </div>
          )}

          {kernel?.graph && (
            <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                Kernel Graph
              </div>
              <pre className="mt-3 whitespace-pre-wrap text-xs leading-5 text-zinc-400">
                {JSON.stringify(kernel.graph, null, 2)}
              </pre>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
