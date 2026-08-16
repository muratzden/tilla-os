import type { MissionControlState } from "@/src/core/brand-os/types";

type UILanguage = "tr" | "en";

type BrandCriticalGapProps = {
  missionControl: MissionControlState;
  uiLanguage: UILanguage;
};

// User-facing explanation mapped from the real bottleneck. This is NOT a
// derived score — it translates the existing bottleneck/diagnosis meaning
// into a strategic sentence for the user.
const gapByBottleneck: Record<
  MissionControlState["bottleneck"],
  { tr: string; en: string }
> = {
  clarity: {
    tr: "Marka yönü netleşmeye ihtiyaç duyuyor: kitle için ne vaat edildiği ve neden farklı olduğu henüz tek bir cümleye oturmuyor.",
    en: "The brand direction needs clarity: what is promised and why it differs is not yet expressed in a single clear statement.",
  },
  audienceFit: {
    tr: "Hedef kitle tanımı henüz keskin değil; mesajlar birden fazla kitleye dağılıyor ve güç kaybı oluşuyor.",
    en: "Audience definition is not yet sharp; messages spread across audiences and lose strength.",
  },
  differentiation: {
    tr: "Farklılaşma henüz yeterince güçlü görünmüyor; markayı rakiplerinden ayırt eden neden net değil.",
    en: "Differentiation is not yet strong enough; the reason that separates the brand from competitors is unclear.",
  },
  trust: {
    tr: "Güven sinyalleri az gelişmiş; ürün kalitesi güçlü olsa da bunu kanıtlayan unsurlar görünür değil.",
    en: "Trust signals are underdeveloped; the product quality may be strong but the proof is not visible.",
  },
  authority: {
    tr: "Otorite henüz kanıtlanmamış; markanın tek bir bakış açısı ve tutarlı bir bilgi temeli oluşturması gerekiyor.",
    en: "Authority is not yet proven; the brand needs a recognizable point of view and a consistent evidence base.",
  },
  consistency: {
    tr: "Tutarlılık ana kısıt: marka kararları temelde doğru olsa da uygulamada görsel ve mesaj dili birbirinden kopuyor.",
    en: "Consistency is the main constraint: decisions may be sound in principle, but execution drifts across visual and message language.",
  },
  growthReadiness: {
    tr: "Büyüme hazırlığı henüz stabil değil; ölçülebilir bir kanal ve tekrarlanabilir bir büyüme döngüsü eksik.",
    en: "Growth readiness is not yet stable; a measurable channel and a repeatable growth loop are missing.",
  },
};

export function BrandCriticalGap({
  missionControl,
  uiLanguage,
}: BrandCriticalGapProps) {
  const gap = gapByBottleneck[missionControl.bottleneck];
  const t = uiLanguage === "tr" ? "tr" : "en";

  return (
    <section className="rounded-[2rem] border border-amber-300/20 bg-amber-300/[0.04] p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-200/80">
        {uiLanguage === "tr" ? "Kritik Boşluk" : "Critical Gap"}
      </p>

      <p className="mt-3 max-w-3xl text-base leading-7 text-zinc-100">
        {gap[t]}
      </p>

      {missionControl.missingInputs.length > 0 && (
        <div className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-4">
          <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">
            {uiLanguage === "tr" ? "Eksik Girdiler" : "Missing Inputs"}
          </div>
          <ul className="mt-2 space-y-1 text-sm leading-6 text-zinc-400">
            {missionControl.missingInputs.map((input) => (
              <li key={input}>• {input}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
