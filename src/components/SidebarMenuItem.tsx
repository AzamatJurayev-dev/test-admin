import { NavLink } from "react-router-dom";

interface SidebarMenuItemProps {
  title: string;
  icon: React.ElementType;
  to: string;
}

const SidebarMenuItem: React.FC<SidebarMenuItemProps> = ({
  title,
  icon: Icon,
  to,
}) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-4 px-4 py-2 rounded-lg transition-colors duration-200 bg-linear-to-r ${
          isActive
            ? "from-violet-500/[0.12] dark:from-violet-500/[0.24] to-violet-500/[0.04] text-violet-500"
            : "text-gray-500/90  hover:bg-gray-100 dark:hover:bg-gray-800  dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
        }`
      }
    >
      <Icon className="shrink-0" />
      <span className="text-sm font-medium">{title}</span>
    </NavLink>
  );
};

export default SidebarMenuItem;
