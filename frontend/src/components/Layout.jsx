import { useCallback, useState } from "react";
import { Navbar } from "./Navbar";
import { SideBar } from "./SideBar";

export const Layout = () => {

  const [isCollapsed, setIsCollapsed] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(0);

  const handleSideBar = useCallback(() => {
    setIsCollapsed(!isCollapsed);
  }, [isCollapsed]);

  //   const handleSideBar = useCallback(() => {
  //   setIsCollapsed(prev => !prev);
  // }, []);

  return (
    <div>
      <Navbar handleSideBar={handleSideBar} setHeaderHeight={setHeaderHeight} />
      <div>
        <SideBar headerHeight={headerHeight} isCollapsed={isCollapsed} />
        <div>Main</div>
      </div>
    </div>
  );
};
