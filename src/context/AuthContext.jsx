
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  loginRequest,
  logoutRequest,
} from "../api/authApi";

import {
  clearAuthStorage,
  getStoredUser,
  getToken,
  setStoredUser,
  setToken,
} from "../utils/authStorage";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setAuthToken] = useState(
    () => getToken()
  );

  const [user, setUser] = useState(
    () => getStoredUser()
  );


  useEffect(() => {
  const handleSessionExpired = () => {
  setAuthToken(null);
  setUser(null);

  if (
    window.location.pathname !== "/login"
  ) {
    window.location.replace(
      "/login?reason=session-expired"
    );
  }
};

  window.addEventListener(
    "shopsphere:session-expired",
    handleSessionExpired
  );

  return () => {
    window.removeEventListener(
      "shopsphere:session-expired",
      handleSessionExpired
    );
  };
}, []);

  const login = useCallback(
  async (credentials) => {
    const response =
      await loginRequest(credentials);

    const data = response.data;

    if (!data.accessToken) {
      throw new Error(
        "Login response did not contain an access token"
      );
    }

    const authenticatedUser = {
      userId: data.userId,
      fullName: data.fullName,
      email: data.email,
      role: data.role,
    };

    setToken(data.accessToken);
    setStoredUser(authenticatedUser);

    setAuthToken(data.accessToken);
    setUser(authenticatedUser);

    return authenticatedUser;
  },
  []
);

  const logout = useCallback(async () => {
    try {
      if (getToken()) {
        await logoutRequest();
      }
    } finally {
      clearAuthStorage();
      setAuthToken(null);
      setUser(null);
    }
  }, []);

  const value = useMemo(
  () => ({
    token,
    user,

    isAuthenticated: Boolean(token),

    isCustomer:
      Boolean(token) &&
      user?.role === "CUSTOMER",

    isAdmin:
      Boolean(token) &&
      user?.role === "ADMIN",

    login,
    logout,
  }),
  [token, user, login, logout]
);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}