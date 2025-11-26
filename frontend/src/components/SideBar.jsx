import { NavLink } from "react-router-dom";
import { sideBarData } from "../utils/SideBarDummy";
import {DynamicIcon} from "lucide-react/dynamic";
import { useAuth } from "../hooks/useAuth";

export const SideBar = ({headerHeight, isCollapsed}) => {
    const{user} = useAuth();
  const hamburger = sideBarData[user.role] ?? [];
  return (
    <>
      <nav
        className={`fixed top-[${headerHeight}] left-0 h-full bg-white shadow-md overflow-y-auto transition`}
      >
        <ul className="flex flex-col space-y-1 p-2">
          {hamburger.map(({ name, href, icon }) => {
            return (
              <li key={name}>
                <NavLink
                  to={href}
                  className="block p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                >
                  <div className="flex gap-1">
                    <DynamicIcon name={icon}/>
                    <span className={`${isCollapsed ? "hidden":"inline"}font-medium`}>{name}</span>
                  </div>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
};
