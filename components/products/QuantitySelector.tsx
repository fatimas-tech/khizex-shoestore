"use client";

import { cn } from "@/lib/utils";

interface QuantitySelectorProps {
  quantity: number;
  onChange: (quantity: number) => void;
  min?: number;
  max?: number;
  className?: string;
}

export default function QuantitySelector({
  quantity,
  onChange,
  min = 1,
  max = 10,
  className,
}: QuantitySelectorProps) {
  function decrement() {
    onChange(Math.max(min, quantity - 1));
  }

  function increment() {
    onChange(Math.min(max, quantity + 1));
  }

  function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
    const value = parseInt(event.target.value, 10);
    if (Number.isNaN(value)) {
      return;
    }
    onChange(Math.min(max, Math.max(min, value)));
  }

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor="quantity" className="text-sm font-medium text-zinc-300">
        Quantity
      </label>
      <div className="inline-flex items-center rounded-lg border border-zinc-700 bg-zinc-900">
        <button
          type="button"
          onClick={decrement}
          disabled={quantity <= min}
          className="flex h-10 w-10 items-center justify-center text-zinc-400 transition-colors hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Decrease quantity"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
          </svg>
        </button>
        <input
          id="quantity"
          type="number"
          min={min}
          max={max}
          value={quantity}
          onChange={handleInputChange}
          className="h-10 w-14 border-x border-zinc-700 bg-transparent text-center text-sm font-medium text-white [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          aria-label="Product quantity"
        />
        <button
          type="button"
          onClick={increment}
          disabled={quantity >= max}
          className="flex h-10 w-10 items-center justify-center text-zinc-400 transition-colors hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Increase quantity"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 5v14m-7-7h14"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
