import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Car, 
  Plus, 
  Trash2, 
  Wrench, 
  Package, 
  Calculator,
  AlertCircle,
  CheckCircle2
} from "lucide-react";
import { ServiceCategory, VehicleInfo, ServiceItem, TireSpecification, ServiceDetails } from "@/types";

interface ServiceDetailsFormProps {
  serviceCategory: ServiceCategory;
  onServiceDetailsChange: (details: ServiceDetails) => void;
  initialDetails?: ServiceDetails;
}

const ServiceDetailsForm: React.FC<ServiceDetailsFormProps> = ({
  serviceCategory,
  onServiceDetailsChange,
  initialDetails
}) => {
  const [vehicleInfo, setVehicleInfo] = useState<VehicleInfo>(
    initialDetails?.vehicleInfo || {
      make: '',
      model: '',
      year: new Date().getFullYear(),
      plateNumber: '',
      color: '',
      mileage: 0
    }
  );

  const [items, setItems] = useState<ServiceItem[]>(initialDetails?.items || []);
  const [tireSpecs, setTireSpecs] = useState<TireSpecification[]>(initialDetails?.tireSpecifications || []);
  const [description, setDescription] = useState(initialDetails?.description || '');
  const [specialInstructions, setSpecialInstructions] = useState(initialDetails?.specialInstructions || '');

  const requiresVehicleInfo = ['car_service', 'tire_service', 'oil_change', 'brake_service', 'battery_service'].includes(serviceCategory);
  const requiresItems = ['tire_service', 'parts_sales', 'tire_sales', 'oil_change', 'brake_service', 'battery_service'].includes(serviceCategory);

  const addItem = () => {
    const newItem: ServiceItem = {
      id: Math.random().toString(36).substr(2, 9),
      name: '',
      category: getItemCategoryFromService(serviceCategory),
      quantity: 1,
      unitPrice: 0,
      totalPrice: 0
    };
    setItems([...items, newItem]);
  };

  const removeItem = (itemId: string) => {
    setItems(items.filter(item => item.id !== itemId));
  };

  const updateItem = (itemId: string, updates: Partial<ServiceItem>) => {
    setItems(items.map(item => {
      if (item.id === itemId) {
        const updatedItem = { ...item, ...updates };
        updatedItem.totalPrice = updatedItem.quantity * updatedItem.unitPrice;
        return updatedItem;
      }
      return item;
    }));
  };

  const addTireSpec = () => {
    const newSpec: TireSpecification = {
      size: '',
      brand: '',
      model: '',
      type: 'all_season',
      loadIndex: '',
      speedRating: '',
      quantity: 1,
      unitPrice: 0,
      isNew: true
    };
    setTireSpecs([...tireSpecs, newSpec]);
  };

  const removeTireSpec = (index: number) => {
    setTireSpecs(tireSpecs.filter((_, i) => i !== index));
  };

  const updateTireSpec = (index: number, updates: Partial<TireSpecification>) => {
    setTireSpecs(tireSpecs.map((spec, i) => i === index ? { ...spec, ...updates } : spec));
  };

  const getItemCategoryFromService = (category: ServiceCategory): ServiceItem['category'] => {
    switch (category) {
      case 'tire_service':
      case 'tire_sales':
        return 'tire';
      case 'oil_change':
        return 'oil';
      case 'brake_service':
        return 'brake_pad';
      case 'battery_service':
        return 'battery';
      default:
        return 'parts';
    }
  };

  const calculateTotalCost = () => {
    const itemsTotal = items.reduce((sum, item) => sum + item.totalPrice, 0);
    const tiresTotal = tireSpecs.reduce((sum, spec) => sum + (spec.quantity * spec.unitPrice), 0);
    return itemsTotal + tiresTotal;
  };

  // Update parent component whenever data changes
  React.useEffect(() => {
    const serviceDetails: ServiceDetails = {
      category: serviceCategory,
      description,
      vehicleInfo: requiresVehicleInfo ? vehicleInfo : undefined,
      items: requiresItems ? items : undefined,
      tireSpecifications: serviceCategory === 'tire_service' || serviceCategory === 'tire_sales' ? tireSpecs : undefined,
      estimatedCost: calculateTotalCost(),
      specialInstructions: specialInstructions || undefined
    };
    onServiceDetailsChange(serviceDetails);
  }, [serviceCategory, description, vehicleInfo, items, tireSpecs, specialInstructions, requiresVehicleInfo, requiresItems]);

  return (
    <div className="space-y-6">
      {/* Service Description */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wrench className="w-5 h-5" />
            Service Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="description">Service Description *</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the service required..."
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="instructions">Special Instructions</Label>
            <Textarea
              id="instructions"
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              placeholder="Any special instructions or notes..."
              rows={2}
            />
          </div>
        </CardContent>
      </Card>

      {/* Vehicle Information */}
      {requiresVehicleInfo && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Car className="w-5 h-5" />
              Vehicle Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="make">Make *</Label>
                <Input
                  id="make"
                  value={vehicleInfo.make}
                  onChange={(e) => setVehicleInfo({ ...vehicleInfo, make: e.target.value })}
                  placeholder="Toyota, Honda, Nissan..."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="model">Model *</Label>
                <Input
                  id="model"
                  value={vehicleInfo.model}
                  onChange={(e) => setVehicleInfo({ ...vehicleInfo, model: e.target.value })}
                  placeholder="Camry, Civic, Altima..."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="year">Year</Label>
                <Input
                  id="year"
                  type="number"
                  value={vehicleInfo.year}
                  onChange={(e) => setVehicleInfo({ ...vehicleInfo, year: parseInt(e.target.value) || new Date().getFullYear() })}
                  min="1900"
                  max={new Date().getFullYear() + 1}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="plateNumber">Plate Number *</Label>
                <Input
                  id="plateNumber"
                  value={vehicleInfo.plateNumber}
                  onChange={(e) => setVehicleInfo({ ...vehicleInfo, plateNumber: e.target.value })}
                  placeholder="T123ABC"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="color">Color</Label>
                <Input
                  id="color"
                  value={vehicleInfo.color || ''}
                  onChange={(e) => setVehicleInfo({ ...vehicleInfo, color: e.target.value })}
                  placeholder="White, Black, Silver..."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="mileage">Mileage (km)</Label>
                <Input
                  id="mileage"
                  type="number"
                  value={vehicleInfo.mileage || ''}
                  onChange={(e) => setVehicleInfo({ ...vehicleInfo, mileage: parseInt(e.target.value) || 0 })}
                  placeholder="50000"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tire Specifications - Specific for tire services */}
      {(serviceCategory === 'tire_service' || serviceCategory === 'tire_sales') && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5" />
                Tire Specifications
              </div>
              <Button variant="outline" size="sm" onClick={addTireSpec}>
                <Plus className="w-4 h-4 mr-2" />
                Add Tire
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {tireSpecs.length > 0 ? (
              <div className="space-y-4">
                {tireSpecs.map((spec, index) => (
                  <div key={index} className="p-4 border rounded-lg space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">Tire Set #{index + 1}</h4>
                      <Button variant="ghost" size="sm" onClick={() => removeTireSpec(index)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label>Tire Size *</Label>
                        <Input
                          value={spec.size}
                          onChange={(e) => updateTireSpec(index, { size: e.target.value })}
                          placeholder="195/65R15"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Brand *</Label>
                        <Input
                          value={spec.brand}
                          onChange={(e) => updateTireSpec(index, { brand: e.target.value })}
                          placeholder="Michelin, Bridgestone..."
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Model</Label>
                        <Input
                          value={spec.model}
                          onChange={(e) => updateTireSpec(index, { model: e.target.value })}
                          placeholder="Tire model"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Type</Label>
                        <Select value={spec.type} onValueChange={(value: any) => updateTireSpec(index, { type: value })}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all_season">All Season</SelectItem>
                            <SelectItem value="summer">Summer</SelectItem>
                            <SelectItem value="winter">Winter</SelectItem>
                            <SelectItem value="performance">Performance</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Quantity *</Label>
                        <Input
                          type="number"
                          value={spec.quantity}
                          onChange={(e) => updateTireSpec(index, { quantity: parseInt(e.target.value) || 1 })}
                          min="1"
                          max="10"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Unit Price (TSh) *</Label>
                        <Input
                          type="number"
                          value={spec.unitPrice}
                          onChange={(e) => updateTireSpec(index, { unitPrice: parseFloat(e.target.value) || 0 })}
                          placeholder="0.00"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t">
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={spec.isNew}
                          onChange={(e) => updateTireSpec(index, { isNew: e.target.checked })}
                          className="rounded"
                        />
                        <Label>New tire</Label>
                      </div>
                      <div className="font-medium">
                        Total: TSh {(spec.quantity * spec.unitPrice).toLocaleString()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Package className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No tire specifications added yet</p>
                <Button variant="outline" className="mt-2" onClick={addTireSpec}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add First Tire
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Service Items */}
      {requiresItems && serviceCategory !== 'tire_service' && serviceCategory !== 'tire_sales' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5" />
                Service Items
              </div>
              <Button variant="outline" size="sm" onClick={addItem}>
                <Plus className="w-4 h-4 mr-2" />
                Add Item
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {items.length > 0 ? (
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="p-4 border rounded-lg space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">Item</h4>
                      <Button variant="ghost" size="sm" onClick={() => removeItem(item.id)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Item Name *</Label>
                        <Input
                          value={item.name}
                          onChange={(e) => updateItem(item.id, { name: e.target.value })}
                          placeholder="Engine oil, brake pads..."
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Brand</Label>
                        <Input
                          value={item.brand || ''}
                          onChange={(e) => updateItem(item.id, { brand: e.target.value })}
                          placeholder="Brand name"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Quantity *</Label>
                        <Input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updateItem(item.id, { quantity: parseInt(e.target.value) || 1 })}
                          min="1"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Unit Price (TSh) *</Label>
                        <Input
                          type="number"
                          value={item.unitPrice}
                          onChange={(e) => updateItem(item.id, { unitPrice: parseFloat(e.target.value) || 0 })}
                          placeholder="0.00"
                        />
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-2 border-t">
                      <span className="text-sm text-muted-foreground">
                        {item.quantity} × TSh {item.unitPrice.toLocaleString()}
                      </span>
                      <span className="font-medium">
                        Total: TSh {item.totalPrice.toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Package className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No items added yet</p>
                <Button variant="outline" className="mt-2" onClick={addItem}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add First Item
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Cost Summary */}
      {(items.length > 0 || tireSpecs.length > 0) && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="w-5 h-5" />
              Cost Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {items.length > 0 && (
                <div className="flex justify-between">
                  <span>Service Items:</span>
                  <span>TSh {items.reduce((sum, item) => sum + item.totalPrice, 0).toLocaleString()}</span>
                </div>
              )}
              {tireSpecs.length > 0 && (
                <div className="flex justify-between">
                  <span>Tires:</span>
                  <span>TSh {tireSpecs.reduce((sum, spec) => sum + (spec.quantity * spec.unitPrice), 0).toLocaleString()}</span>
                </div>
              )}
              <Separator />
              <div className="flex justify-between font-medium text-lg">
                <span>Total Estimated Cost:</span>
                <span>TSh {calculateTotalCost().toLocaleString()}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ServiceDetailsForm;
