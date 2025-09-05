import React, { forwardRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../../lib/utils";

const ButtonVariants = cva(
  "inline-flex items-center justify-center font-medium py-2 px-4 rounded-lg transition-all duration-300 ease-out gap-2",
  {
    variants: {
      variant: {
        default:
          "bg-[#D90506] text-white hover:bg-[#CC0304] font-medium px-4 py-2 bg-gray-900 text-gray-100 hover:bg-gray-800 dark:bg-gray-100 dark:text-gray-800 dark:hover:bg-white",
        submit:
          "py-2 px-4 rounded-lg font-medium transition-colors duration-300 bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400",
      },
      size: {
        default: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof ButtonVariants> {}

const AppButton = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, size, variant, ...props }, ref) => {
    return (
      <button
        ref={ref} // <-- Muhim!
        {...props}
        className={cn(ButtonVariants({ variant, size }), className)}
      />
    );
  }
);

AppButton.displayName = "AppButton";

export { AppButton, ButtonVariants };
