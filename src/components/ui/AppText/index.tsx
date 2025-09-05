import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../../lib/utils";

interface AppTextProps
  extends React.HTMLAttributes<HTMLParagraphElement>,
    VariantProps<typeof AppTextVariants> {}

const AppTextVariants = cva("font-inter", {
  variants: {
    variant: {
      default:
        "text-base  text-gray-800 dark:text-gray-100 truncate transition duration-150 font-normal",
      header:
        "font-semibold text-[32px]  text-gray-800 dark:text-gray-100 truncate transition duration-150",
      header1:
        "font-semibold text-[28px]  text-gray-800 dark:text-gray-100 truncate transition duration-150",
      header2: "font-semibold text-[24px] text-gray-900",
      header3: "font-medium text-[24px] text-gray-900",
      header4: "font-semibold text-[20px] text-gray-900",
      title: "font-semibold text-[18px] text-gray-900 dark:text-white",
      description: "font-normal text-gray-400",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

const AppText: React.FC<AppTextProps> = ({ className, variant, ...props }) => {
  return (
    <p {...props} className={cn(AppTextVariants({ variant, className }))} />
  );
};

export { AppText, AppTextVariants };
