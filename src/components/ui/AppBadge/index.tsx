import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../../lib/utils";

interface AppBadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof AppBadgeVariants> {}

const AppBadgeVariants = cva(
  "inline-flex items-center font-medium rounded-full transition-colors duration-150",
  {
    variants: {
      variant: {
        default:
          "bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-200",
        success:
          "bg-green-100 text-green-700 dark:bg-green-800 dark:text-green-200",
        danger: "bg-red-100 text-red-700 dark:bg-red-800 dark:text-red-200",
        warning:
          "bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-200",
        info: "bg-blue-100 text-blue-700 dark:bg-blue-800 dark:text-blue-200",
      },
      size: {
        sm: "px-2 py-0.5 text-xs",
        md: "px-3 py-1 text-sm",
        lg: "px-4 py-2 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

const AppBadge: React.FC<AppBadgeProps> = ({
  className,
  variant,
  size,
  ...props
}) => {
  return (
    <span
      {...props}
      className={cn(AppBadgeVariants({ variant, size, className }))}
    />
  );
};

export { AppBadge, AppBadgeVariants };
