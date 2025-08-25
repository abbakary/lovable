import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Search, Edit, Trash2, Wrench, Car, Eye, Settings } from "lucide-react";
import { useApp } from "@/contexts/AppContext";
import { Service } from "@/types";

export default function ServicesPage() {
  const { services, inventory } = useApp();
  const [searchTerm, setSearchTerm] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const [newService, setNewService] = useState({
    name: "",
    category: "",
    description: "",
    price: 0,
    estimatedDuration: 60,
    materials: [] as string[]
  });

  const filteredServices = services.filter(service =>
    service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    service.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const serviceCategories = [
    { name: "Engine Service", icon: <Settings className="w-5 h-5" />, color: "bg-blue-500" },
    { name: "Brake Service", icon: <Car className="w-5 h-5" />, color: "bg-red-500" },
    { name: "Tire Service", icon: <Wrench className="w-5 h-5" />, color: "bg-green-500" },
    { name: "Oil Change", icon: <Settings className="w-5 h-5" />, color: "bg-yellow-500" },
    { name: "Transmission", icon: <Car className="w-5 h-5" />, color: "bg-purple-500" },
    { name: "Electrical", icon: <Wrench className="w-5 h-5" />, color: "bg-indigo-500" }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Services</h1>
          <p className="text-muted-foreground">Manage service offerings and pricing</p>
        </div>
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-primary hover:bg-gradient-primary/90">
              <Plus className="w-4 h-4 mr-2" />
              New Service
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Service</DialogTitle>
              <DialogDescription>
                Add a new service to your offerings
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Service Name</Label>
                  <Input
                    value={newService.name}
                    onChange={(e) => setNewService({...newService, name: e.target.value})}
                    placeholder="Oil Change Service"
                  />
                </div>
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Input
                    value={newService.category}
                    onChange={(e) => setNewService({...newService, category: e.target.value})}
                    placeholder="Engine Service"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  value={newService.description}
                  onChange={(e) => setNewService({...newService, description: e.target.value})}
                  placeholder="Complete engine oil and filter change..."
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="price">Price (TSh)</Label>
                  <Input
                    type="number"
                    value={newService.price}
                    onChange={(e) => setNewService({...newService, price: parseInt(e.target.value) || 0})}
                    placeholder="50000"
                  />
                </div>
                <div>
                  <Label htmlFor="duration">Duration (minutes)</Label>
                  <Input
                    type="number"
                    value={newService.estimatedDuration}
                    onChange={(e) => setNewService({...newService, estimatedDuration: parseInt(e.target.value) || 60})}
                    placeholder="60"
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
                Cancel
              </Button>
              <Button className="bg-gradient-primary hover:bg-gradient-primary/90">
                Create Service
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search services..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Service Categories Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {serviceCategories.map((category) => (
          <Card key={category.name} className="hover:shadow-elegant transition-all duration-200">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className={`${category.color} p-2 rounded-lg text-white`}>
                  {category.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium">{category.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {filteredServices.filter(s => s.category === category.name).length} services
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Services List */}
      <div className="grid gap-4">
        {filteredServices.map((service) => (
          <Card key={service.id} className="hover:shadow-elegant transition-all duration-200">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Wrench className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{service.name}</CardTitle>
                    <CardDescription>{service.category}</CardDescription>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="bg-success/10 text-success">
                    TSh {service.price.toLocaleString()}
                  </Badge>
                  <Badge variant="outline">
                    {service.estimatedDuration}min
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">{service.description}</p>
              
              {service.materials && service.materials.length > 0 && (
                <div className="mb-4">
                  <p className="text-sm font-medium mb-2">Required Materials:</p>
                  <div className="flex flex-wrap gap-1">
                    {service.materials.map((material, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {material}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex justify-end gap-2">
                <Button variant="outline" size="sm">
                  <Eye className="w-4 h-4 mr-1" />
                  View
                </Button>
                <Button variant="outline" size="sm">
                  <Edit className="w-4 h-4 mr-1" />
                  Edit
                </Button>
                <Button variant="outline" size="sm" className="text-destructive hover:text-destructive">
                  <Trash2 className="w-4 h-4 mr-1" />
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredServices.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <Wrench className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">No services found</h3>
            <p className="text-muted-foreground">Start by adding your first service offering</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}