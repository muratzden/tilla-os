import type { BrandLifecycleStage } from "@/src/core/brand-os/types";

type UILanguage = "tr" | "en";

type BrandJourneyProps = {
  hasConstitution: boolean;
  hasFounderData: boolean;
  lifecycleStage: BrandLifecycleStage;
  uiLanguage: UILanguage;
};

type StepStatus = "completed" | "active" | "pending";

const baseSteps: {
  key: string;
  label: { tr: string; en: string };
}[] = [
  { key: "dna", label: { tr: "DNA", en: "DNA" } },
  { key: "archetype", label: { tr: "Marka Karakteri", en: "Brand Character" } },
  { key: "constitution", label: { tr: "Marka Anayasası", en: "Brand Constitution" } },
  { key: "world", label: { tr: "Marka Dünyası", en: "Brand World" } },
  { key: "decision", label: { tr: "Karar", en: "Decision" } },
  { key: "narrative", label: { tr: "Anlatı", en: "Narrative" } },
  { key: "campaign", label: { tr: "Kampanya", en: "Campaign" } },
];

// Honest status derivation from data actually present in the running state.
// World / Decision / Narrative / Campaign are reported as pending because no
// engine data for them reaches this UI (no world-pipeline yet). No stage is
// marked completed unless its real data exists.
function statusFor(
  key: string,
  hasConstitution: boolean,
  hasFounderData: boolean,
  lifecycleStage: BrandLifecycleStage,
): StepStatus {
  switch (key) {
    case "dna":
      return hasFounderData ? "completed" : "active";
    case "archetype":
      return "pending";
    case "constitution":
      return hasConstitution ? "completed" : "pending";
    case "world":
    case "decision":
    case "narrative":
    case "campaign":
      return "pending";
    default:
      return "pending";
  }
}

function isReached(
  key: string,
  lifecycleStage: BrandLifecycleStage,
): boolean {
  if (key === "dna") return true;
  if (key === "archetype") return lifecycleStage !== "idea";
  if (key === "constitution") {
    return ["foundation", "positioning", "trust_building", "authority_building", "growth", "optimization"].includes(
      lifecycleStage,
    );
  }
  return false;
}

export function BrandJourney({
  hasConstitution,
  hasFounderData,
  lifecycleStage,
  uiLanguage,
}: BrandJourneyProps) {
  const t = uiLanguage === "tr" ? "tr" : "en";

  const statusColor: Record<StepStatus, { dot: string; text: string }> = {
    completed: { dot: "bg-emerald-400", text: "text-emerald-300" },
    active: { dot: "bg-amber-300", text: "text-amber-200" },
    pending: { dot: "bg-zinc-600", text: "text-zinc-500" },
  };

  const statusLabel: Record<StepStatus, { tr: string; en: string }> = {
    completed: { tr: "Tamamlandı", en: "Completed" },
    active: { tr: "Şu An Buradasın", en: "You Are Here" },
    pending: { tr: "Bekliyor", en: "Pending" },
  };

  return (
    <section className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-zinc-500">
        {uiLanguage === "tr" ? "Marka Yolculuğun" : "Your Brand Journey"}
      </p>

      <div className="mt-5 flex flex-col gap-3">
        {baseSteps.map((step, index) => {
          const status = statusFor(
            step.key,
            hasConstitution,
            hasFounderData,
            lifecycleStage,
          );
          const reached = isReached(step.key, lifecycleStage);
          const color = statusColor[status];

          return (
            <div key={step.key} className="flex items-start gap-3">
              <div className="flex flex-col items-center">
                <span
                  className={`mt-1 h-3 w-3 rounded-full ${color.dot}`}
                  aria-hidden
                />
                {index < baseSteps.length - 1 && (
                  <span className="mt-1 h-full w-px bg-white/10" />
                )}
              </div>

              <div className="pb-1">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-sm font-medium ${
                      reached ? "text-white" : "text-zinc-400"
                    }`}
                  >
                    {step.label[t]}
                  </span>
                  <span className={`text-xs ${color.text}`}>
                    {statusLabel[status][t]}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
