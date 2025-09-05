import React, { forwardRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../../lib/utils";

const InputVariants = cva(
  "w-full rounded-lg border px-3 py-2 text-sm font-normal transition-all duration-300 focus:outline-none",
  {
    variants: {
      variant: {
        default:
          "border-gray-300 text-gray-900 placeholder-gray-400 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100 dark:placeholder-gray-400",
        error:
          "border-red-500 text-red-600 placeholder-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-500 dark:border-red-400 dark:text-red-400 dark:placeholder-red-300",
        success:
          "border-green-500 text-green-600 placeholder-green-400 focus:border-green-500 focus:ring-2 focus:ring-green-500 dark:border-green-400 dark:text-green-400 dark:placeholder-green-300",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement>,
    VariantProps<typeof InputVariants> {
  label?: string;
  suffix?: React.ReactNode; // 🔹 Yangi qo‘shildi
}

const AppInput = forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant, label, suffix, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1 text-sm font-bold">
        {label && (
          <label className="text-gray-800 dark:text-gray-100 truncate transition duration-150">
            {label}
          </label>
        )}
        <div className="relative w-full">
          <input
            ref={ref}
            {...props}
            className={cn(
              InputVariants({ variant }),
              className,
              suffix ? "pr-10" : ""
            )}
          />
          {suffix && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center">
              {suffix}
            </div>
          )}
        </div>
      </div>
    );
  }
);

AppInput.displayName = "AppInput";

export { AppInput, InputVariants };
