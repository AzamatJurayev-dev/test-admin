import type { FC, ReactElement, SVGProps } from "react";

export const ArrowDawnIcon: FC<SVGProps<SVGElement>> = (
  props
): ReactElement => {
  return (
    <svg className={props.className} viewBox="0 0 12 12">
      <path d="M5.9 11.4L.5 6l1.4-1.4 4 4 4-4L11.3 6z" />
    </svg>
  );
};
