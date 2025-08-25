import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { 
  Plus, 
  Search, 
  Users, 
  Phone, 
  Mail, 
  Building, 
  User,
  Edit,
  Eye,
  Filter
} from "lucide-react";
import { useApp } from "@/contexts/AppContext";
import { Customer, CustomerType, PersonalCustomerType } from "@/types";

const getCustomerTypeIcon = (type: CustomerType) => {
  switch (type) {
    case 'government': return <Building className="w-4 h-4" />;
    case 'ngo': return <Building className="w-4 h-4" />;
    case 'private': return <Building className="w-4 h-4" />;
    case 'personal': return <User className="w-4 h-4" />;
    case 'bodaboda': return <User className="w-4 h-4" />;
    default: return <User className="w-4 h-4" />;
  }
};

const getCustomerTypeBadge = (type: CustomerType) => {
  const colors = {
    government: 'bg-blue-100 text-blue-800',
    ngo: 'bg-green-100 text-green-800', 
    private: 'bg-purple-100 text-purple-800',
    personal: 'bg-orange-100 text-orange-800',
    bodaboda: 'bg-yellow-100 text-yellow-800'
  };
  
  return (
    <Badge className={colors[type]} variant="outline">
      {type.charAt(0).toUpperCase() + type.slice(1)}
    </Badge>
  );
};

export const CustomerManagement = () => {
  const { customers, addCustomer, updateCustomer, searchTerm, selectedCustomer, setSelectedCustomer } = useApp();
  const [isAddingCustomer, setIsAddingCustomer] = useState(false);
  const [customerType, setCustomerType] = useState<CustomerType>('personal');
  const [personalType, setPersonalType] = useState<PersonalCustomerType>('owner');
  const [filterType, setFilterType] = useState<CustomerType | 'all'>('all');

  const [newCustomer, setNewCustomer] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    company: '',
    notes: ''
  });

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.phone.includes(searchTerm) ||
                         (customer.email && customer.email.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesFilter = filterType === 'all' || customer.type === filterType;
    
    return matchesSearch && matchesFilter;
  });

  const handleAddCustomer = () => {
    if (!newCustomer.name || !newCustomer.phone) return;

    const customerData = {
      ...newCustomer,
      type: customerType,
      personalType: customerType === 'personal' ? personalType : undefined,
    };

    addCustomer(customerData);
    setNewCustomer({ name: '', phone: '', email: '', address: '', company: '', notes: '' });
    setIsAddingCustomer(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Customer Management</h1>
          <p className="text-muted-foreground">
            Manage all your customers and their information
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Select value={filterType} onValueChange={(value) => setFilterType(value as CustomerType | 'all')}>
            <SelectTrigger className="w-48">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Filter by type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Customers</SelectItem>
              <SelectItem value="government">Government</SelectItem>
              <SelectItem value="ngo">NGO</SelectItem>
              <SelectItem value="private">Private</SelectItem>
              <SelectItem value="personal">Personal</SelectItem>
              <SelectItem value="bodaboda">Bodaboda</SelectItem>
            </SelectContent>
          </Select>

          <Dialog open={isAddingCustomer} onOpenChange={setIsAddingCustomer}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-primary border-0">
                <Plus className="w-4 h-4 mr-2" />
                Add Customer
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add New Customer</DialogTitle>
              </DialogHeader>
              <div className="space-y-6">
                {/* Customer Type Selection */}
                <div className="space-y-2">
                  <Label>Customer Type</Label>
                  <Select value={customerType} onValueChange={(value) => setCustomerType(value as CustomerType)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="government">Government</SelectItem>
                      <SelectItem value="ngo">NGO</SelectItem>
                      <SelectItem value="private">Private Company</SelectItem>
                      <SelectItem value="personal">Personal</SelectItem>
                      <SelectItem value="bodaboda">Bodaboda</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Personal Customer Sub-type */}
                {customerType === 'personal' && (
                  <div className="space-y-2">
                    <Label>Personal Type</Label>
                    <Select value={personalType} onValueChange={(value) => setPersonalType(value as PersonalCustomerType)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="owner">Car Owner</SelectItem>
                        <SelectItem value="driver">Driver (Bringing car for service)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={newCustomer.name}
                      onChange={(e) => setNewCustomer(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Enter full name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      value={newCustomer.phone}
                      onChange={(e) => setNewCustomer(prev => ({ ...prev, phone: e.target.value }))}
                      placeholder="+255..."
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={newCustomer.email}
                      onChange={(e) => setNewCustomer(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="email@example.com"
                    />
                  </div>
                  {(customerType === 'government' || customerType === 'ngo' || customerType === 'private') && (
                    <div className="space-y-2">
                      <Label htmlFor="company">Company/Organization</Label>
                      <Input
                        id="company"
                        value={newCustomer.company}
                        onChange={(e) => setNewCustomer(prev => ({ ...prev, company: e.target.value }))}
                        placeholder="Company name"
                      />
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Textarea
                    id="address"
                    value={newCustomer.address}
                    onChange={(e) => setNewCustomer(prev => ({ ...prev, address: e.target.value }))}
                    placeholder="Full address"
                    rows={2}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea
                    id="notes"
                    value={newCustomer.notes}
                    onChange={(e) => setNewCustomer(prev => ({ ...prev, notes: e.target.value }))}
                    placeholder="Additional notes about the customer"
                    rows={3}
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t">
                  <Button variant="outline" onClick={() => setIsAddingCustomer(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddCustomer} className="bg-gradient-primary border-0">
                    Add Customer
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="dashboard-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Customers</p>
                <p className="text-2xl font-bold">{customers.length}</p>
              </div>
              <Users className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Government</p>
                <p className="text-2xl font-bold">{customers.filter(c => c.type === 'government').length}</p>
              </div>
              <Building className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Personal</p>
                <p className="text-2xl font-bold">{customers.filter(c => c.type === 'personal').length}</p>
              </div>
              <User className="w-8 h-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Bodaboda</p>
                <p className="text-2xl font-bold">{customers.filter(c => c.type === 'bodaboda').length}</p>
              </div>
              <User className="w-8 h-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Customer List */}
      <Card className="dashboard-card">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Users className="w-5 h-5 mr-2" />
            Customer List ({filteredCustomers.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {filteredCustomers.length > 0 ? (
            <div className="space-y-4">
              {filteredCustomers.map((customer) => (
                <div 
                  key={customer.id} 
                  className="flex items-center justify-between p-4 rounded-lg border border-border/50 hover:bg-accent/20 transition-colors cursor-pointer"
                  onClick={() => setSelectedCustomer(customer)}
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      {getCustomerTypeIcon(customer.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-medium">{customer.name}</h3>
                        {getCustomerTypeBadge(customer.type)}
                        {customer.personalType && (
                          <Badge variant="outline" className="text-xs">
                            {customer.personalType}
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Phone className="w-3 h-3" />
                          {customer.phone}
                        </span>
                        {customer.email && (
                          <span className="flex items-center gap-1">
                            <Mail className="w-3 h-3" />
                            {customer.email}
                          </span>
                        )}
                        {customer.company && (
                          <span className="flex items-center gap-1">
                            <Building className="w-3 h-3" />
                            {customer.company}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right text-sm">
                      <div className="font-medium">{customer.totalOrders} orders</div>
                      <div className="text-muted-foreground">
                        TSh {customer.totalSpent.toLocaleString()}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Users className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="text-lg font-medium mb-2">No customers found</h3>
              <p className="text-muted-foreground mb-4">
                {searchTerm ? 'No customers match your search criteria' : 'Start by adding your first customer'}
              </p>
              <Button onClick={() => setIsAddingCustomer(true)} className="bg-gradient-primary border-0">
                <Plus className="w-4 h-4 mr-2" />
                Add First Customer
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};