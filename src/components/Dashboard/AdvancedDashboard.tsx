import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Users, 
  ShoppingCart, 
  Clipboard, 
  FileText, 
  Package, 
  Clock, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Search,
  Filter,
  Plus,
  Eye,
  Edit,
  Activity,
  Calendar,
  DollarSign,
  Timer,
  User,
  Car,
  Wrench,
  Phone,
  Mail,
  MapPin,
  Building2,
  Bell,
  BarChart3,
  PieChart,
  Target,
  Zap
} from "lucide-react";
import { useAuth, usePermissions } from "@/contexts/AuthContext";
import { DashboardStats, Customer, Order, JobCard, Invoice, Visit, CustomerTrackingInfo } from "@/types";

interface AdvancedDashboardProps {
  className?: string;
}

const AdvancedDashboard: React.FC<AdvancedDashboardProps> = ({ className }) => {
  const { currentUser } = useAuth();
  const { isAdmin, isOfficeManager } = usePermissions();
  
  // Dashboard State
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [trackingInfo, setTrackingInfo] = useState<CustomerTrackingInfo | null>(null);
  const [showTrackingModal, setShowTrackingModal] = useState(false);
  
  // Mock data - replace with real API calls
  const [stats, setStats] = useState<DashboardStats>({
    today: {
      orders: 15,
      visits: 28,
      completedServices: 12,
      revenue: 2450000,
      pendingOrders: 8,
      activeJobCards: 6,
      newCustomers: 4,
    },
    week: {
      orders: 89,
      revenue: 15670000,
      averageOrderValue: 176180,
      completionRate: 95.5,
      customerSatisfaction: 4.6,
    },
    month: {
      orders: 342,
      revenue: 58900000,
      newCustomers: 67,
      repeatCustomers: 156,
      topServices: [
        { service: 'tire_service', count: 125, revenue: 25000000 },
        { service: 'car_service', count: 98, revenue: 18500000 },
        { service: 'oil_change', count: 89, revenue: 8900000 },
      ],
    },
    year: {
      revenue: 685000000,
      orders: 3890,
      customers: 1247,
      growth: 28.5,
    },
    customers: {
      total: 1247,
      new: 67,
      returning: 156,
      byType: {
        government: 45,
        ngo: 32,
        private: 234,
        personal: 789,
        bodaboda: 147,
      },
      loyaltyDistribution: {
        new: 67,
        regular: 423,
        loyal: 567,
        vip: 190,
      },
    },
    inventory: {
      totalItems: 1567,
      lowStockItems: 23,
      outOfStockItems: 5,
      totalValue: 45670000,
      topSellingItems: [
        { itemId: '1', name: 'Michelin 195/65R15', quantitySold: 145, revenue: 18900000 },
        { itemId: '2', name: 'Engine Oil 5W-30', quantitySold: 234, revenue: 7020000 },
        { itemId: '3', name: 'Brake Pads Set', quantitySold: 89, revenue: 4450000 },
      ],
    },
    operations: {
      averageServiceTime: 125,
      onTimeCompletion: 92.3,
      qualityScore: 4.7,
      pendingJobCards: 15,
      overdueOrders: 3,
    },
  });

  const recentActivities = [
    { id: '1', type: 'order', description: 'New tire service order from John Mwalimu', time: '5 min ago', priority: 'high' },
    { id: '2', type: 'completion', description: 'Job Card #JC-2024-0156 completed by technician', time: '12 min ago', priority: 'medium' },
    { id: '3', type: 'customer', description: 'New customer registration: Dar Express Ltd', time: '18 min ago', priority: 'low' },
    { id: '4', type: 'invoice', description: 'Invoice #INV-2024-0234 automatically generated', time: '25 min ago', priority: 'medium' },
    { id: '5', type: 'alert', description: 'Low stock alert: Brake fluid below minimum level', time: '32 min ago', priority: 'high' },
  ];

  const pendingTasks = [
    { id: '1', task: 'Review overdue orders', count: 3, priority: 'urgent', icon: AlertTriangle },
    { id: '2', task: 'Quality check pending', count: 5, priority: 'high', icon: CheckCircle },
    { id: '3', task: 'Customer callbacks', count: 8, priority: 'medium', icon: Phone },
    { id: '4', task: 'Inventory restock', count: 12, priority: 'low', icon: Package },
  ];

  // Quick Actions for different user roles
  const getQuickActions = () => {
    const baseActions = [
      { id: 'new-customer', label: 'Register Customer', icon: Users, color: 'bg-blue-500', action: () => {} },
      { id: 'new-visit', label: 'Check-in Customer', icon: Clock, color: 'bg-green-500', action: () => {} },
      { id: 'search-customer', label: 'Search Customer', icon: Search, color: 'bg-purple-500', action: () => {} },
    ];

    if (isAdmin) {
      return [
        ...baseActions,
        { id: 'inventory', label: 'Manage Inventory', icon: Package, color: 'bg-orange-500', action: () => {} },
        { id: 'reports', label: 'View Reports', icon: BarChart3, color: 'bg-red-500', action: () => {} },
        { id: 'settings', label: 'System Settings', icon: Wrench, color: 'bg-gray-500', action: () => {} },
      ];
    }

    return [
      ...baseActions,
      { id: 'orders', label: 'View Orders', icon: ShoppingCart, color: 'bg-indigo-500', action: () => {} },
      { id: 'job-cards', label: 'Job Cards', icon: Clipboard, color: 'bg-teal-500', action: () => {} },
    ];
  };

  const formatCurrency = (amount: number) => {
    return `TSh ${amount.toLocaleString()}`;
  };

  const getStatusColor = (status: string, type: 'order' | 'jobcard' | 'invoice' = 'order') => {
    const colors = {
      order: {
        created: 'bg-blue-100 text-blue-800',
        assigned: 'bg-yellow-100 text-yellow-800',
        in_progress: 'bg-orange-100 text-orange-800',
        completed: 'bg-green-100 text-green-800',
        cancelled: 'bg-red-100 text-red-800',
      },
      jobcard: {
        created: 'bg-gray-100 text-gray-800',
        assigned: 'bg-blue-100 text-blue-800',
        started: 'bg-yellow-100 text-yellow-800',
        in_progress: 'bg-orange-100 text-orange-800',
        completed: 'bg-green-100 text-green-800',
        on_hold: 'bg-red-100 text-red-800',
      },
      invoice: {
        draft: 'bg-gray-100 text-gray-800',
        generated: 'bg-blue-100 text-blue-800',
        sent: 'bg-yellow-100 text-yellow-800',
        paid: 'bg-green-100 text-green-800',
        overdue: 'bg-red-100 text-red-800',
      },
    };
    return colors[type][status] || 'bg-gray-100 text-gray-800';
  };

  const handleCustomerTracking = (customerId: string) => {
    // Mock function - replace with real API call
    setShowTrackingModal(true);
    // Fetch comprehensive customer tracking info
  };

  return (
    <div className={`space-y-6 p-6 bg-gradient-to-br from-slate-50 to-blue-50 min-h-screen ${className}`}>
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Advanced Tracking Dashboard
          </h1>
          <p className="text-lg text-muted-foreground mt-2">
            Complete vehicle service management and tracking system
          </p>
          <div className="flex items-center gap-4 mt-2">
            <Badge variant="outline" className="px-3 py-1">
              <User className="w-4 h-4 mr-2" />
              {currentUser?.name} ({currentUser?.role?.replace('_', ' ')})
            </Badge>
            <Badge variant="outline" className="px-3 py-1">
              <Calendar className="w-4 h-4 mr-2" />
              {new Date().toLocaleDateString('en-GB', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </Badge>
          </div>
        </div>
        
        {/* Quick Search */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Quick search customers, orders..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-80 bg-white/80 backdrop-blur-sm"
            />
          </div>
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
        </div>
      </div>

      {/* Today's Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-white border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Today's Revenue</p>
                <p className="text-3xl font-bold text-foreground">{formatCurrency(stats.today.revenue)}</p>
                <p className="text-muted-foreground text-xs mt-2">↗ +15% from yesterday</p>
              </div>
              <DollarSign className="w-12 h-12 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Active Orders</p>
                <p className="text-3xl font-bold text-foreground">{stats.today.orders}</p>
                <p className="text-muted-foreground text-xs mt-2">{stats.today.pendingOrders} pending</p>
              </div>
              <ShoppingCart className="w-12 h-12 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Job Cards</p>
                <p className="text-3xl font-bold text-foreground">{stats.today.activeJobCards}</p>
                <p className="text-muted-foreground text-xs mt-2">{stats.operations.pendingJobCards} pending</p>
              </div>
              <Clipboard className="w-12 h-12 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Customer Visits</p>
                <p className="text-3xl font-bold text-foreground">{stats.today.visits}</p>
                <p className="text-muted-foreground text-xs mt-2">{stats.today.newCustomers} new customers</p>
              </div>
              <Users className="w-12 h-12 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="shadow-lg bg-white border border-gray-200">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Zap className="w-5 h-5 mr-2 text-yellow-500" />
            Quick Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {getQuickActions().map((action) => {
              const Icon = action.icon;
              return (
                <Button
                  key={action.id}
                  variant="outline"
                  className={`h-20 flex flex-col items-center justify-center p-4 hover:scale-105 transition-all duration-200 ${action.color} hover:text-white border-2`}
                  onClick={action.action}
                >
                  <Icon className="w-6 h-6 mb-2" />
                  <span className="text-xs font-medium text-center">{action.label}</span>
                </Button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Main Dashboard Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-6 bg-white/80 backdrop-blur-sm shadow-md">
          <TabsTrigger value="overview" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">
            <Activity className="w-4 h-4 mr-2" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="orders" className="data-[state=active]:bg-green-500 data-[state=active]:text-white">
            <ShoppingCart className="w-4 h-4 mr-2" />
            Orders
          </TabsTrigger>
          <TabsTrigger value="jobcards" className="data-[state=active]:bg-orange-500 data-[state=active]:text-white">
            <Clipboard className="w-4 h-4 mr-2" />
            Job Cards
          </TabsTrigger>
          <TabsTrigger value="customers" className="data-[state=active]:bg-purple-500 data-[state=active]:text-white">
            <Users className="w-4 h-4 mr-2" />
            Customers
          </TabsTrigger>
          <TabsTrigger value="inventory" className="data-[state=active]:bg-indigo-500 data-[state=active]:text-white">
            <Package className="w-4 h-4 mr-2" />
            Inventory
          </TabsTrigger>
          <TabsTrigger value="analytics" className="data-[state=active]:bg-red-500 data-[state=active]:text-white">
            <BarChart3 className="w-4 h-4 mr-2" />
            Analytics
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab Content */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Activities */}
            <Card className="lg:col-span-2 shadow-lg bg-white border border-gray-200">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Activity className="w-5 h-5 mr-2 text-blue-500" />
                    Recent Activities
                  </div>
                  <Button variant="ghost" size="sm">
                    <Eye className="w-4 h-4 mr-2" />
                    View All
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full ${
                          activity.priority === 'high' ? 'bg-red-500' :
                          activity.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                        }`} />
                        <div>
                          <p className="font-medium text-sm">{activity.description}</p>
                          <p className="text-xs text-muted-foreground">{activity.time}</p>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {activity.type}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Pending Tasks */}
            <Card className="shadow-lg bg-white border border-gray-200">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bell className="w-5 h-5 mr-2 text-yellow-500" />
                  Pending Tasks
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {pendingTasks.map((task) => {
                    const Icon = task.icon;
                    return (
                      <div key={task.id} className="flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer">
                        <div className="flex items-center space-x-3">
                          <Icon className={`w-5 h-5 ${
                            task.priority === 'urgent' ? 'text-red-500' :
                            task.priority === 'high' ? 'text-orange-500' :
                            task.priority === 'medium' ? 'text-yellow-500' : 'text-green-500'
                          }`} />
                          <div>
                            <p className="font-medium text-sm">{task.task}</p>
                            <Badge variant="outline" className="text-xs mt-1">
                              {task.priority}
                            </Badge>
                          </div>
                        </div>
                        <Badge className="bg-blue-100 text-blue-800">
                          {task.count}
                        </Badge>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Performance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="shadow-md bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Average Service Time</p>
                    <p className="text-2xl font-bold">{stats.operations.averageServiceTime} min</p>
                  </div>
                  <Timer className="w-8 h-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-md bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">On-Time Completion</p>
                    <p className="text-2xl font-bold">{stats.operations.onTimeCompletion}%</p>
                  </div>
                  <Target className="w-8 h-8 text-green-500" />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-md bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Quality Score</p>
                    <p className="text-2xl font-bold">{stats.operations.qualityScore}/5.0</p>
                  </div>
                  <CheckCircle className="w-8 h-8 text-purple-500" />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-md bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Customer Satisfaction</p>
                    <p className="text-2xl font-bold">{stats.week.customerSatisfaction}/5.0</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-orange-500" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Other tabs content will be added in subsequent components */}
        <TabsContent value="orders">
          <Card className="shadow-lg bg-white border border-gray-200">
            <CardHeader>
              <CardTitle>Orders Management</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Orders management content will be implemented here.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="jobcards">
          <Card className="shadow-lg bg-white border border-gray-200">
            <CardHeader>
              <CardTitle>Job Cards Management</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Job cards management content will be implemented here.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="customers">
          <Card className="shadow-lg bg-white border border-gray-200">
            <CardHeader>
              <CardTitle>Customer Management</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Customer management content will be implemented here.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="inventory">
          <Card className="shadow-lg bg-white border border-gray-200">
            <CardHeader>
              <CardTitle>Inventory Management</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Inventory management content will be implemented here.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics">
          <Card className="shadow-lg bg-white border border-gray-200">
            <CardHeader>
              <CardTitle>Advanced Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Analytics and reporting content will be implemented here.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdvancedDashboard;
