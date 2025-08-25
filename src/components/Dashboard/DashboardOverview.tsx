import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  TrendingUp, 
  Users, 
  ShoppingCart, 
  DollarSign, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Plus,
  Search,
  Filter
} from "lucide-react";
import { useApp } from "@/contexts/AppContext";

const StatCard = ({ 
  title, 
  value, 
  change, 
  icon: Icon, 
  trend = "up",
  className = "" 
}: {
  title: string;
  value: string | number;
  change: string;
  icon: any;
  trend?: "up" | "down" | "neutral";
  className?: string;
}) => (
  <Card className={`stat-card ${className}`}>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium text-muted-foreground">
        {title}
      </CardTitle>
      <Icon className="h-5 w-5 text-primary" />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold text-foreground mb-1">{value}</div>
      <p className={`text-xs flex items-center ${
        trend === "up" ? "text-success" : 
        trend === "down" ? "text-destructive" : 
        "text-muted-foreground"
      }`}>
        {trend === "up" && <TrendingUp className="w-3 h-3 mr-1" />}
        {change}
      </p>
    </CardContent>
  </Card>
);

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('sw-TZ', {
    style: 'currency',
    currency: 'TZS',
    minimumFractionDigits: 0,
  }).format(amount);
};

export const DashboardOverview = () => {
  const { stats, orders, customers } = useApp();

  const recentOrders = orders.slice(0, 5);
  const recentCustomers = customers.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard Overview</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's what's happening with your service center today.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button size="sm" className="bg-gradient-primary border-0">
            <Plus className="w-4 h-4 mr-2" />
            Quick Order
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Today's Orders"
          value={stats.todayOrders}
          change="+12% from yesterday"
          icon={ShoppingCart}
          trend="up"
        />
        <StatCard
          title="Pending Services"
          value={stats.pendingServices}
          change={`${stats.pendingServices} in queue`}
          icon={Clock}
          trend="neutral"
        />
        <StatCard
          title="Completed Today"
          value={stats.completedToday}
          change="+8% from yesterday"
          icon={CheckCircle}
          trend="up"
        />
        <StatCard
          title="Today's Revenue"
          value={formatCurrency(stats.revenue.today)}
          change="+15% from yesterday"
          icon={DollarSign}
          trend="up"
        />
      </div>

      {/* Revenue Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="dashboard-card lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Revenue Overview
              <Badge variant="outline">TSH</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 rounded-lg bg-gradient-primary/10">
                <p className="text-sm text-muted-foreground">Today</p>
                <p className="text-xl font-bold text-primary">
                  {formatCurrency(stats.revenue.today)}
                </p>
              </div>
              <div className="text-center p-4 rounded-lg bg-accent/10">
                <p className="text-sm text-muted-foreground">This Week</p>
                <p className="text-xl font-bold text-accent">
                  {formatCurrency(stats.revenue.week)}
                </p>
              </div>
              <div className="text-center p-4 rounded-lg bg-secondary/50">
                <p className="text-sm text-muted-foreground">This Month</p>
                <p className="text-xl font-bold">
                  {formatCurrency(stats.revenue.month)}
                </p>
              </div>
              <div className="text-center p-4 rounded-lg bg-success/10">
                <p className="text-sm text-muted-foreground">This Year</p>
                <p className="text-xl font-bold text-success">
                  {formatCurrency(stats.revenue.year)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Users className="w-5 h-5 mr-2 text-primary" />
              Customer Stats
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Total Customers</span>
              <span className="font-bold text-lg">{stats.customers.total}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">New This Month</span>
              <Badge className="bg-success/10 text-success">+{stats.customers.new}</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Returning</span>
              <Badge variant="outline">{stats.customers.returning}</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="dashboard-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Orders</CardTitle>
            <Button variant="ghost" size="sm">
              <Search className="w-4 h-4 mr-2" />
              View All
            </Button>
          </CardHeader>
          <CardContent>
            {recentOrders.length > 0 ? (
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-3 rounded-lg border border-border/50 hover:bg-accent/20 transition-colors">
                    <div className="flex-1">
                      <p className="font-medium">Order #{order.id.slice(-6)}</p>
                      <p className="text-sm text-muted-foreground">
                        {order.type.replace('_', ' ').toUpperCase()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{formatCurrency(order.totalAmount)}</p>
                      <Badge className={`status-${order.status.replace('_', '-')}`}>
                        {order.status.replace('_', ' ')}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <AlertCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p>No recent orders</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="dashboard-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Customers</CardTitle>
            <Button variant="ghost" size="sm">
              <Search className="w-4 h-4 mr-2" />
              View All
            </Button>
          </CardHeader>
          <CardContent>
            {recentCustomers.length > 0 ? (
              <div className="space-y-4">
                {recentCustomers.map((customer) => (
                  <div key={customer.id} className="flex items-center justify-between p-3 rounded-lg border border-border/50 hover:bg-accent/20 transition-colors">
                    <div className="flex-1">
                      <p className="font-medium">{customer.name}</p>
                      <p className="text-sm text-muted-foreground capitalize">
                        {customer.type} • {customer.phone}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">
                        {customer.totalOrders} orders
                      </p>
                      <p className="font-medium text-sm">
                        {formatCurrency(customer.totalSpent)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Users className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p>No customers yet</p>
                <Button variant="outline" size="sm" className="mt-2">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Customer
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};