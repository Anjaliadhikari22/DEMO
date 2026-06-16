import { useCallback, useMemo, useState } from 'react';
import { tokenStorage } from '../utils/tokenStorage.js';
import { AuthContext } from './authContext.js';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => tokenStorage.getUser());
  const [token, setToken] = useState(() => tokenStorage.getToken());

  const saveSession = useCallback((authPayload) => {
    const nextToken = authPayload?.token;
    const nextUser = authPayload?.user;

    if (!nextToken || !nextUser) {
      throw new Error('Authentication response is missing token or user data');
    }

    tokenStorage.setSession({
      token: nextToken,
      user: nextUser,
    });
    setToken(nextToken);
    setUser(nextUser);
  }, []);

  const updateUser = useCallback((nextUser) => {
    const nextToken = tokenStorage.getToken();

    if (nextToken && nextUser) {
      tokenStorage.setSession({
        token: nextToken,
        user: nextUser,
      });
    }

    setUser(nextUser);
  }, []);

  const logout = useCallback(() => {
    tokenStorage.clearSession();
    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      isAuthenticated: Boolean(token),
      logout,
      saveSession,
      token,
      updateUser,
      user,
    }),
    [logout, saveSession, token, updateUser, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
