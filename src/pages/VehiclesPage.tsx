import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Search, Edit, Eye, Car, Calendar, Wrench, AlertTriangle } from "lucide-react";
import { useApp } from "@/contexts/AppContext";

interface Vehicle {
  id: string;
  customerId: string;
  make: string;
  model: string;
  year: number;
  plateNumber: string;
  vin?: string;
  color: string;
  mileage: number;
  engineType: string;
  transmission: string;
  lastServiceDate?: Date;
  nextServiceDue?: Date;
  serviceHistory: {
    date: Date;
    description: string;
    mileage: number;
    cost: number;
  }[];
  notes: string;
  registeredAt: Date;
}

export default function VehiclesPage() {
  const { customers } = useApp();
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const [newVehicle, setNewVehicle] = useState({
    customerId: "",
    make: "",
    model: "",
    year: new Date().getFullYear(),
    plateNumber: "",
    vin: "",
    color: "",
    mileage: 0,
    engineType: "",
    transmission: "manual",
    notes: ""
  });

  const filteredVehicles = vehicles.filter(vehicle => {
    const customer = customers.find(c => c.id === vehicle.customerId);
    const matchesSearch = vehicle.plateNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vehicle.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vehicle.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         "";
    return matchesSearch;
  });

  const handleCreateVehicle = () => {
    const vehicle: Vehicle = {
      ...newVehicle,
      id: Math.random().toString(36).substr(2, 9),
      serviceHistory: [],
      registeredAt: new Date(),
      lastServiceDate: undefined,
      nextServiceDue: undefined
    };
    setVehicles(prev => [vehicle, ...prev]);
    setIsCreateOpen(false);
    setNewVehicle({
      customerId: "",
      make: "",
      model: "",
      year: new Date().getFullYear(),
      plateNumber: "",
      vin: "",
      color: "",
      mileage: 0,
      engineType: "",
      transmission: "manual",
      notes: ""
    });
  };

  const getServiceStatus = (vehicle: Vehicle) => {
    if (!vehicle.nextServiceDue) return { status: "No schedule", color: "bg-muted" };
    
    const today = new Date();
    const daysUntilService = Math.ceil((vehicle.nextServiceDue.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysUntilService < 0) return { status: "Overdue", color: "bg-destructive" };
    if (daysUntilService <= 7) return { status: "Due soon", color: "bg-warning" };
    return { status: "Scheduled", color: "bg-success" };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Vehicles</h1>
          <p className="text-muted-foreground">Manage customer vehicles and service history</p>
        </div>
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-primary hover:bg-gradient-primary/90">
              <Plus className="w-4 h-4 mr-2" />
              Add Vehicle
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Vehicle</DialogTitle>
              <DialogDescription>
                Register a new vehicle for a customer
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4">
              <div>
                <Label htmlFor="customer">Customer</Label>
                <select 
                  className="w-full p-2 border rounded-md"
                  value={newVehicle.customerId}
                  onChange={(e) => setNewVehicle({...newVehicle, customerId: e.target.value})}
                >
                  <option value="">Select a customer</option>
                  {customers.map(customer => (
                    <option key={customer.id} value={customer.id}>
                      {customer.name} - {customer.phone}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="make">Make</Label>
                  <Input
                    value={newVehicle.make}
                    onChange={(e) => setNewVehicle({...newVehicle, make: e.target.value})}
                    placeholder="Toyota, Honda, etc."
                  />
                </div>
                <div>
                  <Label htmlFor="model">Model</Label>
                  <Input
                    value={newVehicle.model}
                    onChange={(e) => setNewVehicle({...newVehicle, model: e.target.value})}
                    placeholder="Corolla, Civic, etc."
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="year">Year</Label>
                  <Input
                    type="number"
                    value={newVehicle.year}
                    onChange={(e) => setNewVehicle({...newVehicle, year: parseInt(e.target.value) || new Date().getFullYear()})}
                    placeholder="2020"
                  />
                </div>
                <div>
                  <Label htmlFor="plateNumber">Plate Number</Label>
                  <Input
                    value={newVehicle.plateNumber}
                    onChange={(e) => setNewVehicle({...newVehicle, plateNumber: e.target.value})}
                    placeholder="T123ABC"
                  />
                </div>
                <div>
                  <Label htmlFor="color">Color</Label>
                  <Input
                    value={newVehicle.color}
                    onChange={(e) => setNewVehicle({...newVehicle, color: e.target.value})}
                    placeholder="White, Black, etc."
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="vin">VIN (Optional)</Label>
                  <Input
                    value={newVehicle.vin}
                    onChange={(e) => setNewVehicle({...newVehicle, vin: e.target.value})}
                    placeholder="1HGBH41JXMN109186"
                  />
                </div>
                <div>
                  <Label htmlFor="mileage">Current Mileage</Label>
                  <Input
                    type="number"
                    value={newVehicle.mileage}
                    onChange={(e) => setNewVehicle({...newVehicle, mileage: parseInt(e.target.value) || 0})}
                    placeholder="50000"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="engineType">Engine Type</Label>
                  <Input
                    value={newVehicle.engineType}
                    onChange={(e) => setNewVehicle({...newVehicle, engineType: e.target.value})}
                    placeholder="2.0L I4, V6, etc."
                  />
                </div>
                <div>
                  <Label htmlFor="transmission">Transmission</Label>
                  <select 
                    className="w-full p-2 border rounded-md"
                    value={newVehicle.transmission}
                    onChange={(e) => setNewVehicle({...newVehicle, transmission: e.target.value})}
                  >
                    <option value="manual">Manual</option>
                    <option value="automatic">Automatic</option>
                    <option value="cvt">CVT</option>
                  </select>
                </div>
              </div>

              <div>
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  value={newVehicle.notes}
                  onChange={(e) => setNewVehicle({...newVehicle, notes: e.target.value})}
                  placeholder="Any additional notes about the vehicle..."
                  rows={3}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateVehicle} className="bg-gradient-primary hover:bg-gradient-primary/90">
                Add Vehicle
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Car className="w-8 h-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Total Vehicles</p>
                <p className="text-xl font-bold">{vehicles.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Calendar className="w-8 h-8 text-warning" />
              <div>
                <p className="text-sm text-muted-foreground">Due for Service</p>
                <p className="text-xl font-bold text-warning">
                  {vehicles.filter(v => {
                    const status = getServiceStatus(v);
                    return status.status === "Due soon" || status.status === "Overdue";
                  }).length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Wrench className="w-8 h-8 text-success" />
              <div>
                <p className="text-sm text-muted-foreground">Serviced This Month</p>
                <p className="text-xl font-bold text-success">0</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-8 h-8 text-destructive" />
              <div>
                <p className="text-sm text-muted-foreground">Overdue</p>
                <p className="text-xl font-bold text-destructive">
                  {vehicles.filter(v => getServiceStatus(v).status === "Overdue").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search vehicles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Vehicles List */}
      <div className="grid gap-4">
        {filteredVehicles.map((vehicle) => {
          const customer = customers.find(c => c.id === vehicle.customerId);
          const serviceStatus = getServiceStatus(vehicle);
          
          return (
            <Card key={vehicle.id} className="hover:shadow-elegant transition-all duration-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Car className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">
                        {vehicle.year} {vehicle.make} {vehicle.model}
                      </CardTitle>
                      <CardDescription>
                        {customer?.name} • {vehicle.plateNumber}
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={`${serviceStatus.color} text-white`}>
                      {serviceStatus.status}
                    </Badge>
                    <Badge variant="outline">
                      {vehicle.mileage.toLocaleString()} km
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Color</p>
                    <p className="font-medium">{vehicle.color}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Engine</p>
                    <p className="font-medium">{vehicle.engineType}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Transmission</p>
                    <p className="font-medium capitalize">{vehicle.transmission}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Registered</p>
                    <p className="font-medium">{vehicle.registeredAt.toLocaleDateString()}</p>
                  </div>
                </div>

                {vehicle.vin && (
                  <div className="mb-4">
                    <p className="text-sm text-muted-foreground">VIN</p>
                    <p className="font-mono text-sm">{vehicle.vin}</p>
                  </div>
                )}

                {vehicle.lastServiceDate && (
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Last Service</p>
                      <p className="font-medium">{vehicle.lastServiceDate.toLocaleDateString()}</p>
                    </div>
                    {vehicle.nextServiceDue && (
                      <div>
                        <p className="text-sm text-muted-foreground">Next Service Due</p>
                        <p className="font-medium">{vehicle.nextServiceDue.toLocaleDateString()}</p>
                      </div>
                    )}
                  </div>
                )}

                {vehicle.notes && (
                  <div className="mb-4">
                    <p className="text-sm text-muted-foreground mb-1">Notes</p>
                    <p className="text-sm bg-muted/30 p-2 rounded">{vehicle.notes}</p>
                  </div>
                )}

                <div className="flex justify-end gap-2">
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4 mr-1" />
                    View History
                  </Button>
                  <Button variant="outline" size="sm">
                    <Edit className="w-4 h-4 mr-1" />
                    Edit
                  </Button>
                  <Button size="sm" className="bg-gradient-primary hover:bg-gradient-primary/90">
                    <Wrench className="w-4 h-4 mr-1" />
                    Book Service
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredVehicles.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <Car className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">No vehicles found</h3>
            <p className="text-muted-foreground">Start by registering your first vehicle</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}