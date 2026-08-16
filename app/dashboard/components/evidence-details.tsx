import type { MissionControlState } from "@/src/core/brand-os/types";
import type { KernelOutput } from "@/src/lib/brand-kernel/kernel-types";

type UILanguage = "tr" | "en";

type EvidenceDetailsProps = {
  kernel: Partial<KernelOutput> | null;
  missionControl: MissionControlState;
  uiLanguage: UILanguage;
};

export function EvidenceDetails({
  kernel,
  missionControl,
  uiLanguage,
}: EvidenceDetailsProps) {
  const t = uiLanguage === "tr" ? "tr" : "en";

  const intelligence = kernel?.missionControlIntelligence;
  const risks = intelligence?.risks?.slice(0, 3) ?? [];
  const priorities =
    intelligence?.priorities?.slice(0, 3).map((p) => p.reason) ?? [];
  const policies = kernel?.policies ?? [];

  return (
    <section className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-zinc-500">
        {uiLanguage === "tr" ? "Neden Bu Öneri?" : "Why This Recommendation?"}
      </p>

      <p className="mt-4 max-w-3xl text-sm leading-6 text-zinc-300">
        {uiLanguage === "tr"
          ? "Bu değerlendirme, mevcut marka teşhisinden ve üretilen yönetişim ilkelerinden türetilmiştir:"
          : "This assessment is derived from the current brand diagnosis and the governance principles that were generated:"}
      </p>

      <div className="mt-5 space-y-4">
        <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
          <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">
            {uiLanguage === "tr" ? "Teşhis" : "Diagnosis"}
          </div>
          <p className="mt-2 text-sm leading-6 text-zinc-300">
            {missionControl.diagnosis}
          </p>
        </div>

        {priorities.length > 0 && (
          <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
            <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">
              {uiLanguage === "tr" ? "Öncelikler" : "Priorities"}
            </div>
            <ul className="mt-2 space-y-1 text-sm leading-6 text-zinc-400">
              {priorities.map((reason, index) => (
                <li key={`${reason}-${index}`}>• {reason}</li>
              ))}
            </ul>
          </div>
        )}

        {risks.length > 0 && (
          <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
            <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">
              {uiLanguage === "tr" ? "Dikkat Noktaları" : "Watch Points"}
            </div>
            <ul className="mt-2 space-y-1 text-sm leading-6 text-zinc-400">
              {risks.map((risk) => (
                <li key={risk.description}>• {risk.description}</li>
              ))}
            </ul>
          </div>
        )}

        {policies.length > 0 && (
          <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
            <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">
              {uiLanguage === "tr" ? "Yön Gösteren İlkeler" : "Guiding Principles"}
            </div>
            <p className="mt-2 text-sm leading-6 text-zinc-400">
              {policies[0].principle}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
