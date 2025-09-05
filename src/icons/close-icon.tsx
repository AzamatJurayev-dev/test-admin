import type { FC, ReactElement, SVGProps } from "react";

export const CloseIcon: FC<SVGProps<SVGElement>> = (props): ReactElement => {
  return (
    <svg className={props.className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.225 4.811 4.811 6.225 10.586 12l-5.775 5.775 1.414 1.414L12 13.414l5.775 5.775 1.414-1.414L13.414 12l5.775-5.775-1.414-1.414L12 10.586z" />
    </svg>
  );
};
