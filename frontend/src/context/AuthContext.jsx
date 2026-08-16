import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // =========================
  // RESTORE LOGIN SESSION
  // =========================

  useEffect(() => {
    const storedUser =
      localStorage.getItem("user");

    const token =
      localStorage.getItem("token");

    if (storedUser && token) {
      try {
        const parsedUser =
          JSON.parse(storedUser);

        setUser(parsedUser);
      } catch (error) {
        console.error(
          "Failed to restore user:",
          error
        );

        // Clear corrupted data
        localStorage.removeItem("user");
        localStorage.removeItem("token");
      }
    }

    setLoading(false);
  }, []);

  // =========================
  // LOGIN
  // =========================

  const login = (userData, token) => {
    localStorage.setItem(
      "token",
      token
    );

    localStorage.setItem(
      "user",
      JSON.stringify(userData)
    );

    setUser(userData);
  };

  // =========================
  // LOGOUT
  // =========================

  const logout = () => {
    // Authentication
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // Temporary checkout data
    localStorage.removeItem("buyNowGame");
    localStorage.removeItem("lastOrder");

    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        loading,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// =========================
// CUSTOM HOOK
// =========================

export function useAuth() {
  return useContext(AuthContext);
}
