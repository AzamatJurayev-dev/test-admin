import React, { useEffect } from "react";
import { CloseIcon } from "../../../icons";

interface AppDrawerProps {
  open: boolean;
  close: () => void;
  title?: string;
  children?: React.ReactNode;
}

const AppDrawer: React.FC<AppDrawerProps> = ({
  open,
  close,
  title,
  children,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, close]);

  return (
    <>
      <div
        aria-hidden="true"
        onClick={close}
        className={[
          "fixed inset-0 z-40 bg-black/40 ",
          "transition-opacity duration-300",
          open ? "opacity-100" : "opacity-0 pointer-events-none",
        ].join(" ")}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label={title || "Drawer"}
        className={[
          "fixed right-0 top-0 z-50 h-screen w-[600px] sm:w-[600px]",
          "bg-white dark:bg-gray-900 shadow-xl",
          "transition-transform duration-300 ease-in-out",
          open ? "translate-x-0" : "translate-x-full",
          "flex flex-col",
        ].join(" ")}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-800">
          <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">
            {title || "Panel"}
          </h3>
          <button
            onClick={close}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full
                       hover:bg-gray-100 dark:hover:bg-gray-800
                       text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200
                       focus:outline-none focus:ring-2 focus:ring-violet-500/50"
            aria-label="Close drawer"
          >
            <CloseIcon className="size-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4">
          {children ?? (
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Drawer content goes here.
            </p>
          )}
        </div>

        {/* Footer (ixtiyoriy) */}
        <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-800">
          <div className="flex justify-end gap-2">
            <button
              onClick={close}
              className="px-3 py-2 rounded-lg text-sm
                         bg-gray-100 hover:bg-gray-200 text-gray-700
                         dark:bg-gray-800 dark:hover:bg-gray-700 dark:text-gray-200"
            >
              Close
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default AppDrawer;
