import type { FC, ReactElement, SVGProps } from "react";

export const TestIcon: FC<SVGProps<SVGElement>> = (props): ReactElement => {
  return (
    <svg
      className={props.className}
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="currentColor"
    >
      {/* Clipboard tashqi shakli */}
      <path d="M4 2a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2h-1.17A2 2 0 0 0 9 0H7a2 2 0 0 0-1.83 2H4z" />

      {/* Ustki qismini belgilash */}
      <path d="M6 0h4v2H6V0z" fill="#fff" />

      {/* Check belgisi */}
      <path
        d="M6.5 9.5l1.5 1.5 3-3"
        stroke="#fff"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
};
