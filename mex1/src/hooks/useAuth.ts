import { useAppDispatch, useAppSelector } from "../store/hooks";

import {
  login as loginAction,
  logout as logoutAction,
} from "../store/slices/authSlice";

function useAuth() {
  const dispatch = useAppDispatch();

  const user = useAppSelector((state) => state.auth.user);

  const isLoggedIn = user !== null;

  function login(email: string) {
    const normalizedEmail = email.trim().toLowerCase();

    dispatch(
      loginAction({
        name: normalizedEmail.split("@")[0],
        email: normalizedEmail,
      }),
    );
  }

  function logout() {
    dispatch(logoutAction());
  }

  return {
    user,
    isLoggedIn,
    login,
    logout,
  };
}

export default useAuth;
