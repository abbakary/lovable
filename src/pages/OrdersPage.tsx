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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Orders & Jobs</h1>
          <p className="text-muted-foreground">Manage service orders and job assignments</p>
        </div>
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-primary hover:bg-gradient-primary/90">
              <Plus className="w-4 h-4 mr-2" />
              New Order
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Order</DialogTitle>
              <DialogDescription>
                Create a new service order for a customer
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="customer">Customer</Label>
                  <Select value={newOrder.customerId} onValueChange={(value) => setNewOrder({...newOrder, customerId: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select customer" />
                    </SelectTrigger>
                    <SelectContent>
                      {customers.map((customer) => (
                        <SelectItem key={customer.id} value={customer.id}>
                          {customer.name} - {customer.phone}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="serviceType">Service Type</Label>
                  <Select value={newOrder.serviceType} onValueChange={(value: ServiceType) => setNewOrder({...newOrder, serviceType: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="car_service">Car Service</SelectItem>
                      <SelectItem value="tire_sales">Tire Sales</SelectItem>
                      <SelectItem value="consultation">Consultation</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              {newOrder.serviceType === "car_service" && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="make">Vehicle Make</Label>
                    <Input
                      value={newOrder.vehicleInfo.make}
                      onChange={(e) => setNewOrder({
                        ...newOrder,
                        vehicleInfo: {...newOrder.vehicleInfo, make: e.target.value}
                      })}
                      placeholder="Toyota, Honda, etc."
                    />
                  </div>
                  <div>
                    <Label htmlFor="model">Vehicle Model</Label>
                    <Input
                      value={newOrder.vehicleInfo.model}
                      onChange={(e) => setNewOrder({
                        ...newOrder,
                        vehicleInfo: {...newOrder.vehicleInfo, model: e.target.value}
                      })}
                      placeholder="Camry, Civic, etc."
                    />
                  </div>
                  <div>
                    <Label htmlFor="plateNumber">Plate Number</Label>
                    <Input
                      value={newOrder.vehicleInfo.plateNumber}
                      onChange={(e) => setNewOrder({
                        ...newOrder,
                        vehicleInfo: {...newOrder.vehicleInfo, plateNumber: e.target.value}
                      })}
                      placeholder="T123ABC"
                    />
                  </div>
                  <div>
                    <Label htmlFor="mileage">Mileage</Label>
                    <Input
                      type="number"
                      value={newOrder.vehicleInfo.mileage}
                      onChange={(e) => setNewOrder({
                        ...newOrder,
                        vehicleInfo: {...newOrder.vehicleInfo, mileage: parseInt(e.target.value) || 0}
                      })}
                      placeholder="50000"
                    />
                  </div>
                </div>
              )}

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  value={newOrder.description}
                  onChange={(e) => setNewOrder({...newOrder, description: e.target.value})}
                  placeholder="Describe the service required..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="estimatedCost">Estimated Cost (TSh)</Label>
                  <Input
                    type="number"
                    value={newOrder.estimatedCost}
                    onChange={(e) => setNewOrder({...newOrder, estimatedCost: parseInt(e.target.value) || 0})}
                    placeholder="50000"
                  />
                </div>
                <div>
                  <Label htmlFor="priority">Priority</Label>
                  <Select value={newOrder.priority} onValueChange={(value: "low" | "medium" | "high") => setNewOrder({...newOrder, priority: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateOrder} className="bg-gradient-primary hover:bg-gradient-primary/90">
                Create Order
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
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
            <Card key={order.id} className="hover:shadow-elegant transition-all duration-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {getServiceIcon(order.serviceType)}
                    <div>
                      <CardTitle className="text-lg">Order #{order.id.slice(-6).toUpperCase()}</CardTitle>
                      <CardDescription>
                        {customer?.name} • {order.serviceType.replace('_', ' ').toUpperCase()}
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getStatusColor(order.status)}>
                      {order.status.replace('_', ' ')}
                    </Badge>
                    <Badge variant="outline" className={
                      order.priority === "high" ? "border-destructive text-destructive" :
                      order.priority === "medium" ? "border-warning text-warning" :
                      "border-muted-foreground text-muted-foreground"
                    }>
                      {order.priority}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Description</p>
                    <p className="font-medium">{order.description}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Estimated Cost</p>
                    <p className="font-medium">TSh {order.estimatedCost.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Created</p>
                    <p className="font-medium flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {order.createdAt.toLocaleDateString()}
                    </p>
                  </div>
                </div>
                {order.vehicleInfo && (
                  <div className="mt-4 p-3 bg-muted/30 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-2">Vehicle Information</p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                      <span><strong>Make:</strong> {order.vehicleInfo.make}</span>
                      <span><strong>Model:</strong> {order.vehicleInfo.model}</span>
                      <span><strong>Plate:</strong> {order.vehicleInfo.plateNumber}</span>
                      <span><strong>Mileage:</strong> {order.vehicleInfo.mileage.toLocaleString()}</span>
                    </div>
                  </div>
                )}
                <div className="flex justify-end gap-2 mt-4">
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4 mr-1" />
                    View
                  </Button>
                  <Button variant="outline" size="sm">
                    <Edit className="w-4 h-4 mr-1" />
                    Edit
                  </Button>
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
