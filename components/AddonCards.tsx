import {
  CheckCircle2,
  Home,
  Paintbrush,
  Plus,
  Shield,
  Sofa,
  WalletCards,
} from "lucide-react";
import type { Addon, AddonId } from "@/lib/addons";

const iconByAddon: Record<AddonId, typeof Shield> = {
  liability: Shield,
  renovation: Paintbrush,
  property: Sofa,
  "full-value": WalletCards,
};

const toneByAddon: Record<AddonId, string> = {
  liability: "bg-[#F2FAF8]",
  renovation: "bg-[#F8F3EA]",
  property: "bg-[#F4F7FB]",
  "full-value": "bg-[#FAF7EF]",
};

export function AddonCards({
  addons,
  selectedAddonIds,
  onToggle,
}: {
  addons: readonly Addon[];
  selectedAddonIds: AddonId[];
  onToggle: (addonId: AddonId) => void;
}) {
  return (
    <section id="addons" className="bg-[#EEF5F7] py-14 sm:py-16 lg:py-20">
      <div className="section-shell">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.08em] text-accent">
              Дополнительная защита
            </p>
            <h2 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
              Что можно добавить к ипотечному страхованию
            </h2>
            <p className="mt-4 text-lg leading-8 text-graphite">
              Модули не выбраны заранее. Отметьте только то, что хотите
              обсудить со страховым агентом.
            </p>
            <p className="mt-2 text-sm leading-6 text-graphite">
              Выбранные модули попадут в заявку страховому агенту.
            </p>
          </div>
          <div className="rounded-lg border border-line bg-white px-4 py-3 text-sm text-graphite">
            Выбрано:{" "}
            <span className="font-bold text-navy">{selectedAddonIds.length}</span>{" "}
            из {addons.length}
          </div>
        </div>

        <div className="mt-9 grid gap-4 md:grid-cols-2">
          {addons.map((addon) => {
            const isSelected = selectedAddonIds.includes(addon.id);
            const Icon = iconByAddon[addon.id] ?? Home;

            return (
              <article
                key={addon.id}
                className={`rounded-xl border p-5 transition-colors ${
                  isSelected
                    ? "border-accent bg-accentSoft shadow-soft"
                    : `border-line ${toneByAddon[addon.id]} hover:border-[#F59E0B]`
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-md ${
                      isSelected ? "bg-accent text-white" : "bg-white text-navy"
                    }`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span
                    className={`rounded-md px-3 py-1 text-xs font-bold ${
                      isSelected ? "bg-white text-accent" : "bg-white text-graphite"
                    }`}
                  >
                    {isSelected ? "Добавлено" : "По желанию"}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-navy">{addon.title}</h3>
                <p className="mt-3 text-base leading-7 text-graphite">
                  {addon.description}
                </p>
                <p className="mt-4 rounded-lg border border-line bg-white/80 p-4 text-sm leading-6 text-graphite">
                  <span className="font-bold text-navy">Кейс: </span>
                  {addon.caseText}
                </p>

                <button
                  type="button"
                  onClick={() => onToggle(addon.id)}
                  className={`focus-ring mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md px-4 py-3 text-sm font-bold transition-colors ${
                    isSelected
                      ? "bg-accent text-white hover:bg-[#0D625C]"
                      : "bg-[#F59E0B] text-[#17212B] hover:bg-[#D97706]"
                  }`}
                  aria-pressed={isSelected}
                >
                  {isSelected ? (
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <Plus className="h-5 w-5" aria-hidden="true" />
                  )}
                  {isSelected ? "Добавлено" : "Добавить к заявке"}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
