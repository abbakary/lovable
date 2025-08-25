import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import { CalendarIcon, Download, TrendingUp, TrendingDown, Users, DollarSign, Car, Wrench, Receipt, Calendar as CalendarLucide } from "lucide-react";
import { format } from "date-fns";
import { useApp } from "@/contexts/AppContext";

export default function ReportsPage() {
  const { orders, customers, invoices, stats } = useApp();
  const [dateRange, setDateRange] = useState<{ from: Date; to: Date }>({
    from: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
    to: new Date()
  });
  const [reportType, setReportType] = useState("overview");

  // Sample data for charts
  const revenueData = [
    { month: "Jan", revenue: 1200000, orders: 45 },
    { month: "Feb", revenue: 1500000, orders: 52 },
    { month: "Mar", revenue: 1800000, orders: 68 },
    { month: "Apr", revenue: 1350000, orders: 47 },
    { month: "May", revenue: 1900000, orders: 73 },
    { month: "Jun", revenue: 2100000, orders: 82 }
  ];

  const serviceTypeData = [
    { name: "Car Service", value: 45, color: "#0ea5e9" },
    { name: "Tire Sales", value: 30, color: "#10b981" },
    { name: "Consultation", value: 25, color: "#f59e0b" }
  ];

  const customerTypeData = [
    { type: "Personal", count: 180, percentage: 60 },
    { type: "Government", count: 60, percentage: 20 },
    { type: "NGO", count: 30, percentage: 10 },
    { type: "Private", count: 30, percentage: 10 }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Reports</h1>
          <p className="text-muted-foreground">Business insights and analytics</p>
        </div>
        <div className="flex items-center gap-4">
          <Select value={reportType} onValueChange={setReportType}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="overview">Overview</SelectItem>
              <SelectItem value="revenue">Revenue Analysis</SelectItem>
              <SelectItem value="customers">Customer Analysis</SelectItem>
              <SelectItem value="services">Service Analysis</SelectItem>
            </SelectContent>
          </Select>
          <Button className="bg-gradient-primary hover:bg-gradient-primary/90">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <DollarSign className="w-8 h-8 text-success" />
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-xl font-bold text-success">TSh {stats.revenue.month.toLocaleString()}</p>
                <div className="flex items-center gap-1 text-xs text-success">
                  <TrendingUp className="w-3 h-3" />
                  +12.5% from last month
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Receipt className="w-8 h-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Total Orders</p>
                <p className="text-xl font-bold">{orders.length}</p>
                <div className="flex items-center gap-1 text-xs text-success">
                  <TrendingUp className="w-3 h-3" />
                  +8.2% from last month
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Users className="w-8 h-8 text-blue-500" />
              <div>
                <p className="text-sm text-muted-foreground">Active Customers</p>
                <p className="text-xl font-bold">{stats.customers.total}</p>
                <div className="flex items-center gap-1 text-xs text-success">
                  <TrendingUp className="w-3 h-3" />
                  +{stats.customers.new} new this month
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Wrench className="w-8 h-8 text-orange-500" />
              <div>
                <p className="text-sm text-muted-foreground">Avg. Order Value</p>
                <p className="text-xl font-bold">TSh 85,000</p>
                <div className="flex items-center gap-1 text-xs text-destructive">
                  <TrendingDown className="w-3 h-3" />
                  -3.1% from last month
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
            <CardDescription>Monthly revenue and order count</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip 
                  formatter={(value, name) => [
                    name === 'revenue' ? `TSh ${value.toLocaleString()}` : value,
                    name === 'revenue' ? 'Revenue' : 'Orders'
                  ]}
                />
                <Bar dataKey="revenue" fill="#0ea5e9" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Service Type Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Service Distribution</CardTitle>
            <CardDescription>Breakdown by service type</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={serviceTypeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {serviceTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Customer Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>Customer Analysis</CardTitle>
          <CardDescription>Customer segmentation and behavior</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium mb-4">Customer Types</h3>
              <div className="space-y-3">
                {customerTypeData.map((item) => (
                  <div key={item.type} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-primary"></div>
                      <span className="text-sm">{item.type}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{item.count}</span>
                      <Badge variant="outline">{item.percentage}%</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-medium mb-4">Top Performing Metrics</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Customer Retention Rate</span>
                  <Badge className="bg-success text-white">87%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Average Service Time</span>
                  <Badge variant="outline">2.5 hours</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Customer Satisfaction</span>
                  <Badge className="bg-success text-white">94%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Repeat Customer Rate</span>
                  <Badge className="bg-primary text-white">73%</Badge>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity Summary</CardTitle>
          <CardDescription>Latest business activities and trends</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-medium mb-3 flex items-center gap-2">
                <Car className="w-4 h-4" />
                Recent Services
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Oil Changes</span>
                  <span className="font-medium">15</span>
                </div>
                <div className="flex justify-between">
                  <span>Brake Services</span>
                  <span className="font-medium">8</span>
                </div>
                <div className="flex justify-between">
                  <span>Tire Installations</span>
                  <span className="font-medium">12</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-medium mb-3 flex items-center gap-2">
                <CalendarLucide className="w-4 h-4" />
                This Week
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Completed Orders</span>
                  <span className="font-medium text-success">23</span>
                </div>
                <div className="flex justify-between">
                  <span>Pending Orders</span>
                  <span className="font-medium text-warning">7</span>
                </div>
                <div className="flex justify-between">
                  <span>New Customers</span>
                  <span className="font-medium text-primary">5</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-medium mb-3 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Performance
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Revenue Growth</span>
                  <span className="font-medium text-success">+12.5%</span>
                </div>
                <div className="flex justify-between">
                  <span>Order Volume</span>
                  <span className="font-medium text-success">+8.2%</span>
                </div>
                <div className="flex justify-between">
                  <span>Customer Growth</span>
                  <span className="font-medium text-primary">+15.3%</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}