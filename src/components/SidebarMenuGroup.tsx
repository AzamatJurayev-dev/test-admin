import React from "react";
import { NavLink } from "react-router-dom";
import SidebarLinkGroup from "./SidebarLinkGroup";
import { ArrowDawnIcon } from "../icons";

interface SidebarMenuGroupProps {
  title: string;
  icon: React.ElementType;
  activeCondition: boolean;
//   pathname: string;
  setSidebarExpanded: (expanded: boolean) => void;
  links: { label: string; to: string }[];
}

const SidebarMenuGroup: React.FC<SidebarMenuGroupProps> = ({
  title,
  icon: Icon,
  activeCondition,
//   pathname,
  setSidebarExpanded,
  links,
}) => {
  return (
    <SidebarLinkGroup activecondition={activeCondition}>
      {(handleClick, open) => (
        <>
          <a
            href="#0"
            className={`block text-gray-800 dark:text-gray-100 truncate transition duration-150 ${
              activeCondition ? "" : "hover:text-gray-900 dark:hover:text-white"
            }`}
            onClick={(e) => {
              e.preventDefault();
              handleClick();
              setSidebarExpanded(true);
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Icon
                  className={`shrink-0 fill-current ${
                    activeCondition
                      ? "text-violet-500"
                      : "text-gray-400 dark:text-gray-500"
                  }`}
                />
                <span className="text-sm font-medium ml-4 lg:opacity-0 lg:sidebar-expanded:opacity-100 2xl:opacity-100 duration-200">
                  {title}
                </span>
              </div>
              <div className="flex shrink-0 ml-2">
                <ArrowDawnIcon
                  className={`w-3 h-3 shrink-0 ml-1 fill-current text-gray-400 dark:text-gray-500 ${
                    open && "rotate-180"
                  }`}
                />
              </div>
            </div>
          </a>
          <div className="lg:hidden lg:sidebar-expanded:block 2xl:block">
            <ul className={`pl-8 mt-1 ${!open && "hidden"}`}>
              {links.map((link, idx) => (
                <li key={idx} className="mb-1 last:mb-0">
                  <NavLink
                    end
                    to={link.to}
                    className={({ isActive }) =>
                      "block transition duration-150 truncate " +
                      (isActive
                        ? "text-violet-500"
                        : "text-gray-500/90 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200")
                    }
                  >
                    <span className="text-sm font-medium lg:opacity-0 lg:sidebar-expanded:opacity-100 2xl:opacity-100 duration-200">
                      {link.label}
                    </span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </SidebarLinkGroup>
  );
};

export default SidebarMenuGroup;
