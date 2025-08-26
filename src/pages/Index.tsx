import React, { useState } from 'react';
import { useAuth } from "@/contexts/AuthContext";
import AdvancedDashboard from "@/components/Dashboard/AdvancedDashboard";
import CustomerTrackingSystem from "@/components/Tracking/CustomerTrackingSystem";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Target, 
  Search, 
  Users, 
  ShoppingCart, 
  Clipboard, 
  Package, 
  FileText,
  Activity,
  TrendingUp,
  Clock,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  Eye,
  BarChart3,
  Settings,
  Bell
} from "lucide-react";

const Index = () => {
  const { currentUser, isAuthenticated } = useAuth();
  const [showTracking, setShowTracking] = useState(false);
  const [quickSearchTerm, setQuickSearchTerm] = useState('');

  // Mock data for quick stats
  const quickStats = {
    todayRevenue: 2450000,
    activeOrders: 15,
    pendingJobs: 8,
    customerVisits: 28,
    alerts: [
      { type: 'low_stock', message: 'Brake fluid below minimum level', priority: 'high' },
      { type: 'overdue', message: '3 orders overdue for completion', priority: 'urgent' },
      { type: 'payment', message: '5 invoices pending payment', priority: 'medium' }
    ]
  };

  const formatCurrency = (amount: number) => {
    return `TSh ${amount.toLocaleString()}`;
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to AutoTrack Pro
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Advanced Vehicle Service Tracking & Management System
          </p>
          <div className="bg-white p-8 rounded-lg shadow-lg max-w-md mx-auto">
            <h2 className="text-xl font-semibold mb-4">Please Sign In</h2>
            <p className="text-gray-600">
              Access your dashboard to manage customers, orders, and inventory
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Top Navigation Bar */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo and Title */}
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  AutoTrack Pro
                </h1>
                <p className="text-xs text-gray-500">Advanced Tracking System</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center space-x-4">
              {/* Quick Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Quick search..."
                  value={quickSearchTerm}
                  onChange={(e) => setQuickSearchTerm(e.target.value)}
                  className="pl-10 w-64 bg-white/60 backdrop-blur-sm"
                />
              </div>

              {/* Customer Tracking Button */}
              <Button
                onClick={() => setShowTracking(true)}
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700"
              >
                <Target className="w-4 h-4 mr-2" />
                Track Customer
              </Button>

              {/* Notifications */}
              <div className="relative">
                <Button variant="outline" size="sm" className="relative">
                  <Bell className="w-4 h-4" />
                  {quickStats.alerts.length > 0 && (
                    <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center text-xs bg-red-500 text-white">
                      {quickStats.alerts.length}
                    </Badge>
                  )}
                </Button>
              </div>

              {/* User Info */}
              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{currentUser?.name}</p>
                  <p className="text-xs text-gray-500 capitalize">
                    {currentUser?.role?.replace('_', ' ')}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-medium text-sm">
                  {currentUser?.name?.charAt(0) || 'U'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats Bar */}
      <div className="bg-white/60 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="flex items-center space-x-3 p-3 rounded-lg bg-gradient-to-r from-green-100 to-green-50 border border-green-200">
              <DollarSign className="w-8 h-8 text-green-600" />
              <div>
                <p className="text-sm text-green-700 font-medium">Today's Revenue</p>
                <p className="text-lg font-bold text-green-800">{formatCurrency(quickStats.todayRevenue)}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 rounded-lg bg-gradient-to-r from-blue-100 to-blue-50 border border-blue-200">
              <ShoppingCart className="w-8 h-8 text-blue-600" />
              <div>
                <p className="text-sm text-blue-700 font-medium">Active Orders</p>
                <p className="text-lg font-bold text-blue-800">{quickStats.activeOrders}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 rounded-lg bg-gradient-to-r from-orange-100 to-orange-50 border border-orange-200">
              <Clipboard className="w-8 h-8 text-orange-600" />
              <div>
                <p className="text-sm text-orange-700 font-medium">Pending Jobs</p>
                <p className="text-lg font-bold text-orange-800">{quickStats.pendingJobs}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 rounded-lg bg-gradient-to-r from-purple-100 to-purple-50 border border-purple-200">
              <Users className="w-8 h-8 text-purple-600" />
              <div>
                <p className="text-sm text-purple-700 font-medium">Customer Visits</p>
                <p className="text-lg font-bold text-purple-800">{quickStats.customerVisits}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Alert Banner */}
      {quickStats.alerts.length > 0 && (
        <div className="bg-gradient-to-r from-red-50 to-orange-50 border-b border-red-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                <div>
                  <p className="text-sm font-medium text-red-800">
                    {quickStats.alerts.filter(a => a.priority === 'urgent').length} urgent alerts, {' '}
                    {quickStats.alerts.filter(a => a.priority === 'high').length} high priority alerts
                  </p>
                  <p className="text-xs text-red-600">
                    Click to view all alerts and take action
                  </p>
                </div>
              </div>
              <Button variant="outline" size="sm" className="border-red-200 text-red-700 hover:bg-red-50">
                <Eye className="w-4 h-4 mr-2" />
                View All
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Main Dashboard Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <AdvancedDashboard />
      </div>

      {/* Customer Tracking Modal */}
      <CustomerTrackingSystem
        isOpen={showTracking}
        onClose={() => setShowTracking(false)}
      />

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col space-y-3 z-50">
        <Button
          onClick={() => setShowTracking(true)}
          className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
          title="Track Customer"
        >
          <Target className="w-6 h-6" />
        </Button>
        
        <Button
          variant="outline"
          className="w-14 h-14 rounded-full bg-white shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
          title="Quick Actions"
        >
          <Activity className="w-6 h-6" />
        </Button>
      </div>

      {/* Bottom Navigation for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm border-t border-gray-200 lg:hidden z-40">
        <div className="grid grid-cols-5 gap-1 p-2">
          <Button variant="ghost" className="flex flex-col items-center p-2 h-auto">
            <Activity className="w-5 h-5 mb-1" />
            <span className="text-xs">Dashboard</span>
          </Button>
          <Button variant="ghost" className="flex flex-col items-center p-2 h-auto">
            <Users className="w-5 h-5 mb-1" />
            <span className="text-xs">Customers</span>
          </Button>
          <Button variant="ghost" className="flex flex-col items-center p-2 h-auto">
            <ShoppingCart className="w-5 h-5 mb-1" />
            <span className="text-xs">Orders</span>
          </Button>
          <Button variant="ghost" className="flex flex-col items-center p-2 h-auto">
            <Package className="w-5 h-5 mb-1" />
            <span className="text-xs">Inventory</span>
          </Button>
          <Button variant="ghost" className="flex flex-col items-center p-2 h-auto">
            <BarChart3 className="w-5 h-5 mb-1" />
            <span className="text-xs">Analytics</span>
          </Button>
        </div>
      </div>

      {/* Background Pattern */}
      <div className="fixed inset-0 z-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
                           radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%),
                           radial-gradient(circle at 40% 40%, rgba(120, 219, 255, 0.3) 0%, transparent 50%)`
        }}></div>
      </div>
    </div>
  );
};

export default Index;
