import { useEffect, useRef } from "react";
import ProfileIcon from "../assets/account.png";
import { useAuth } from "../hooks/useAuth";

export const Navbar = ({setHeaderHeight, handleSideBar}) => {
  const headref = useRef(null);
  const { logout, user } = useAuth();
  console.log(handleSideBar);


  useEffect(() => {
    setHeaderHeight(headref.current.offsetHeight);
  }, []);

  return (
    <div
      ref={headref}
      className="w-full bg-white flex items-center justify-between px-6 py-3 sticky top-0"
    >
      <div className="flex items-center">
        <div>CloudBalance</div>
        <button className="border " onClick={handleSideBar}>☰</button>
      </div>

      <div className="flex items-center">
        <div className="w-8 rounded-full cursor-pointer">
          <img src={ProfileIcon} alt="profile-icon" />
        </div>
        <div>
          <p>Welcome</p>
          <p>{user.name}</p>
        </div>
        <button>Logout</button>
      </div>
    </div>
  );
};
