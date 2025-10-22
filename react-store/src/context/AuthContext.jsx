import React, { createContext, useState, useEffect } from 'react';
import { setAuthToken } from '../utils/api';
import api from '../utils/api';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, _setToken] = useState(localStorage.getItem('token') || null);

  useEffect(() => {
    if (token) {
      setAuthToken(token);
      // optionally fetch user profile
      api.get('/user/') // implement if backend has /user/ endpoint
        .then(res => setUser(res.data))
        .catch(() => setUser(null));
    } else {
      setAuthToken(null);
      setUser(null);
    }
  }, [token]);

  function login(username, password) {
    return api.post('/auth/token/', { username, password }).then(res => {
      const t = res.data.access;
      _setToken(t);
      setAuthToken(t);
      return res;
    });
  }

  function logout() {
    _setToken(null);
    setAuthToken(null);
  }

  return <AuthContext.Provider value={{ user, token, login, logout }}>{children}</AuthContext.Provider>;
}
