import { useState } from "react";
import type { ReactNode } from "react";
import { AuthContext } from "./AuthContext";

type AuthProviderProps = {
  children: ReactNode;
};

function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<{
    name: string;
    email: string;
  } | null>(null);

  const isLoggedIn = user !== null;

  function login(email: string) {
    setUser({
      name: email.split("@")[0],
      email,
    });
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{ user, isLoggedIn, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;