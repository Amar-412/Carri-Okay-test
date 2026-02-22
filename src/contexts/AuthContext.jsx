import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

const ROLES = {
  ADMIN: 'ADMIN',
  USER: 'USER'
};

const mockUsers = [];

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [role, setRole] = useState(null);

  const register = (userData) => {
    if (!userData || typeof userData !== 'object') {
      return { success: false, error: 'Invalid registration data' };
    }
    const { name, email, password, role: userRole } = userData;
    if (!email || !password) {
      return { success: false, error: 'Email and password are required' };
    }
    const emailTrimmed = String(email).trim();
    if (mockUsers.some(u => u.email === emailTrimmed)) {
      return { success: false, error: 'An account with this email already exists' };
    }
    const newUser = {
      id: Date.now().toString(),
      name: name ? String(name).trim() : '',
      email: emailTrimmed,
      password,
      role: userRole === ROLES.ADMIN ? ROLES.ADMIN : ROLES.USER
    };
    mockUsers.push(newUser);
    return { success: true, user: newUser };
  };

  const login = (email, password) => {
    if (!email || !password) {
      return { success: false, error: 'Email and password are required' };
    }
    const emailTrimmed = typeof email === 'string' ? email.trim() : '';
    const user = mockUsers.find(
      u => u.email === emailTrimmed && u.password === password
    );
    if (user) {
      setCurrentUser(user);
      setRole(user.role);
      return { success: true, user };
    }
    return { success: false, error: 'Invalid email or password' };
  };

  const logout = () => {
    setCurrentUser(null);
    setRole(null);
  };

  const value = {
    currentUser,
    role,
    login,
    register,
    logout,
    isAuthenticated: !!currentUser,
    isAdmin: role === ROLES.ADMIN,
    isUser: role === ROLES.USER
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}

export { ROLES };
