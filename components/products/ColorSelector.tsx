"use client";

import { cn } from "@/lib/utils";

interface ColorSelectorProps {
  colors: string[];
  selectedColor: string | null;
  onSelect: (color: string) => void;
  className?: string;
}

export default function ColorSelector({
  colors,
  selectedColor,
  onSelect,
  className,
}: ColorSelectorProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <p className="text-sm font-medium text-zinc-300">
        Color{selectedColor ? `: ${selectedColor}` : ""}
      </p>
      <div className="flex flex-wrap gap-2">
        {colors.map((color) => {
          const isSelected = selectedColor === color;

          return (
            <button
              key={color}
              type="button"
              onClick={() => onSelect(color)}
              aria-pressed={isSelected}
              className={cn(
                "rounded-lg border px-4 py-2 text-sm font-medium transition-colors",
                isSelected
                  ? "border-orange-500 bg-orange-500/10 text-orange-400"
                  : "border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-zinc-600 hover:text-white",
              )}
            >
              {color}
            </button>
          );
        })}
      </div>
    </div>
  );
}
