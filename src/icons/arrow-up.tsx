import type { FC, ReactElement, SVGProps } from "react";

export const ArrowUpIcon: FC<SVGProps<SVGElement>> = (props): ReactElement => {
  return (
    <svg className={props.className} viewBox="0 0 12 12">
      <path d="M6.1 0.6L11.5 6 10.1 7.4l-4-4-4 4L0.7 6z" />
    </svg>
  );
};
