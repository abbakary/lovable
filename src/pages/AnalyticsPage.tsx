import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AreaChart, Area, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { TrendingUp, TrendingDown, Users, Clock, DollarSign, Target, Calendar, BarChart3 } from "lucide-react";
import { useApp } from "@/contexts/AppContext";

export default function AnalyticsPage() {
  const { orders, customers, invoices, stats } = useApp();
  const [timeRange, setTimeRange] = useState("30d");

  // Sample analytics data
  const performanceData = [
    { date: "2024-01", revenue: 1200000, customers: 45, orders: 52, satisfaction: 92 },
    { date: "2024-02", revenue: 1500000, customers: 52, orders: 61, satisfaction: 94 },
    { date: "2024-03", revenue: 1800000, customers: 68, orders: 75, satisfaction: 89 },
    { date: "2024-04", revenue: 1350000, customers: 47, orders: 58, satisfaction: 91 },
    { date: "2024-05", revenue: 1900000, customers: 73, orders: 82, satisfaction: 96 },
    { date: "2024-06", revenue: 2100000, customers: 82, orders: 95, satisfaction: 93 }
  ];

  const serviceEfficiencyData = [
    { service: "Oil Change", avgTime: 45, target: 60, efficiency: 125 },
    { service: "Brake Service", avgTime: 120, target: 90, efficiency: 75 },
    { service: "Tire Change", avgTime: 30, target: 45, efficiency: 150 },
    { service: "Engine Diagnostic", avgTime: 90, target: 120, efficiency: 133 },
    { service: "Transmission", avgTime: 180, target: 150, efficiency: 83 }
  ];

  const customerSegmentData = [
    { segment: "VIP Customers", count: 25, revenue: 850000, avgOrder: 34000, color: "#0ea5e9" },
    { segment: "Regular Customers", count: 180, revenue: 2400000, avgOrder: 13333, color: "#10b981" },
    { segment: "New Customers", count: 95, revenue: 950000, avgOrder: 10000, color: "#f59e0b" },
    { segment: "Inactive", count: 45, revenue: 0, avgOrder: 0, color: "#ef4444" }
  ];

  const hourlyActivityData = [
    { hour: "08:00", orders: 5, revenue: 425000 },
    { hour: "09:00", orders: 12, revenue: 780000 },
    { hour: "10:00", orders: 18, revenue: 1200000 },
    { hour: "11:00", orders: 22, revenue: 1650000 },
    { hour: "12:00", orders: 15, revenue: 950000 },
    { hour: "13:00", orders: 8, revenue: 580000 },
    { hour: "14:00", orders: 20, revenue: 1400000 },
    { hour: "15:00", orders: 25, revenue: 1850000 },
    { hour: "16:00", orders: 19, revenue: 1250000 },
    { hour: "17:00", orders: 10, revenue: 720000 }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
          <p className="text-muted-foreground">Advanced business intelligence and insights</p>
        </div>
        <div className="flex items-center gap-4">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-success/10 rounded-lg">
                <TrendingUp className="w-6 h-6 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Revenue Growth</p>
                <p className="text-2xl font-bold text-success">+24.5%</p>
                <p className="text-xs text-muted-foreground">vs last period</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Customer Retention</p>
                <p className="text-2xl font-bold">87.3%</p>
                <p className="text-xs text-success">+3.2% improvement</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-warning/10 rounded-lg">
                <Clock className="w-6 h-6 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg Service Time</p>
                <p className="text-2xl font-bold">2.4h</p>
                <p className="text-xs text-success">-0.3h improvement</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <Target className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Satisfaction Score</p>
                <p className="text-2xl font-bold">94.2%</p>
                <p className="text-xs text-success">+1.8% increase</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Tabs */}
      <Tabs defaultValue="performance" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="customers">Customers</TabsTrigger>
          <TabsTrigger value="operations">Operations</TabsTrigger>
          <TabsTrigger value="forecasting">Forecasting</TabsTrigger>
        </TabsList>

        <TabsContent value="performance">
          <div className="grid gap-6">
            {/* Revenue Trend */}
            <Card>
              <CardHeader>
                <CardTitle>Revenue & Order Performance</CardTitle>
                <CardDescription>Track revenue growth and order volume over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <AreaChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip formatter={(value, name) => [
                      name === 'revenue' ? `TSh ${value.toLocaleString()}` : value,
                      name === 'revenue' ? 'Revenue' : name === 'orders' ? 'Orders' : 'Customers'
                    ]} />
                    <Area type="monotone" dataKey="revenue" stackId="1" stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.3} />
                    <Area type="monotone" dataKey="orders" stackId="2" stroke="#10b981" fill="#10b981" fillOpacity={0.3} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Daily Activity Heatmap */}
            <Card>
              <CardHeader>
                <CardTitle>Hourly Business Activity</CardTitle>
                <CardDescription>Peak hours and revenue distribution throughout the day</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={hourlyActivityData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="hour" />
                    <YAxis />
                    <Tooltip formatter={(value, name) => [
                      name === 'revenue' ? `TSh ${value.toLocaleString()}` : value,
                      name === 'revenue' ? 'Revenue' : 'Orders'
                    ]} />
                    <Bar dataKey="orders" fill="#0ea5e9" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="customers">
          <div className="grid gap-6">
            {/* Customer Segmentation */}
            <Card>
              <CardHeader>
                <CardTitle>Customer Segmentation Analysis</CardTitle>
                <CardDescription>Revenue and behavior patterns by customer segment</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <ResponsiveContainer width="100%" height={250}>
                      <PieChart>
                        <Pie
                          data={customerSegmentData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ segment, count }) => `${segment}: ${count}`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="count"
                        >
                          {customerSegmentData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-4">
                    {customerSegmentData.map((segment) => (
                      <div key={segment.segment} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-4 h-4 rounded-full" style={{ backgroundColor: segment.color }}></div>
                          <div>
                            <p className="font-medium">{segment.segment}</p>
                            <p className="text-sm text-muted-foreground">{segment.count} customers</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">TSh {segment.revenue.toLocaleString()}</p>
                          <p className="text-sm text-muted-foreground">Avg: TSh {segment.avgOrder.toLocaleString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Customer Satisfaction Trend */}
            <Card>
              <CardHeader>
                <CardTitle>Customer Satisfaction Trend</CardTitle>
                <CardDescription>Monthly satisfaction scores and feedback analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis domain={[80, 100]} />
                    <Tooltip formatter={(value) => [`${value}%`, 'Satisfaction Score']} />
                    <Line type="monotone" dataKey="satisfaction" stroke="#10b981" strokeWidth={3} dot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="operations">
          <div className="grid gap-6">
            {/* Service Efficiency */}
            <Card>
              <CardHeader>
                <CardTitle>Service Efficiency Metrics</CardTitle>
                <CardDescription>Average service times vs targets and efficiency ratings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {serviceEfficiencyData.map((service) => (
                    <div key={service.service} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <h3 className="font-medium">{service.service}</h3>
                        <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                          <span>Avg: {service.avgTime}min</span>
                          <span>Target: {service.target}min</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-24 bg-muted rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${service.efficiency >= 100 ? 'bg-success' : service.efficiency >= 80 ? 'bg-warning' : 'bg-destructive'}`}
                            style={{ width: `${Math.min(service.efficiency, 100)}%` }}
                          ></div>
                        </div>
                        <Badge 
                          className={`${service.efficiency >= 100 ? 'bg-success' : service.efficiency >= 80 ? 'bg-warning' : 'bg-destructive'} text-white`}
                        >
                          {service.efficiency}%
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Resource Utilization */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <BarChart3 className="w-8 h-8 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Technician Utilization</p>
                      <p className="text-2xl font-bold">82%</p>
                      <p className="text-xs text-success">Optimal range</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-8 h-8 text-warning" />
                    <div>
                      <p className="text-sm text-muted-foreground">Schedule Efficiency</p>
                      <p className="text-2xl font-bold">76%</p>
                      <p className="text-xs text-warning">Needs improvement</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <Target className="w-8 h-8 text-success" />
                    <div>
                      <p className="text-sm text-muted-foreground">Quality Score</p>
                      <p className="text-2xl font-bold">94%</p>
                      <p className="text-xs text-success">Excellent</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="forecasting">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Revenue Forecasting</CardTitle>
                <CardDescription>Predicted revenue trends based on historical data</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-4 border rounded-lg">
                    <p className="text-sm text-muted-foreground">Next Month Forecast</p>
                    <p className="text-2xl font-bold text-success">TSh 2.3M</p>
                    <p className="text-xs text-success">+9.5% growth</p>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <p className="text-sm text-muted-foreground">Quarter Forecast</p>
                    <p className="text-2xl font-bold text-primary">TSh 6.8M</p>
                    <p className="text-xs text-success">+12.3% growth</p>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <p className="text-sm text-muted-foreground">Confidence Level</p>
                    <p className="text-2xl font-bold">87%</p>
                    <p className="text-xs text-muted-foreground">High confidence</p>
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`TSh ${value.toLocaleString()}`, 'Revenue']} />
                    <Area type="monotone" dataKey="revenue" stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.3} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Insights and Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle>AI-Powered Insights</CardTitle>
                <CardDescription>Actionable recommendations based on data analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 border-l-4 border-success bg-success/5 rounded">
                    <h3 className="font-medium text-success">Revenue Opportunity</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Peak hours (10-11 AM and 2-3 PM) show 40% higher revenue. Consider adding more staff during these times.
                    </p>
                  </div>
                  <div className="p-4 border-l-4 border-warning bg-warning/5 rounded">
                    <h3 className="font-medium text-warning">Efficiency Alert</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Brake service times are 33% above target. Review processes or provide additional training.
                    </p>
                  </div>
                  <div className="p-4 border-l-4 border-primary bg-primary/5 rounded">
                    <h3 className="font-medium text-primary">Customer Insight</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      VIP customers generate 35% of revenue with only 7% of the customer base. Consider expanding VIP program.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}