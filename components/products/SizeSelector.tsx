"use client";

import { cn } from "@/lib/utils";

interface SizeSelectorProps {
  sizes: number[];
  selectedSize: number | null;
  onSelect: (size: number) => void;
  className?: string;
}

export default function SizeSelector({
  sizes,
  selectedSize,
  onSelect,
  className,
}: SizeSelectorProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <p className="text-sm font-medium text-zinc-300">Size (US)</p>
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => {
          const isSelected = selectedSize === size;

          return (
            <button
              key={size}
              type="button"
              onClick={() => onSelect(size)}
              aria-pressed={isSelected}
              className={cn(
                "min-w-[3rem] rounded-lg border px-3 py-2 text-sm font-medium transition-colors",
                isSelected
                  ? "border-orange-500 bg-orange-500/10 text-orange-400"
                  : "border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-zinc-600 hover:text-white",
              )}
            >
              {size}
            </button>
          );
        })}
      </div>
    </div>
  );
}
