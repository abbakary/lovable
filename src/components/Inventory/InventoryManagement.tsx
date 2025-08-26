import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Package, 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  AlertTriangle, 
  TrendingUp, 
  TrendingDown,
  BarChart3,
  DollarSign,
  ShoppingCart,
  Archive,
  Tag,
  Truck,
  Calculator,
  Eye,
  Download,
  Upload,
  Settings,
  RefreshCw,
  CheckCircle,
  XCircle,
  AlertCircle,
  Star
} from "lucide-react";
import { usePermissions } from "@/contexts/AuthContext";
import { InventoryItem, InventoryCategory, ItemCondition, StockStatus, Currency } from "@/types";
import { toast } from "sonner";

interface InventoryManagementProps {
  className?: string;
}

const InventoryManagement: React.FC<InventoryManagementProps> = ({ className }) => {
  const { isAdmin, can } = usePermissions();
  
  // Inventory State
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [isAddingItem, setIsAddingItem] = useState(false);
  const [isEditingItem, setIsEditingItem] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<InventoryCategory | 'all'>('all');
  const [stockStatusFilter, setStockStatusFilter] = useState<StockStatus | 'all'>('all');
  const [conditionFilter, setConditionFilter] = useState<ItemCondition | 'all'>('all');
  
  // Form State
  const [formData, setFormData] = useState<Partial<InventoryItem>>({
    name: '',
    description: '',
    category: 'parts',
    brand: '',
    model: '',
    partNumber: '',
    size: '',
    specification: '',
    costPrice: 0,
    sellingPrice: 0,
    minimumPrice: 0,
    currency: 'TSH',
    currentStock: 0,
    minimumStock: 5,
    reorderLevel: 10,
    reorderQuantity: 50,
    condition: 'new',
    isActive: true,
    isService: false,
    warranty: '',
    notes: ''
  });
  
  // Mock data - replace with real API calls
  useEffect(() => {
    loadInventoryData();
  }, []);

  const loadInventoryData = () => {
    // Mock inventory data
    const mockItems: InventoryItem[] = [
      {
        id: '1',
        itemCode: 'TIRE-MICH-195-65R15',
        name: 'Michelin Tire 195/65R15',
        description: 'High-performance tire for passenger vehicles',
        category: 'tire',
        subCategory: 'passenger_tire',
        brand: 'Michelin',
        model: 'Energy Saver',
        partNumber: 'MICH-195-65R15-ES',
        size: '195/65R15',
        specification: 'Load Index: 91, Speed Rating: H',
        costPrice: 150000,
        sellingPrice: 180000,
        minimumPrice: 170000,
        currency: 'TSH',
        currentStock: 24,
        minimumStock: 10,
        maximumStock: 100,
        reorderLevel: 15,
        reorderQuantity: 50,
        stockStatus: 'in_stock',
        location: 'Warehouse A-1',
        supplier: {
          name: 'Michelin Tanzania Ltd',
          contact: '+255 789 456 123',
          email: 'orders@michelin.tz',
          leadTime: 7
        },
        condition: 'new',
        warranty: '2 years',
        isActive: true,
        isService: false,
        createdBy: 'admin',
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date('2024-12-18'),
        lastStockUpdate: new Date('2024-12-15'),
        totalSold: 156,
        totalRevenue: 28080000,
        lastSaleDate: new Date('2024-12-18'),
        notes: 'High-demand item, popular with personal customers',
        images: [],
        tags: ['premium', 'high-demand', 'passenger']
      },
      {
        id: '2',
        itemCode: 'OIL-SHELL-5W30-4L',
        name: 'Shell Helix Ultra 5W-30',
        description: 'Fully synthetic engine oil 4L',
        category: 'oil',
        subCategory: 'engine_oil',
        brand: 'Shell',
        model: 'Helix Ultra',
        partNumber: 'SHELL-5W30-4L',
        size: '4 Liters',
        specification: 'API SN, ACEA C3, BMW LL-04',
        costPrice: 45000,
        sellingPrice: 55000,
        minimumPrice: 50000,
        currency: 'TSH',
        currentStock: 45,
        minimumStock: 20,
        maximumStock: 200,
        reorderLevel: 30,
        reorderQuantity: 100,
        stockStatus: 'in_stock',
        location: 'Warehouse B-2',
        supplier: {
          name: 'Shell Tanzania',
          contact: '+255 754 321 987',
          email: 'orders@shell.tz',
          leadTime: 3
        },
        condition: 'new',
        warranty: 'N/A',
        isActive: true,
        isService: false,
        createdBy: 'admin',
        createdAt: new Date('2024-02-01'),
        updatedAt: new Date('2024-12-18'),
        lastStockUpdate: new Date('2024-12-16'),
        totalSold: 234,
        totalRevenue: 12870000,
        lastSaleDate: new Date('2024-12-17'),
        notes: 'Fast-moving item, suitable for most vehicles',
        images: [],
        tags: ['fast-moving', 'synthetic', 'popular']
      },
      {
        id: '3',
        itemCode: 'BRAKE-PAD-TOYOTA-FRONT',
        name: 'Brake Pads - Toyota Front Set',
        description: 'Front brake pads for Toyota Corolla/Camry',
        category: 'brake_pad',
        subCategory: 'front_brake_pad',
        brand: 'Akebono',
        model: 'Euro Ceramic',
        partNumber: 'AKE-TOY-FRONT-EC',
        size: 'Standard',
        specification: 'Ceramic compound, low dust',
        costPrice: 35000,
        sellingPrice: 45000,
        minimumPrice: 40000,
        currency: 'TSH',
        currentStock: 8,
        minimumStock: 15,
        maximumStock: 50,
        reorderLevel: 12,
        reorderQuantity: 30,
        stockStatus: 'low_stock',
        location: 'Warehouse C-3',
        supplier: {
          name: 'Parts Express Ltd',
          contact: '+255 765 432 109',
          email: 'supply@partsexpress.tz',
          leadTime: 5
        },
        condition: 'new',
        warranty: '1 year',
        isActive: true,
        isService: false,
        createdBy: 'admin',
        createdAt: new Date('2024-03-10'),
        updatedAt: new Date('2024-12-18'),
        lastStockUpdate: new Date('2024-12-10'),
        totalSold: 67,
        totalRevenue: 3015000,
        lastSaleDate: new Date('2024-12-14'),
        notes: 'Reorder soon - popular brake pad',
        images: [],
        tags: ['toyota', 'brake', 'ceramic']
      },
      {
        id: '4',
        itemCode: 'BATTERY-CENTURY-12V-70AH',
        name: 'Century Car Battery 70AH',
        description: '12V 70AH maintenance-free car battery',
        category: 'battery',
        subCategory: 'car_battery',
        brand: 'Century',
        model: 'Pro',
        partNumber: 'CENT-12V-70AH-PRO',
        size: '12V 70AH',
        specification: 'Maintenance-free, 24-month warranty',
        costPrice: 120000,
        sellingPrice: 150000,
        minimumPrice: 140000,
        currency: 'TSH',
        currentStock: 0,
        minimumStock: 5,
        maximumStock: 25,
        reorderLevel: 3,
        reorderQuantity: 15,
        stockStatus: 'out_of_stock',
        location: 'Warehouse D-1',
        supplier: {
          name: 'Century Batteries Tanzania',
          contact: '+255 787 654 321',
          email: 'orders@century.tz',
          leadTime: 10
        },
        condition: 'new',
        warranty: '24 months',
        isActive: true,
        isService: false,
        createdBy: 'admin',
        createdAt: new Date('2024-04-20'),
        updatedAt: new Date('2024-12-18'),
        lastStockUpdate: new Date('2024-12-12'),
        totalSold: 23,
        totalRevenue: 3450000,
        lastSaleDate: new Date('2024-12-12'),
        notes: 'URGENT: Out of stock - high demand item',
        images: [],
        tags: ['battery', 'maintenance-free', 'urgent']
      }
    ];
    
    setItems(mockItems);
  };

  // Permission check
  if (!isAdmin || !can('create', 'inventory')) {
    return (
      <div className="p-6">
        <Alert>
          <AlertCircle className="w-4 h-4" />
          <AlertDescription>
            You do not have permission to access inventory management. Only administrators can manage inventory.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  // Filter items based on search and filters
  const filteredItems = items.filter(item => {
    const matchesSearch = searchTerm === '' || 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.itemCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.partNumber?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
    const matchesStockStatus = stockStatusFilter === 'all' || item.stockStatus === stockStatusFilter;
    const matchesCondition = conditionFilter === 'all' || item.condition === conditionFilter;
    
    return matchesSearch && matchesCategory && matchesStockStatus && matchesCondition;
  });

  // Calculate inventory statistics
  const inventoryStats = {
    totalItems: items.length,
    totalValue: items.reduce((sum, item) => sum + (item.currentStock * item.costPrice), 0),
    lowStockItems: items.filter(item => item.stockStatus === 'low_stock').length,
    outOfStockItems: items.filter(item => item.stockStatus === 'out_of_stock').length,
    totalRevenue: items.reduce((sum, item) => sum + (item.totalRevenue || 0), 0),
    topSellingItems: items
      .filter(item => item.totalSold)
      .sort((a, b) => (b.totalSold || 0) - (a.totalSold || 0))
      .slice(0, 5)
  };

  const formatCurrency = (amount: number) => {
    return `TSh ${amount.toLocaleString()}`;
  };

  const getStockStatusBadge = (status: StockStatus) => {
    const colors = {
      in_stock: 'bg-green-100 text-green-800',
      low_stock: 'bg-yellow-100 text-yellow-800',
      out_of_stock: 'bg-red-100 text-red-800',
      discontinued: 'bg-gray-100 text-gray-800'
    };
    
    return (
      <Badge className={colors[status]}>
        {status.replace('_', ' ')}
      </Badge>
    );
  };

  const getConditionBadge = (condition: ItemCondition) => {
    const colors = {
      new: 'bg-blue-100 text-blue-800',
      used: 'bg-orange-100 text-orange-800',
      refurbished: 'bg-purple-100 text-purple-800'
    };
    
    return (
      <Badge className={colors[condition]}>
        {condition}
      </Badge>
    );
  };

  const handleAddItem = () => {
    // Validate required fields
    if (!formData.name || !formData.brand || !formData.category) {
      toast.error('Please fill in all required fields');
      return;
    }

    const newItem: InventoryItem = {
      ...formData,
      id: Math.random().toString(36).substr(2, 9),
      itemCode: generateItemCode(formData.category!, formData.brand!, formData.name!),
      stockStatus: getStockStatus(formData.currentStock!, formData.minimumStock!),
      createdBy: 'current-user-id',
      createdAt: new Date(),
      updatedAt: new Date(),
      totalSold: 0,
      totalRevenue: 0
    } as InventoryItem;

    setItems(prev => [newItem, ...prev]);
    setIsAddingItem(false);
    resetForm();
    toast.success('Inventory item added successfully');
  };

  const handleEditItem = () => {
    if (!selectedItem) return;

    const updatedItem: InventoryItem = {
      ...selectedItem,
      ...formData,
      stockStatus: getStockStatus(formData.currentStock!, formData.minimumStock!),
      updatedAt: new Date()
    };

    setItems(prev => prev.map(item => 
      item.id === selectedItem.id ? updatedItem : item
    ));
    
    setIsEditingItem(false);
    setSelectedItem(null);
    resetForm();
    toast.success('Inventory item updated successfully');
  };

  const handleDeleteItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
    toast.success('Inventory item deleted successfully');
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      category: 'parts',
      brand: '',
      model: '',
      partNumber: '',
      size: '',
      specification: '',
      costPrice: 0,
      sellingPrice: 0,
      minimumPrice: 0,
      currency: 'TSH',
      currentStock: 0,
      minimumStock: 5,
      reorderLevel: 10,
      reorderQuantity: 50,
      condition: 'new',
      isActive: true,
      isService: false,
      warranty: '',
      notes: ''
    });
  };

  const generateItemCode = (category: string, brand: string, name: string): string => {
    const categoryCode = category.toUpperCase().substring(0, 4);
    const brandCode = brand.toUpperCase().substring(0, 4);
    const nameCode = name.toUpperCase().replace(/\s/g, '').substring(0, 8);
    return `${categoryCode}-${brandCode}-${nameCode}`;
  };

  const getStockStatus = (currentStock: number, minimumStock: number): StockStatus => {
    if (currentStock === 0) return 'out_of_stock';
    if (currentStock <= minimumStock) return 'low_stock';
    return 'in_stock';
  };

  const updateFormData = (field: keyof typeof formData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Inventory Management</h1>
          <p className="text-muted-foreground">
            Comprehensive inventory control system for all items and materials
          </p>
          <Badge variant="outline" className="mt-2">
            Administrator Access Only
          </Badge>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <Upload className="w-4 h-4 mr-2" />
            Import
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button onClick={() => setIsAddingItem(true)} className="bg-gradient-primary border-0">
            <Plus className="w-4 h-4 mr-2" />
            Add Item
          </Button>
        </div>
      </div>

      {/* Inventory Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm font-medium">Total Items</p>
                <p className="text-3xl font-bold">{inventoryStats.totalItems}</p>
              </div>
              <Package className="w-12 h-12 text-blue-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm font-medium">Inventory Value</p>
                <p className="text-2xl font-bold">{formatCurrency(inventoryStats.totalValue)}</p>
              </div>
              <DollarSign className="w-12 h-12 text-green-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-100 text-sm font-medium">Low Stock Items</p>
                <p className="text-3xl font-bold">{inventoryStats.lowStockItems}</p>
              </div>
              <AlertTriangle className="w-12 h-12 text-yellow-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-100 text-sm font-medium">Out of Stock</p>
                <p className="text-3xl font-bold">{inventoryStats.outOfStockItems}</p>
              </div>
              <XCircle className="w-12 h-12 text-red-200" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search items by name, code, brand, or part number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={categoryFilter} onValueChange={(value) => setCategoryFilter(value as any)}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="tire">Tires</SelectItem>
                <SelectItem value="oil">Oil & Fluids</SelectItem>
                <SelectItem value="filter">Filters</SelectItem>
                <SelectItem value="brake_pad">Brake Pads</SelectItem>
                <SelectItem value="battery">Batteries</SelectItem>
                <SelectItem value="parts">Parts</SelectItem>
                <SelectItem value="tools">Tools</SelectItem>
                <SelectItem value="consumables">Consumables</SelectItem>
                <SelectItem value="accessories">Accessories</SelectItem>
              </SelectContent>
            </Select>

            <Select value={stockStatusFilter} onValueChange={(value) => setStockStatusFilter(value as any)}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by stock status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="in_stock">In Stock</SelectItem>
                <SelectItem value="low_stock">Low Stock</SelectItem>
                <SelectItem value="out_of_stock">Out of Stock</SelectItem>
                <SelectItem value="discontinued">Discontinued</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" onClick={() => {
              setSearchTerm('');
              setCategoryFilter('all');
              setStockStatusFilter('all');
              setConditionFilter('all');
            }}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Reset
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Inventory Items List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center">
              <Package className="w-5 h-5 mr-2" />
              Inventory Items ({filteredItems.length})
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <BarChart3 className="w-4 h-4 mr-2" />
                Analytics
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {filteredItems.length > 0 ? (
            <div className="space-y-4">
              {filteredItems.map((item) => (
                <div key={item.id} className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                        <Package className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold">{item.name}</h3>
                          <Badge variant="outline" className="text-xs">
                            {item.itemCode}
                          </Badge>
                          {getStockStatusBadge(item.stockStatus)}
                          {getConditionBadge(item.condition)}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-muted-foreground">
                          <div>
                            <span className="font-medium">Brand:</span> {item.brand} {item.model && `- ${item.model}`}
                          </div>
                          <div>
                            <span className="font-medium">Category:</span> {item.category}
                          </div>
                          <div>
                            <span className="font-medium">Stock:</span> {item.currentStock} units
                          </div>
                          <div>
                            <span className="font-medium">Price:</span> {formatCurrency(item.sellingPrice)}
                          </div>
                        </div>
                        {item.supplier && (
                          <div className="text-xs text-muted-foreground mt-1">
                            <span className="font-medium">Supplier:</span> {item.supplier.name}
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <div className="text-right text-sm">
                        <div className="font-medium">
                          {formatCurrency(item.currentStock * item.sellingPrice)}
                        </div>
                        <div className="text-muted-foreground">
                          {item.totalSold} sold
                        </div>
                      </div>
                      
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => {
                            setSelectedItem(item);
                            setFormData({
                              name: item.name,
                              description: item.description,
                              category: item.category,
                              brand: item.brand,
                              model: item.model,
                              partNumber: item.partNumber,
                              size: item.size,
                              specification: item.specification,
                              costPrice: item.costPrice,
                              sellingPrice: item.sellingPrice,
                              minimumPrice: item.minimumPrice,
                              currency: item.currency,
                              currentStock: item.currentStock,
                              minimumStock: item.minimumStock,
                              reorderLevel: item.reorderLevel,
                              reorderQuantity: item.reorderQuantity,
                              condition: item.condition,
                              isActive: item.isActive,
                              isService: item.isService,
                              warranty: item.warranty,
                              notes: item.notes
                            });
                            setIsEditingItem(true);
                          }}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleDeleteItem(item.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Package className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="text-lg font-medium mb-2">No inventory items found</h3>
              <p className="text-muted-foreground mb-4">
                {searchTerm || categoryFilter !== 'all' ? 
                  'No items match your search criteria' : 
                  'Start by adding your first inventory item'
                }
              </p>
              <Button onClick={() => setIsAddingItem(true)} className="bg-gradient-primary border-0">
                <Plus className="w-4 h-4 mr-2" />
                Add First Item
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add/Edit Item Dialog */}
      <Dialog open={isAddingItem || isEditingItem} onOpenChange={(open) => {
        if (!open) {
          setIsAddingItem(false);
          setIsEditingItem(false);
          setSelectedItem(null);
          resetForm();
        }
      }}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {isEditingItem ? 'Edit Inventory Item' : 'Add New Inventory Item'}
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Item Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => updateFormData('name', e.target.value)}
                  placeholder="Enter item name"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
                <Select value={formData.category} onValueChange={(value) => updateFormData('category', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="tire">Tires</SelectItem>
                    <SelectItem value="oil">Oil & Fluids</SelectItem>
                    <SelectItem value="filter">Filters</SelectItem>
                    <SelectItem value="brake_pad">Brake Pads</SelectItem>
                    <SelectItem value="battery">Batteries</SelectItem>
                    <SelectItem value="parts">Parts</SelectItem>
                    <SelectItem value="tools">Tools</SelectItem>
                    <SelectItem value="consumables">Consumables</SelectItem>
                    <SelectItem value="accessories">Accessories</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="brand">Brand *</Label>
                <Input
                  id="brand"
                  value={formData.brand}
                  onChange={(e) => updateFormData('brand', e.target.value)}
                  placeholder="Enter brand name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="model">Model</Label>
                <Input
                  id="model"
                  value={formData.model}
                  onChange={(e) => updateFormData('model', e.target.value)}
                  placeholder="Enter model"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="partNumber">Part Number</Label>
                <Input
                  id="partNumber"
                  value={formData.partNumber}
                  onChange={(e) => updateFormData('partNumber', e.target.value)}
                  placeholder="Enter part number"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="size">Size/Specification</Label>
                <Input
                  id="size"
                  value={formData.size}
                  onChange={(e) => updateFormData('size', e.target.value)}
                  placeholder="Enter size or specification"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => updateFormData('description', e.target.value)}
                placeholder="Enter item description"
                rows={3}
              />
            </div>

            {/* Pricing */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="costPrice">Cost Price (TSh) *</Label>
                <Input
                  id="costPrice"
                  type="number"
                  value={formData.costPrice}
                  onChange={(e) => updateFormData('costPrice', parseFloat(e.target.value) || 0)}
                  placeholder="0.00"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="sellingPrice">Selling Price (TSh) *</Label>
                <Input
                  id="sellingPrice"
                  type="number"
                  value={formData.sellingPrice}
                  onChange={(e) => updateFormData('sellingPrice', parseFloat(e.target.value) || 0)}
                  placeholder="0.00"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="minimumPrice">Minimum Price (TSh)</Label>
                <Input
                  id="minimumPrice"
                  type="number"
                  value={formData.minimumPrice}
                  onChange={(e) => updateFormData('minimumPrice', parseFloat(e.target.value) || 0)}
                  placeholder="0.00"
                />
              </div>
            </div>

            {/* Stock Management */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label htmlFor="currentStock">Current Stock *</Label>
                <Input
                  id="currentStock"
                  type="number"
                  value={formData.currentStock}
                  onChange={(e) => updateFormData('currentStock', parseInt(e.target.value) || 0)}
                  placeholder="0"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="minimumStock">Minimum Stock *</Label>
                <Input
                  id="minimumStock"
                  type="number"
                  value={formData.minimumStock}
                  onChange={(e) => updateFormData('minimumStock', parseInt(e.target.value) || 0)}
                  placeholder="5"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="reorderLevel">Reorder Level</Label>
                <Input
                  id="reorderLevel"
                  type="number"
                  value={formData.reorderLevel}
                  onChange={(e) => updateFormData('reorderLevel', parseInt(e.target.value) || 0)}
                  placeholder="10"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="reorderQuantity">Reorder Quantity</Label>
                <Input
                  id="reorderQuantity"
                  type="number"
                  value={formData.reorderQuantity}
                  onChange={(e) => updateFormData('reorderQuantity', parseInt(e.target.value) || 0)}
                  placeholder="50"
                />
              </div>
            </div>

            {/* Additional Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Condition</Label>
                <Select value={formData.condition} onValueChange={(value) => updateFormData('condition', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new">New</SelectItem>
                    <SelectItem value="used">Used</SelectItem>
                    <SelectItem value="refurbished">Refurbished</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="warranty">Warranty</Label>
                <Input
                  id="warranty"
                  value={formData.warranty}
                  onChange={(e) => updateFormData('warranty', e.target.value)}
                  placeholder="e.g., 1 year, 2 years, N/A"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => updateFormData('notes', e.target.value)}
                placeholder="Additional notes about this item"
                rows={3}
              />
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={formData.isActive}
                  onChange={(e) => updateFormData('isActive', e.target.checked)}
                  className="rounded"
                />
                <Label htmlFor="isActive">Active Item</Label>
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="isService"
                  checked={formData.isService}
                  onChange={(e) => updateFormData('isService', e.target.checked)}
                  className="rounded"
                />
                <Label htmlFor="isService">Service Item (not physical product)</Label>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t">
              <Button variant="outline" onClick={() => {
                setIsAddingItem(false);
                setIsEditingItem(false);
                resetForm();
              }}>
                Cancel
              </Button>
              <Button 
                onClick={isEditingItem ? handleEditItem : handleAddItem}
                className="bg-gradient-primary border-0"
              >
                {isEditingItem ? 'Update Item' : 'Add Item'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default InventoryManagement;
