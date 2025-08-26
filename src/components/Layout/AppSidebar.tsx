import { Home, Users, ShoppingCart, Package, Clipboard, FileText, BarChart3, Settings, LogOut, User, Shield } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useAuth, usePermissions } from "@/contexts/AuthContext";

interface SidebarItem {
  icon: any;
  label: string;
  path: string;
  requiredPermission?: string;
}

const sidebarItems: SidebarItem[] = [
  { icon: Home, label: "Dashboard", path: "/" },
  { icon: Users, label: "Customers", path: "/customers", requiredPermission: "customers" },
  { icon: ShoppingCart, label: "Orders", path: "/orders", requiredPermission: "orders" },
  { icon: Package, label: "Inventory", path: "/inventory", requiredPermission: "inventory" },
  { icon: Clipboard, label: "Job Cards", path: "/jobcards", requiredPermission: "jobCards" },
  { icon: FileText, label: "Invoices", path: "/invoices", requiredPermission: "invoices" },
  { icon: BarChart3, label: "Analytics", path: "/analytics", requiredPermission: "reports" },
];

export const AppSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();
  const { canAccess, isAdmin } = usePermissions();

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getUserRoleDisplay = (role: string) => {
    switch (role) {
      case 'admin':
        return { label: 'Administrator', color: 'bg-red-100 text-red-800 border-red-200' };
      case 'office_manager':
        return { label: 'Office Manager', color: 'bg-blue-100 text-blue-800 border-blue-200' };
      default:
        return { label: 'User', color: 'bg-gray-100 text-gray-800 border-gray-200' };
    }
  };

  const roleDisplay = getUserRoleDisplay(currentUser?.role || '');

  return (
    <div className="flex h-full w-64 flex-col bg-sidebar border-r border-sidebar-border">
      {/* Header */}
      <div className="flex items-center h-16 px-6 border-b border-sidebar-border">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-bold text-sidebar-foreground">AutoTrack Pro</span>
        </div>
      </div>

      {/* User Info */}
      {currentUser && (
        <div className="p-4 border-b border-sidebar-border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-sidebar-accent flex items-center justify-center">
              <User className="w-5 h-5 text-sidebar-accent-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-medium text-sidebar-foreground truncate">
                {currentUser.name}
              </div>
              <div className="text-sm text-sidebar-foreground/60 truncate">
                {currentUser.email}
              </div>
            </div>
          </div>
          <div className="mt-3">
            <Badge className={`text-xs ${roleDisplay.color}`} variant="outline">
              {isAdmin && <Shield className="w-3 h-3 mr-1" />}
              {roleDisplay.label}
            </Badge>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4">
        <div className="px-3 space-y-1">
          {sidebarItems.map((item) => {
            // Check if user has permission to see this item
            if (item.requiredPermission && !canAccess(item.requiredPermission)) {
              return null;
            }

            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            
            return (
              <button
                key={item.path}
                onClick={() => handleNavigation(item.path)}
                className={`sidebar-button w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
                }`}
              >
                <Icon className="w-5 h-5 mr-3 flex-shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Settings and Logout */}
      <div className="p-3 border-t border-sidebar-border">
        <div className="space-y-1">
          {canAccess('settings') && (
            <button
              onClick={() => handleNavigation('/settings')}
              className="sidebar-button w-full flex items-center px-3 py-2 text-sm font-medium rounded-md text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground transition-colors"
            >
              <Settings className="w-5 h-5 mr-3 flex-shrink-0" />
              <span className="truncate">Settings</span>
            </button>
          )}
          
          <Separator className="my-2" />
          
          <Button
            variant="ghost"
            onClick={handleLogout}
            className="sidebar-button w-full justify-start px-3 py-2 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
          >
            <LogOut className="w-5 h-5 mr-3 flex-shrink-0" />
            <span className="truncate">Sign Out</span>
          </Button>
        </div>
      </div>
    </div>
  );
};
