import { AmazonButton } from "./AmazonButton";

interface StickyProductBarProps {
  name: string;
  budgetRange: string;
  amazonUrl: string;
}

export function StickyProductBar({ name, budgetRange, amazonUrl }: StickyProductBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-zinc-200 bg-white/95 px-4 py-3 shadow-lg backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-xs font-bold text-zinc-900">{name}</p>
          <p className="text-[11px] font-medium text-zinc-500">{budgetRange}</p>
        </div>
        <AmazonButton href={amazonUrl} label="Amazon.fr" size="sm" />
      </div>
    </div>
  );
}
