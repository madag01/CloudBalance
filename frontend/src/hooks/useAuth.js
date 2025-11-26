import { useContext } from "react";
import { UserContext } from "../contexts/AuthContext";

export const useAuth = () => useContext(UserContext);
