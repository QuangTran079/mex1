import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function useAuth() {
  const context = useContext(AuthContext);

  if (context === null) {
    throw new Error("useAuth phải được sử dụng bên trong AuthProvider");
  }

  return context;
}

export default useAuth;