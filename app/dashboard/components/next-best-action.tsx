import type { MissionControlState } from "@/src/core/brand-os/types";

type UILanguage = "tr" | "en";

type NextBestActionProps = {
  missionControl: MissionControlState;
  uiLanguage: UILanguage;
};

export function NextBestAction({
  missionControl,
  uiLanguage,
}: NextBestActionProps) {
  const action = missionControl.nextBestAction;
  const impact = missionControl.expectedImpact[0];
  const t = uiLanguage === "tr" ? "tr" : "en";

  return (
    <section className="rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-zinc-500">
        {uiLanguage === "tr" ? "Şimdi Ne Yapmalısın?" : "What Should You Do Now?"}
      </p>

      <div className="mt-4 text-2xl font-semibold tracking-tight text-white">
        {action}
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
          <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">
            {uiLanguage === "tr" ? "Neden?" : "Why"}
          </div>
          <p className="mt-2 text-sm leading-6 text-zinc-300">
            {missionControl.diagnosis}
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
          <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">
            {uiLanguage === "tr" ? "Beklenen Etki" : "Expected Impact"}
          </div>
          <p className="mt-2 text-sm leading-6 text-zinc-300">
            {impact || missionControl.strategicFocus || "—"}
          </p>
        </div>
      </div>

      {/* UI-level CTA — no fake execution. It focuses the user on the one
          next move without inventing an action system. */}
      <button
        type="button"
        className="mt-6 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
      >
        {uiLanguage === "tr" ? "Bu Adımı Planla" : "Plan This Step"}
      </button>
    </section>
  );
}
