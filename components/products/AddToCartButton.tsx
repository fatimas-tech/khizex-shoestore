"use client";

import { cn } from "@/lib/utils";

interface AddToCartButtonProps {
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

export default function AddToCartButton({
  disabled = false,
  onClick,
  className,
}: AddToCartButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "w-full rounded-xl bg-orange-500 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-orange-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:min-w-[200px]",
        className,
      )}
    >
      Add to Cart
    </button>
  );
}
