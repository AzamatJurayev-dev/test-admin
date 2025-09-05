import type { FC, ReactElement, SVGProps } from "react";

export const QuizIcon: FC<SVGProps<SVGElement>> = (props): ReactElement => {
  return (
    <svg
      className={props.className}
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="currentColor"
    >
      {/* Tashqi doira */}
      <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0Z" />

      {/* Savol belgisi (?) */}
      <path
        d="M8 4.5a2 2 0 0 1 2 2c0 .9-.6 1.4-1.2 1.8-.5.4-.8.7-.8 1.2v.3a.5.5 0 0 1-1 0v-.3c0-.9.6-1.4 1.2-1.8.5-.4.8-.7.8-1.2a1 1 0 0 0-2 0 .5.5 0 0 1-1 0 2 2 0 0 1 2-2Z"
        fill="#fff"
      />

      {/* Pastki nuqta */}
      <circle cx="8" cy="11.5" r=".7" fill="#fff" />
    </svg>
  );
};
