import { Info } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export function AffiliateDisclaimer() {
  return (
    <div className="flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs leading-relaxed text-zinc-700">
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
      <p>
        {SITE_CONFIG.affiliateDisclosure} {SITE_CONFIG.budgetDisclaimer}.
      </p>
    </div>
  );
}
