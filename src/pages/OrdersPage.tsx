import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Search, Filter, Eye, Edit, Clock, Car, Wrench, User, Phone, Clipboard } from "lucide-react";
import { useOrderStore } from "@/hooks/useOrderStore";
import { useCustomerStore } from "@/hooks/useCustomerStore";
import { Order, OrderStatus, ServiceCategory } from "@/types";

export default function OrdersPage() {
  const { orders, getStats } = useOrderStore();
  const { customers } = useCustomerStore();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "all">("all");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const stats = getStats();

  const filteredOrders = orders.filter(order => {
    const customer = customers.find(c => c.id === order.customerId);
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer?.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer?.lastName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case "created": return "bg-blue-100 text-blue-800";
      case "assigned": return "bg-yellow-100 text-yellow-800";
      case "in_progress": return "bg-orange-100 text-orange-800";
      case "quality_check": return "bg-purple-100 text-purple-800";
      case "completed": return "bg-green-100 text-green-800";
      case "delivered": return "bg-green-200 text-green-900";
      case "cancelled": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getServiceIcon = (serviceType: ServiceCategory) => {
    switch (serviceType) {
      case "car_service": return <Car className="w-4 h-4" />;
      case "tire_service": return <Wrench className="w-4 h-4" />;
      case "oil_change": return <Wrench className="w-4 h-4" />;
      case "brake_service": return <Wrench className="w-4 h-4" />;
      case "battery_service": return <Wrench className="w-4 h-4" />;
      case "consultation": return <Eye className="w-4 h-4" />;
      default: return <Car className="w-4 h-4" />;
    }
  };

  const formatCurrency = (amount: number) => {
    return `TSh ${amount.toLocaleString()}`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Orders Management</h1>
          <p className="text-muted-foreground">Track and manage service orders with comprehensive details</p>
        </div>
        <Button className="bg-gradient-primary hover:bg-gradient-primary/90">
          <Plus className="w-4 h-4 mr-2" />
          New Order
        </Button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-white border border-gray-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Total Orders</p>
                <p className="text-2xl font-bold text-foreground">{stats.total}</p>
              </div>
              <Clipboard className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border border-gray-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Completed</p>
                <p className="text-2xl font-bold text-foreground">{stats.completed}</p>
              </div>
              <Car className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border border-gray-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">In Progress</p>
                <p className="text-2xl font-bold text-foreground">{stats.inProgress}</p>
              </div>
              <Clock className="w-8 h-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border border-gray-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Total Revenue</p>
                <p className="text-xl font-bold text-foreground">{formatCurrency(stats.totalRevenue)}</p>
              </div>
              <Wrench className="w-8 h-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search orders..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={(value: OrderStatus | "all") => setStatusFilter(value)}>
              <SelectTrigger className="w-48">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="in_progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Orders List */}
      <div className="grid gap-4">
        {filteredOrders.map((order) => {
          const customer = customers.find(c => c.id === order.customerId);
          return (
            <Card key={order.id} className="hover:shadow-lg transition-all duration-200 bg-white border border-gray-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {getServiceIcon(order.type)}
                    <div>
                      <CardTitle className="text-lg">{order.orderNumber}</CardTitle>
                      <CardDescription className="flex items-center gap-2">
                        <User className="w-3 h-3" />
                        {customer?.firstName} {customer?.lastName} •
                        <Phone className="w-3 h-3 ml-1" />
                        {customer?.phone}
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getStatusColor(order.status)}>
                      {order.status.replace('_', ' ')}
                    </Badge>
                    <Badge variant="outline" className={
                      order.priority === "high" || order.priority === "urgent" || order.priority === "emergency" ? "border-red-500 text-red-700" :
                      order.priority === "medium" ? "border-orange-500 text-orange-700" :
                      "border-gray-500 text-gray-700"
                    }>
                      {order.priority}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Order Details */}
                  <div>
                    <h4 className="font-semibold text-sm text-muted-foreground mb-2">Service Details</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Service Type</p>
                        <p className="font-medium">{order.type.replace('_', ' ').toUpperCase()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Title</p>
                        <p className="font-medium">{order.title}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Total Amount</p>
                        <p className="font-bold text-lg">{formatCurrency(order.totalAmount)}</p>
                      </div>
                    </div>
                    {order.description && (
                      <div className="mt-3">
                        <p className="text-sm text-muted-foreground">Description</p>
                        <p className="text-sm">{order.description}</p>
                      </div>
                    )}
                  </div>

                  {/* Vehicle Information */}
                  {order.vehicleInfo && (
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm font-semibold text-muted-foreground mb-2">Vehicle Information</p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                        <span><strong>Make:</strong> {order.vehicleInfo.make}</span>
                        <span><strong>Model:</strong> {order.vehicleInfo.model}</span>
                        <span><strong>Year:</strong> {order.vehicleInfo.year}</span>
                        <span><strong>Plate:</strong> {order.vehicleInfo.plateNumber}</span>
                        <span><strong>Mileage:</strong> {order.vehicleInfo.mileage?.toLocaleString()} km</span>
                        <span><strong>Fuel:</strong> {order.vehicleInfo.fuelType}</span>
                      </div>
                    </div>
                  )}

                  {/* Assignment & Time Tracking */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {order.assignedTechnician && (
                      <div>
                        <p className="text-sm text-muted-foreground">Assigned Technician</p>
                        <p className="font-medium">{order.assignedTechnician.name}</p>
                        <p className="text-xs text-muted-foreground">
                          Skills: {order.assignedTechnician.skills.join(', ')}
                        </p>
                      </div>
                    )}
                    <div>
                      <p className="text-sm text-muted-foreground">Created</p>
                      <p className="font-medium flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {order.createdAt.toLocaleDateString()} {order.createdAt.toLocaleTimeString()}
                      </p>
                    </div>
                    {order.estimatedCompletion && (
                      <div>
                        <p className="text-sm text-muted-foreground">Estimated Completion</p>
                        <p className="font-medium">
                          {order.estimatedCompletion.toLocaleDateString()} {order.estimatedCompletion.toLocaleTimeString()}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Payment Status */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Payment Status</p>
                        <Badge className={
                          order.paymentStatus === 'paid' ? 'bg-green-100 text-green-800' :
                          order.paymentStatus === 'partial' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }>
                          {order.paymentStatus}
                        </Badge>
                      </div>
                      {order.paidAmount !== undefined && (
                        <div>
                          <p className="text-sm text-muted-foreground">Paid Amount</p>
                          <p className="font-medium">{formatCurrency(order.paidAmount)}</p>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-1" />
                        View Details
                      </Button>
                      {order.jobCardId && (
                        <Button variant="outline" size="sm">
                          <Clipboard className="w-4 h-4 mr-1" />
                          Job Card
                        </Button>
                      )}
                      {order.invoiceId && (
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4 mr-1" />
                          Invoice
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredOrders.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <Car className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">No orders found</h3>
            <p className="text-muted-foreground">Start by creating your first order</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
