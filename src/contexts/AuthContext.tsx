import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { User, UserRole } from '@/types';

interface AuthContextType {
  currentUser: User | null;
  isAuthenticated: boolean;
  userRole: UserRole | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  hasPermission: (requiredRole: UserRole | UserRole[]) => boolean;
  canAccess: (feature: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demonstration
const mockUsers: (User & { password: string })[] = [
  {
    id: '1',
    name: 'John Admin',
    email: 'admin@company.com',
    role: 'admin',
    isActive: true,
    password: 'admin123'
  },
  {
    id: '2', 
    name: 'Jane Manager',
    email: 'manager@company.com',
    role: 'office_manager',
    isActive: true,
    password: 'manager123'
  }
];

// Role-based permissions configuration
const permissions = {
  admin: {
    customers: ['create', 'read', 'update', 'delete'],
    orders: ['create', 'read', 'update', 'delete'],
    inventory: ['create', 'read', 'update', 'delete'],
    jobCards: ['create', 'read', 'update', 'delete'],
    invoices: ['create', 'read', 'update', 'delete'],
    users: ['create', 'read', 'update', 'delete'],
    reports: ['read'],
    settings: ['read', 'update']
  },
  office_manager: {
    customers: ['create', 'read', 'update'],
    orders: ['create', 'read', 'update'],
    inventory: ['read', 'update'],
    jobCards: ['create', 'read', 'update'],
    invoices: ['create', 'read', 'update'],
    users: ['read'],
    reports: ['read'],
    settings: ['read']
  }
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check for existing session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        setCurrentUser(user);
        setIsAuthenticated(true);
      } catch (error) {
        localStorage.removeItem('currentUser');
      }
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const user = mockUsers.find(u => u.email === email && u.password === password);
    
    if (user && user.isActive) {
      const { password: _, ...userWithoutPassword } = user;
      setCurrentUser(userWithoutPassword);
      setIsAuthenticated(true);
      localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
      return true;
    }
    
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('currentUser');
  };

  const hasPermission = (requiredRole: UserRole | UserRole[]): boolean => {
    if (!currentUser) return false;
    
    const roles = Array.isArray(requiredRole) ? requiredRole : [requiredRole];
    return roles.includes(currentUser.role);
  };

  const canAccess = (feature: string): boolean => {
    if (!currentUser) return false;
    
    const userPermissions = permissions[currentUser.role];
    return userPermissions && Object.keys(userPermissions).includes(feature);
  };

  const value: AuthContextType = {
    currentUser,
    isAuthenticated,
    userRole: currentUser?.role || null,
    login,
    logout,
    hasPermission,
    canAccess,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Higher-order component for role-based route protection
export const withRoleProtection = <P extends object>(
  Component: React.ComponentType<P>,
  requiredRole: UserRole | UserRole[]
) => {
  return function ProtectedComponent(props: P) {
    const { hasPermission } = useAuth();
    
    if (!hasPermission(requiredRole)) {
      return (
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <h2 className="text-xl font-semibold mb-2">Access Denied</h2>
            <p className="text-muted-foreground">
              You don't have permission to access this page.
            </p>
          </div>
        </div>
      );
    }
    
    return <Component {...props} />;
  };
};

// Hook for checking specific permissions
export const usePermissions = () => {
  const { currentUser, canAccess, hasPermission } = useAuth();
  
  const can = (action: string, resource: string): boolean => {
    if (!currentUser) return false;
    
    const userPermissions = permissions[currentUser.role];
    const resourcePermissions = userPermissions?.[resource];
    
    return resourcePermissions ? resourcePermissions.includes(action) : false;
  };

  return {
    can,
    canAccess,
    hasPermission,
    isAdmin: hasPermission('admin'),
    isOfficeManager: hasPermission('office_manager'),
  };
};
