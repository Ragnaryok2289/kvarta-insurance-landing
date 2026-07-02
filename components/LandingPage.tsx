"use client";

import { useState } from "react";
import { ADDONS, ADDON_BY_ID, type AddonId } from "@/lib/addons";
import { pushDataLayer } from "@/lib/analytics";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { CoverageComparison } from "@/components/CoverageComparison";
import { LifeCases } from "@/components/LifeCases";
import { AddonCards } from "@/components/AddonCards";
import { LeadForm } from "@/components/LeadForm";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";

export function LandingPage() {
  const [selectedAddonIds, setSelectedAddonIds] = useState<AddonId[]>([]);

  function handleAddonToggle(addonId: AddonId) {
    const isSelected = selectedAddonIds.includes(addonId);
    const nextSelectedAddonIds = isSelected
      ? selectedAddonIds.filter((id) => id !== addonId)
      : [...selectedAddonIds, addonId];

    setSelectedAddonIds(nextSelectedAddonIds);

    pushDataLayer({
      event: isSelected ? "addon_removed" : "addon_selected",
      addonId,
      addonName: ADDON_BY_ID[addonId].title,
      hasAddons: nextSelectedAddonIds.length > 0,
      selectedAddonsCount: nextSelectedAddonIds.length,
      selectedAddons: nextSelectedAddonIds.map((id) => ADDON_BY_ID[id].title),
    });
  }

  return (
    <div className="min-h-screen bg-white text-ink">
      <Header />
      <main>
        <Hero />
        <CoverageComparison />
        <LifeCases />
        <AddonCards
          addons={ADDONS}
          selectedAddonIds={selectedAddonIds}
          onToggle={handleAddonToggle}
        />
        <LeadForm
          selectedAddonIds={selectedAddonIds}
          onAddonToggle={handleAddonToggle}
        />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
