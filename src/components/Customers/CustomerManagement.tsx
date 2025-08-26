import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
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
  Filter,
  FileText,
  Clock,
  Trash2,
  MapPin,
  Building2,
  Shield,
  AlertCircle
} from "lucide-react";
import { useCustomerStore } from "@/hooks/useCustomerStore";
import { useVisitTracking } from "@/hooks/useVisitTracking";
import { usePermissions } from "@/contexts/AuthContext";
import { Customer, CustomerType } from "@/types";
import { MultiStepCustomerForm } from "./MultiStepCustomerForm";
import { toast } from "sonner";

const getCustomerTypeIcon = (type: CustomerType) => {
  switch (type) {
    case 'government': return <Building className="w-4 h-4" />;
    case 'ngo': return <Building2 className="w-4 h-4" />;
    case 'private': return <Building className="w-4 h-4" />;
    case 'personal': return <User className="w-4 h-4" />;
    default: return <User className="w-4 h-4" />;
  }
};

const getCustomerTypeBadge = (type: CustomerType) => {
  const colors = {
    government: 'bg-blue-100 text-blue-800 border-blue-200',
    ngo: 'bg-green-100 text-green-800 border-green-200', 
    private: 'bg-purple-100 text-purple-800 border-purple-200',
    personal: 'bg-orange-100 text-orange-800 border-orange-200',
  };
  
  return (
    <Badge className={colors[type]} variant="outline">
      {type.charAt(0).toUpperCase() + type.slice(1)}
    </Badge>
  );
};

const getSubTypeBadge = (subType: string) => {
  return (
    <Badge variant="secondary" className="text-xs">
      {subType.replace('_', ' ')}
    </Badge>
  );
};

export const CustomerManagement = () => {
  const { customers, drafts, getStats, searchCustomers, deleteDraft } = useCustomerStore();
  const { getCustomerVisits } = useVisitTracking();
  const { can, isAdmin, isOfficeManager } = usePermissions();
  
  const [isAddingCustomer, setIsAddingCustomer] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<CustomerType | 'all'>('all');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [editingDraftId, setEditingDraftId] = useState<string | undefined>();

  const stats = getStats();
  const filteredCustomers = searchCustomers(searchTerm).filter(customer => {
    return filterType === 'all' || customer.type === filterType;
  });

  // Check permissions
  const canCreateCustomers = can('create', 'customers');
  const canUpdateCustomers = can('update', 'customers');
  const canDeleteCustomers = can('delete', 'customers');

  const handleCustomerSuccess = (customer: Customer) => {
    toast.success(`Customer ${customer.firstName} ${customer.lastName} registered successfully!`);
    setIsAddingCustomer(false);
    setEditingDraftId(undefined);
  };

  const handleContinueDraft = (draftId: string) => {
    if (!canUpdateCustomers) {
      toast.error('You do not have permission to edit customer drafts');
      return;
    }
    setEditingDraftId(draftId);
    setIsAddingCustomer(true);
  };

  const handleDeleteDraft = (draftId: string) => {
    if (!canDeleteCustomers) {
      toast.error('You do not have permission to delete customer drafts');
      return;
    }
    deleteDraft(draftId);
    toast.success('Draft deleted successfully');
  };

  const renderCustomerDetails = (customer: Customer) => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm">
          <Eye className="w-4 h-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {getCustomerTypeIcon(customer.type)}
            {customer.firstName} {customer.lastName}
            {isAdmin && (
              <Badge variant="outline" className="text-xs">
                <Shield className="w-3 h-3 mr-1" />
                Admin View
              </Badge>
            )}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          {/* Basic Info */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium mb-2">Basic Information</h4>
              <div className="space-y-1 text-sm">
                <p><span className="font-medium">Name:</span> {customer.firstName} {customer.lastName}</p>
                {customer.companyName && (
                  <p><span className="font-medium">Company:</span> {customer.companyName}</p>
                )}
                <div className="flex items-center gap-2">
                  <span className="font-medium">Type:</span>
                  {getCustomerTypeBadge(customer.type)}
                  {customer.subType && getSubTypeBadge(customer.subType)}
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-medium mb-2">Contact Information</h4>
              <div className="space-y-1 text-sm">
                <p className="flex items-center gap-1">
                  <Phone className="w-3 h-3" />
                  {customer.phone}
                </p>
                {customer.email && (
                  <p className="flex items-center gap-1">
                    <Mail className="w-3 h-3" />
                    {customer.email}
                  </p>
                )}
                {customer.alternativePhone && (
                  <p className="flex items-center gap-1">
                    <Phone className="w-3 h-3" />
                    {customer.alternativePhone} (Alt)
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Address */}
          {customer.address && (
            <div>
              <h4 className="font-medium mb-2 flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Address
              </h4>
              <div className="text-sm text-muted-foreground">
                {[
                  customer.address.street,
                  customer.address.city,
                  customer.address.district,
                  customer.address.country
                ].filter(Boolean).join(', ')}
              </div>
            </div>
          )}

          {/* Business Info */}
          {customer.type !== 'personal' && (
            <div>
              <h4 className="font-medium mb-2 flex items-center gap-2">
                <Building2 className="w-4 h-4" />
                Business Information
              </h4>
              <div className="space-y-1 text-sm text-muted-foreground">
                {customer.businessRegistrationNumber && (
                  <p><span className="font-medium">Registration #:</span> {customer.businessRegistrationNumber}</p>
                )}
                {customer.taxId && (
                  <p><span className="font-medium">Tax ID:</span> {customer.taxId}</p>
                )}
                {customer.contactPerson && (
                  <p><span className="font-medium">Contact Person:</span> {customer.contactPerson}</p>
                )}
              </div>
            </div>
          )}

          {/* Visit History */}
          <div>
            <h4 className="font-medium mb-2 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Recent Visits
            </h4>
            <div className="text-sm text-muted-foreground">
              {getCustomerVisits(customer.id).length > 0 ? (
                <div className="space-y-2">
                  <p>{getCustomerVisits(customer.id).length} visits recorded</p>
                  {isAdmin && (
                    <div className="text-xs bg-muted/50 p-2 rounded">
                      <p><strong>Admin Info:</strong> Customer ID: {customer.id}</p>
                      <p>Registration Date: {customer.registrationDate.toLocaleDateString()}</p>
                    </div>
                  )}
                </div>
              ) : (
                <p>No visits recorded yet</p>
              )}
            </div>
          </div>

          {customer.notes && (
            <div>
              <h4 className="font-medium mb-2">Notes</h4>
              <p className="text-sm text-muted-foreground">{customer.notes}</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Customer Management</h1>
          <p className="text-muted-foreground">
            Manage customer registrations with comprehensive multi-step forms
          </p>
          {!canCreateCustomers && (
            <Alert className="mt-2">
              <AlertCircle className="w-4 h-4" />
              <AlertDescription>
                You have read-only access to customer information. Contact an administrator to create or modify customers.
              </AlertDescription>
            </Alert>
          )}
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search customers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-64"
            />
          </div>
          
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
            </SelectContent>
          </Select>

          {canCreateCustomers && (
            <Button 
              onClick={() => setIsAddingCustomer(true)} 
              className="bg-gradient-primary border-0"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Customer
            </Button>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="dashboard-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Customers</p>
                <p className="text-2xl font-bold">{stats.total}</p>
              </div>
              <Users className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Draft Registrations</p>
                <p className="text-2xl font-bold">{stats.drafts}</p>
              </div>
              <FileText className="w-8 h-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Government</p>
                <p className="text-2xl font-bold">{stats.byType.government || 0}</p>
              </div>
              <Building className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Recent (24h)</p>
                <p className="text-2xl font-bold">{stats.recentRegistrations}</p>
                {isAdmin && (
                  <p className="text-xs text-muted-foreground">Admin privileges active</p>
                )}
              </div>
              <Clock className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Draft Registrations */}
      {drafts.length > 0 && (
        <Card className="dashboard-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <FileText className="w-5 h-5 mr-2" />
              Draft Registrations ({drafts.length})
              {!canUpdateCustomers && (
                <Badge variant="outline" className="ml-2 text-xs">
                  Read Only
                </Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {drafts.map((draft) => (
                <div 
                  key={draft.id} 
                  className="flex items-center justify-between p-3 rounded-lg border border-orange-200 bg-orange-50/50"
                >
                  <div className="flex items-center space-x-3">
                    <FileText className="w-5 h-5 text-orange-600" />
                    <div>
                      <div className="font-medium">
                        {draft.data.firstName || 'Unnamed'} {draft.data.lastName || 'Customer'}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Step {draft.step} of 4 • Saved {draft.lastModified.toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {canUpdateCustomers ? (
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleContinueDraft(draft.id)}
                      >
                        Continue
                      </Button>
                    ) : (
                      <Button 
                        variant="outline" 
                        size="sm"
                        disabled
                        title="No edit permission"
                      >
                        View Only
                      </Button>
                    )}
                    {canDeleteCustomers && (
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleDeleteDraft(draft.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Customer List */}
      <Card className="dashboard-card">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Users className="w-5 h-5 mr-2" />
            Customer List ({filteredCustomers.length})
            {isOfficeManager && (
              <Badge variant="outline" className="ml-2 text-xs">
                <User className="w-3 h-3 mr-1" />
                Office Manager Access
              </Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {filteredCustomers.length > 0 ? (
            <div className="space-y-4">
              {filteredCustomers.map((customer) => (
                <div 
                  key={customer.id} 
                  className="flex items-center justify-between p-4 rounded-lg border border-border/50 hover:bg-accent/20 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      {getCustomerTypeIcon(customer.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-medium">{customer.firstName} {customer.lastName}</h3>
                        {getCustomerTypeBadge(customer.type)}
                        {customer.subType && getSubTypeBadge(customer.subType)}
                        {!customer.isComplete && (
                          <Badge variant="outline" className="text-xs bg-orange-50 text-orange-700 border-orange-200">
                            Incomplete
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
                        {customer.companyName && (
                          <span className="flex items-center gap-1">
                            <Building className="w-3 h-3" />
                            {customer.companyName}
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
                      {renderCustomerDetails(customer)}
                      {canUpdateCustomers && (
                        <Button variant="ghost" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                      )}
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
              {canCreateCustomers && (
                <Button onClick={() => setIsAddingCustomer(true)} className="bg-gradient-primary border-0">
                  <Plus className="w-4 h-4 mr-2" />
                  Add First Customer
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Multi-Step Customer Form */}
      {canCreateCustomers && (
        <MultiStepCustomerForm
          isOpen={isAddingCustomer}
          onClose={() => {
            setIsAddingCustomer(false);
            setEditingDraftId(undefined);
          }}
          draftId={editingDraftId}
          onSuccess={handleCustomerSuccess}
        />
      )}
    </div>
  );
};
