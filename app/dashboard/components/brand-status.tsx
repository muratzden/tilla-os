import type {
  BrandLifecycleStage,
  MissionControlState,
} from "@/src/core/brand-os/types";
import { getLifecycleFocus } from "@/src/core/brand-os/lifecycle";

type UILanguage = "tr" | "en";

type BrandStatusProps = {
  missionControl: MissionControlState;
  lifecycleStage: BrandLifecycleStage;
  readinessSections: Record<string, number>;
  uiLanguage: UILanguage;
};

const stageLabels: Record<BrandLifecycleStage, { tr: string; en: string }> = {
  idea: { tr: "Fikir", en: "Idea" },
  foundation: { tr: "Marka Temeli", en: "Brand Foundation" },
  positioning: { tr: "Konumlandırma", en: "Positioning" },
  trust_building: { tr: "Güven İnşası", en: "Trust Building" },
  authority_building: { tr: "Otorite İnşası", en: "Authority Building" },
  growth: { tr: "Büyüme", en: "Growth" },
  optimization: { tr: "Optimizasyon", en: "Optimization" },
};

const sectionLabels: Record<string, { tr: string; en: string }> = {
  identity: { tr: "Kimlik", en: "Identity" },
  positioning: { tr: "Konumlandırma", en: "Positioning" },
  audience: { tr: "Hedef Kitle", en: "Audience" },
  voice: { tr: "Ses / Ton", en: "Voice" },
  visualDirection: { tr: "Görsel Yön", en: "Visual Direction" },
  values: { tr: "Değerler", en: "Values" },
  manifesto: { tr: "Manifesto", en: "Manifesto" },
};

export function BrandStatus({
  missionControl,
  lifecycleStage,
  readinessSections,
  uiLanguage,
}: BrandStatusProps) {
  const t = (label?: { tr: string; en: string }) =>
    label ? (uiLanguage === "tr" ? label.tr : label.en) : "";

  const stageLabel = t(stageLabels[lifecycleStage]);
  const stageFocus = getLifecycleFocus(lifecycleStage);

  const topSections = Object.entries(readinessSections)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  return (
    <section className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/30 backdrop-blur-xl">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-zinc-500">
        {uiLanguage === "tr" ? "Markan" : "Your Brand"}
      </p>

      <div className="mt-5 space-y-6">
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-zinc-600">
            {uiLanguage === "tr" ? "Şu Anki Aşama" : "Current Stage"}
          </div>
          <div className="mt-1 text-2xl font-semibold tracking-tight text-white">
            {stageLabel}
          </div>
          <p className="mt-1 max-w-2xl text-sm leading-6 text-zinc-500">
            {stageFocus}
          </p>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-zinc-600">
            {uiLanguage === "tr"
              ? "TILLA-OS'un Gördüğü"
              : "What TILLA-OS Sees"}
          </div>

          <div className="mt-3 rounded-3xl border border-white/10 bg-black/30 px-6 py-5">
            <div className="flex items-end gap-2">
              <span className="text-5xl font-semibold text-white">
                {missionControl.readinessScore}
              </span>
              <span className="pb-2 text-sm text-zinc-600">/100</span>
            </div>
            <p className="mt-1 text-sm text-zinc-500">
              {uiLanguage === "tr"
                ? "Marka sağlığı"
                : "Brand health"}
            </p>
          </div>

          <p className="mt-4 max-w-2xl text-sm leading-6 text-zinc-300">
            {missionControl.diagnosis}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-600">
              {uiLanguage === "tr" ? "Güçlü Alanlar" : "Strengths"}
            </div>
            <ul className="mt-3 space-y-2">
              {topSections.map(([key, value]) => (
                <li
                  key={key}
                  className="flex items-center justify-between text-sm text-zinc-300"
                >
                  <span>{t(sectionLabels[key]) || key}</span>
                  <span className="text-zinc-500">{value}%</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-600">
              {uiLanguage === "tr" ? "Riskler" : "Risks"}
            </div>
            <p className="mt-3 text-sm leading-6 text-zinc-300">
              {uiLanguage === "tr"
                ? "Aşağıdaki kritik nokta dikkat gerektiren ana alandır."
                : "The following bottleneck is the main area that needs attention."}
            </p>
            <p className="mt-2 text-sm leading-6 text-zinc-500">
              {missionControl.bottleneck}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
