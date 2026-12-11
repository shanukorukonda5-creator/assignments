import { createContext, useContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

const AuthContext = createContext(null);

const DEMO_USER = {
  id: "student-001",
  name: "sample",
  email: "sample@gmail.com",
  password: "sample@123",
};

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage("studyai_user", null);
  const [registeredUsers, setRegisteredUsers] = useLocalStorage("studyai_users", [DEMO_USER]);

  const login = (email, password) => {
    const normalizedEmail = email.trim().toLowerCase();

    // Check against demo user or any registered users
    const matchedUser =
      normalizedEmail === DEMO_USER.email && password === DEMO_USER.password
        ? DEMO_USER
        : registeredUsers.find(
            (u) => u.email.toLowerCase() === normalizedEmail && u.password === password
          );

    if (!matchedUser) {
      throw new Error("Invalid email or password. Use the demo credentials shown above.");
    }

    const sessionUser = {
      id: matchedUser.id,
      name: matchedUser.name,
      email: matchedUser.email,
    };

    setUser(sessionUser);
    return sessionUser;
  };

  const register = (name, email, password) => {
    const newUser = {
      id: `student-${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
    };

    setRegisteredUsers((prev) => [...prev, newUser]);

    const sessionUser = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
    };
    setUser(sessionUser);
    return sessionUser;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};
