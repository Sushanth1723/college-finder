import React, { createContext, useState, useEffect } from 'react';

interface AuthContextType {
  token: string | null;
  user: any | null;
  savedIds: string[];
  loginSession: (token: string, user: any) => void;
  logoutSession: () => void;
  updateSavedIds: (ids: string[]) => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const [user, setUser] = useState<any | null>(JSON.parse(localStorage.getItem('user') || 'null'));
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    if (user && user.savedColleges) {
      setSavedIds(user.savedColleges);
    }
  }, [user]);

  const loginSession = (tokenStr: string, userObj: any) => {
    localStorage.setItem('token', tokenStr);
    localStorage.setItem('user', JSON.stringify(userObj));
    setToken(tokenStr);
    setUser(userObj);
  };

  const logoutSession = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    setSavedIds([]);
  };

  const updateSavedIds = (ids: string[]) => {
    setSavedIds(ids);
    const updatedUser = { ...user, savedColleges: ids };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  return (
    <AuthContext.Provider value={{ token, user, savedIds, loginSession, logoutSession, updateSavedIds }}>
      {children}
    </AuthContext.Provider>
  );
};
