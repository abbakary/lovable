import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  DollarSign, 
  ShoppingCart, 
  Clipboard, 
  FileText, 
  Car, 
  Clock, 
  TrendingUp, 
  Activity, 
  Eye, 
  Edit, 
  Download,
  Printer,
  Share,
  Building2,
  Target,
  CheckCircle,
  AlertCircle,
  Timer,
  CreditCard
} from "lucide-react";
import { Customer, Order, JobCard, Invoice, Visit, VehicleInfo, CustomerTrackingInfo } from "@/types";

interface CustomerTrackingSystemProps {
  isOpen: boolean;
  onClose: () => void;
  customerId?: string;
  onCustomerSelect?: (customer: Customer) => void;
}

const CustomerTrackingSystem: React.FC<CustomerTrackingSystemProps> = ({
  isOpen,
  onClose,
  customerId,
  onCustomerSelect
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [trackingInfo, setTrackingInfo] = useState<CustomerTrackingInfo | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [searchResults, setSearchResults] = useState<Customer[]>([]);
  const [activeTab, setActiveTab] = useState('overview');

  // Load customer data if customerId is provided
  useEffect(() => {
    if (customerId && isOpen) {
      loadCustomerTrackingInfo(customerId);
    }
  }, [customerId, isOpen]);

  // Mock function to load comprehensive customer tracking info
  const loadCustomerTrackingInfo = async (id: string) => {
    setIsLoading(true);
    try {
      // Mock data - replace with real API call
      const mockTrackingInfo: CustomerTrackingInfo = {
        customer: {
          id: id,
          customerNumber: 'CUST-2024-0156',
          firstName: 'John',
          lastName: 'Mwalimu',
          fullName: 'John Mwalimu',
          phone: '+255 789 123 456',
          email: 'john.mwalimu@email.com',
          type: 'personal',
          subType: 'owner',
          address: {
            street: 'Uhuru Street 123',
            city: 'Dar es Salaam',
            district: 'Kinondoni',
            country: 'Tanzania'
          },
          registrationDate: new Date('2024-01-15'),
          lastVisitDate: new Date('2024-12-18'),
          totalVisits: 15,
          totalOrders: 12,
          totalSpent: 3450000,
          averageOrderValue: 287500,
          preferredServices: ['tire_service', 'car_service'],
          customerSince: new Date('2024-01-15'),
          loyaltyLevel: 'loyal',
          isActive: true,
          isComplete: true,
          isDraft: false,
          createdBy: 'admin',
          createdAt: new Date('2024-01-15'),
          updatedAt: new Date('2024-12-18')
        },
        visits: [
          {
            id: 'visit1',
            visitNumber: 'VIS-2024-0234',
            customerId: id,
            customerName: 'John Mwalimu',
            customerType: 'personal',
            isExistingCustomer: true,
            visitType: 'service',
            visitReason: 'Tire replacement service',
            priority: 'medium',
            status: 'completed',
            timeTracking: {
              arrivalTime: new Date('2024-12-18T09:00:00'),
              serviceStartTime: new Date('2024-12-18T09:15:00'),
              serviceEndTime: new Date('2024-12-18T11:30:00'),
              departureTime: new Date('2024-12-18T11:45:00'),
              estimatedDuration: 120,
              actualDuration: 135,
              waitingTime: 15
            },
            serviceCategory: 'tire_service',
            outcome: 'order_created',
            orderId: 'order1',
            receivedBy: 'reception1',
            createdAt: new Date('2024-12-18T09:00:00'),
            updatedAt: new Date('2024-12-18T11:45:00'),
            completedAt: new Date('2024-12-18T11:45:00')
          }
        ],
        orders: [
          {
            id: 'order1',
            orderNumber: 'ORD-20241218-0156',
            customerId: id,
            customerInfo: {
              firstName: 'John',
              lastName: 'Mwalimu',
              phone: '+255 789 123 456',
              type: 'personal'
            },
            type: 'tire_service',
            title: 'Tire Service - Michelin Replacement',
            description: 'Replace 4 tires with Michelin 195/65R15',
            priority: 'medium',
            status: 'completed',
            items: [
              {
                id: 'item1',
                name: 'Michelin Tire 195/65R15',
                category: 'tire',
                brand: 'Michelin',
                condition: 'new',
                quantity: 4,
                unitPrice: 180000,
                totalPrice: 720000
              }
            ],
            subtotal: 720000,
            taxAmount: 129600,
            totalAmount: 849600,
            currency: 'TSH',
            timeTracking: {
              arrivalTime: new Date('2024-12-18T09:00:00'),
              serviceStartTime: new Date('2024-12-18T09:15:00'),
              serviceEndTime: new Date('2024-12-18T11:30:00'),
              departureTime: new Date('2024-12-18T11:45:00'),
              estimatedDuration: 120,
              actualDuration: 135
            },
            completionPercentage: 100,
            paymentStatus: 'paid',
            jobCardId: 'jobcard1',
            invoiceId: 'invoice1',
            createdBy: 'admin',
            createdAt: new Date('2024-12-18T09:00:00'),
            updatedAt: new Date('2024-12-18T11:45:00')
          }
        ],
        jobCards: [
          {
            id: 'jobcard1',
            jobCardNumber: 'JC-20241218-0156',
            orderId: 'order1',
            customerId: id,
            assignedTo: 'tech1',
            assignedTechnician: {
              id: 'tech1',
              name: 'David Kibe',
              skills: ['tire_service', 'wheel_alignment'],
              experience: '5 years'
            },
            workDescription: 'Replace 4 Michelin tires with proper alignment',
            serviceType: 'tire_service',
            workInstructions: [
              'Remove old tires carefully',
              'Inspect rims for damage',
              'Mount new Michelin tires',
              'Balance wheels properly',
              'Check tire pressure'
            ],
            status: 'completed',
            priority: 'medium',
            progressNotes: [
              {
                timestamp: new Date('2024-12-18T09:15:00'),
                note: 'Started tire replacement service',
                addedBy: 'tech1',
                status: 'started'
              },
              {
                timestamp: new Date('2024-12-18T11:30:00'),
                note: 'All tires replaced and balanced successfully',
                addedBy: 'tech1',
                status: 'completed'
              }
            ],
            timeTracking: {
              arrivalTime: new Date('2024-12-18T09:00:00'),
              serviceStartTime: new Date('2024-12-18T09:15:00'),
              serviceEndTime: new Date('2024-12-18T11:30:00'),
              estimatedDuration: 120,
              actualDuration: 135
            },
            estimatedDuration: 120,
            actualDuration: 135,
            partsRequired: [],
            partsIssued: [],
            qualityChecks: [
              { checkPoint: 'Tire mounting', status: 'passed', checkedBy: 'tech1', checkedAt: new Date('2024-12-18T11:25:00') },
              { checkPoint: 'Wheel balance', status: 'passed', checkedBy: 'tech1', checkedAt: new Date('2024-12-18T11:28:00') },
              { checkPoint: 'Test drive', status: 'passed', checkedBy: 'tech1', checkedAt: new Date('2024-12-18T11:35:00') }
            ],
            workCompleted: true,
            completionNotes: 'All tires replaced successfully with proper alignment',
            customerApproval: true,
            createdBy: 'system',
            startedAt: new Date('2024-12-18T09:15:00'),
            completedAt: new Date('2024-12-18T11:30:00'),
            createdAt: new Date('2024-12-18T09:00:00'),
            updatedAt: new Date('2024-12-18T11:30:00')
          }
        ],
        invoices: [
          {
            id: 'invoice1',
            invoiceNumber: 'INV-20241218-0156',
            orderId: 'order1',
            jobCardId: 'jobcard1',
            customerId: id,
            customerInfo: {
              name: 'John Mwalimu',
              phone: '+255 789 123 456',
              email: 'john.mwalimu@email.com',
              address: 'Uhuru Street 123, Dar es Salaam'
            },
            items: [
              {
                description: 'Michelin Tire 195/65R15',
                quantity: 4,
                unitPrice: 180000,
                taxRate: 0.18,
                taxAmount: 129600,
                totalAmount: 849600,
                category: 'tire'
              }
            ],
            subtotal: 720000,
            taxAmount: 129600,
            totalAmount: 849600,
            paidAmount: 849600,
            balanceAmount: 0,
            currency: 'TSH',
            status: 'paid',
            generatedAt: new Date('2024-12-18T11:30:00'),
            dueDate: new Date('2024-12-28T11:30:00'),
            paidDate: new Date('2024-12-18T11:45:00'),
            paymentStatus: 'paid',
            paymentMethod: 'mobile_money',
            generatedBy: 'system',
            generatedFromOrder: true,
            autoGenerated: true,
            createdAt: new Date('2024-12-18T11:30:00'),
            updatedAt: new Date('2024-12-18T11:45:00')
          }
        ],
        vehicles: [
          {
            id: 'vehicle1',
            customerId: id,
            make: 'Toyota',
            model: 'Corolla',
            year: 2018,
            plateNumber: 'T123ABC',
            color: 'Silver',
            engineType: '1.8L',
            fuelType: 'petrol',
            transmission: 'automatic',
            mileage: 85000,
            lastServiceDate: new Date('2024-12-18'),
            nextServiceDue: new Date('2025-06-18'),
            isActive: true
          }
        ],
        totalSpent: 3450000,
        lastActivity: new Date('2024-12-18T11:45:00'),
        timeline: [
          {
            date: new Date('2024-12-18T11:45:00'),
            type: 'invoice',
            description: 'Invoice INV-20241218-0156 paid via mobile money',
            amount: 849600,
            status: 'paid'
          },
          {
            date: new Date('2024-12-18T11:30:00'),
            type: 'jobcard',
            description: 'Job card JC-20241218-0156 completed',
            status: 'completed'
          },
          {
            date: new Date('2024-12-18T09:00:00'),
            type: 'visit',
            description: 'Customer visited for tire service',
            status: 'completed'
          }
        ]
      };

      setTrackingInfo(mockTrackingInfo);
      setSelectedCustomer(mockTrackingInfo.customer);
    } catch (error) {
      console.error('Error loading customer tracking info:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Search customers
  const searchCustomers = async (term: string) => {
    if (term.length < 2) {
      setSearchResults([]);
      return;
    }

    // Mock search - replace with real API call
    const mockResults: Customer[] = [
      {
        id: '1',
        customerNumber: 'CUST-2024-0156',
        firstName: 'John',
        lastName: 'Mwalimu',
        fullName: 'John Mwalimu',
        phone: '+255 789 123 456',
        email: 'john.mwalimu@email.com',
        type: 'personal',
        registrationDate: new Date('2024-01-15'),
        totalOrders: 12,
        totalSpent: 3450000,
        averageOrderValue: 287500,
        preferredServices: ['tire_service'],
        customerSince: new Date('2024-01-15'),
        loyaltyLevel: 'loyal',
        isActive: true,
        isComplete: true,
        isDraft: false,
        createdBy: 'admin',
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date('2024-12-18')
      }
    ];

    const filtered = mockResults.filter(customer =>
      customer.fullName.toLowerCase().includes(term.toLowerCase()) ||
      customer.phone.includes(term) ||
      customer.customerNumber.toLowerCase().includes(term.toLowerCase())
    );

    setSearchResults(filtered);
  };

  const handleCustomerSelect = (customer: Customer) => {
    setSelectedCustomer(customer);
    loadCustomerTrackingInfo(customer.id);
    if (onCustomerSelect) {
      onCustomerSelect(customer);
    }
  };

  const formatCurrency = (amount: number) => {
    return `TSh ${amount.toLocaleString()}`;
  };

  const getStatusBadge = (status: string, type: 'order' | 'jobcard' | 'invoice' | 'visit' = 'order') => {
    const colors = {
      order: {
        created: 'bg-blue-100 text-blue-800',
        assigned: 'bg-yellow-100 text-yellow-800',
        in_progress: 'bg-orange-100 text-orange-800',
        completed: 'bg-green-100 text-green-800',
        cancelled: 'bg-red-100 text-red-800',
      },
      jobcard: {
        created: 'bg-gray-100 text-gray-800',
        assigned: 'bg-blue-100 text-blue-800',
        started: 'bg-yellow-100 text-yellow-800',
        in_progress: 'bg-orange-100 text-orange-800',
        completed: 'bg-green-100 text-green-800',
        on_hold: 'bg-red-100 text-red-800',
      },
      invoice: {
        draft: 'bg-gray-100 text-gray-800',
        generated: 'bg-blue-100 text-blue-800',
        sent: 'bg-yellow-100 text-yellow-800',
        paid: 'bg-green-100 text-green-800',
        overdue: 'bg-red-100 text-red-800',
      },
      visit: {
        arrived: 'bg-blue-100 text-blue-800',
        waiting: 'bg-yellow-100 text-yellow-800',
        in_service: 'bg-orange-100 text-orange-800',
        completed: 'bg-green-100 text-green-800',
        cancelled: 'bg-red-100 text-red-800',
      }
    };
    
    return (
      <Badge className={colors[type][status] || 'bg-gray-100 text-gray-800'}>
        {status.replace('_', ' ')}
      </Badge>
    );
  };

  const getLoyaltyBadge = (level: string) => {
    const colors = {
      new: 'bg-blue-100 text-blue-800',
      regular: 'bg-green-100 text-green-800',
      loyal: 'bg-purple-100 text-purple-800',
      vip: 'bg-red-100 text-red-800'
    };
    
    return (
      <Badge className={colors[level] || 'bg-gray-100 text-gray-800'}>
        {level.toUpperCase()}
      </Badge>
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-7xl max-h-[95vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Target className="w-5 h-5" />
            Customer Tracking System
            {selectedCustomer && (
              <Badge variant="outline" className="ml-2">
                {selectedCustomer.customerNumber}
              </Badge>
            )}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Search Section */}
          {!selectedCustomer && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Search className="w-5 h-5 mr-2" />
                  Search Customer
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      placeholder="Search by name, phone, or customer number..."
                      value={searchTerm}
                      onChange={(e) => {
                        setSearchTerm(e.target.value);
                        searchCustomers(e.target.value);
                      }}
                      className="pl-10"
                    />
                  </div>

                  {searchResults.length > 0 && (
                    <div className="space-y-2 max-h-60 overflow-y-auto">
                      {searchResults.map((customer) => (
                        <div
                          key={customer.id}
                          className="flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer"
                          onClick={() => handleCustomerSelect(customer)}
                        >
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                              <User className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                              <div className="font-medium">{customer.fullName}</div>
                              <div className="text-sm text-muted-foreground">
                                {customer.customerNumber} • {customer.phone}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-medium">{formatCurrency(customer.totalSpent)}</div>
                            <div className="text-sm text-muted-foreground">
                              {customer.totalOrders} orders
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Customer Tracking Information */}
          {selectedCustomer && trackingInfo && (
            <div className="space-y-6">
              {/* Customer Overview */}
              <Card className="bg-gradient-to-r from-blue-50 to-purple-50">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center">
                      <User className="w-5 h-5 mr-2" />
                      Customer Overview
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      {getLoyaltyBadge(trackingInfo.customer.loyaltyLevel)}
                      <Button variant="outline" size="sm" onClick={() => setSelectedCustomer(null)}>
                        <Search className="w-4 h-4 mr-2" />
                        Search Another
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Basic Info */}
                    <div>
                      <h4 className="font-semibold mb-3">Customer Information</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4 text-muted-foreground" />
                          <span>{trackingInfo.customer.fullName}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4 text-muted-foreground" />
                          <span>{trackingInfo.customer.phone}</span>
                        </div>
                        {trackingInfo.customer.email && (
                          <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-muted-foreground" />
                            <span>{trackingInfo.customer.email}</span>
                          </div>
                        )}
                        {trackingInfo.customer.address && (
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-muted-foreground" />
                            <span>
                              {Object.values(trackingInfo.customer.address).filter(Boolean).join(', ')}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Statistics */}
                    <div>
                      <h4 className="font-semibold mb-3">Customer Statistics</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Customer Since:</span>
                          <span>{trackingInfo.customer.customerSince.toLocaleDateString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Total Orders:</span>
                          <span className="font-medium">{trackingInfo.customer.totalOrders}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Total Spent:</span>
                          <span className="font-medium">{formatCurrency(trackingInfo.customer.totalSpent)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Average Order:</span>
                          <span className="font-medium">{formatCurrency(trackingInfo.customer.averageOrderValue)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Last Visit:</span>
                          <span>{trackingInfo.customer.lastVisitDate?.toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>

                    {/* Quick Actions */}
                    <div>
                      <h4 className="font-semibold mb-3">Quick Actions</h4>
                      <div className="space-y-2">
                        <Button className="w-full justify-start" variant="outline" size="sm">
                          <Plus className="w-4 h-4 mr-2" />
                          New Order
                        </Button>
                        <Button className="w-full justify-start" variant="outline" size="sm">
                          <Edit className="w-4 h-4 mr-2" />
                          Edit Customer
                        </Button>
                        <Button className="w-full justify-start" variant="outline" size="sm">
                          <Printer className="w-4 h-4 mr-2" />
                          Print Summary
                        </Button>
                        <Button className="w-full justify-start" variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          Export Data
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Detailed Tracking Tabs */}
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-6">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="orders">Orders ({trackingInfo.orders.length})</TabsTrigger>
                  <TabsTrigger value="jobcards">Job Cards ({trackingInfo.jobCards.length})</TabsTrigger>
                  <TabsTrigger value="invoices">Invoices ({trackingInfo.invoices.length})</TabsTrigger>
                  <TabsTrigger value="vehicles">Vehicles ({trackingInfo.vehicles.length})</TabsTrigger>
                  <TabsTrigger value="timeline">Timeline</TabsTrigger>
                </TabsList>

                {/* Overview Tab */}
                <TabsContent value="overview" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-muted-foreground">Total Revenue</p>
                            <p className="text-2xl font-bold">{formatCurrency(trackingInfo.totalSpent)}</p>
                          </div>
                          <DollarSign className="w-8 h-8 text-green-500" />
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-muted-foreground">Total Orders</p>
                            <p className="text-2xl font-bold">{trackingInfo.orders.length}</p>
                          </div>
                          <ShoppingCart className="w-8 h-8 text-blue-500" />
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-muted-foreground">Total Visits</p>
                            <p className="text-2xl font-bold">{trackingInfo.visits.length}</p>
                          </div>
                          <Clock className="w-8 h-8 text-purple-500" />
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Recent Activity */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {trackingInfo.timeline.slice(0, 5).map((activity, index) => (
                          <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex items-center space-x-3">
                              <div className="w-2 h-2 rounded-full bg-blue-500" />
                              <div>
                                <p className="font-medium text-sm">{activity.description}</p>
                                <p className="text-xs text-muted-foreground">
                                  {activity.date.toLocaleDateString()} at {activity.date.toLocaleTimeString()}
                                </p>
                              </div>
                            </div>
                            <div className="text-right">
                              {activity.amount && (
                                <p className="font-medium">{formatCurrency(activity.amount)}</p>
                              )}
                              {getStatusBadge(activity.status, activity.type as any)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Orders Tab */}
                <TabsContent value="orders">
                  <Card>
                    <CardHeader>
                      <CardTitle>Order History</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {trackingInfo.orders.map((order) => (
                          <div key={order.id} className="p-4 border rounded-lg">
                            <div className="flex items-center justify-between mb-3">
                              <div>
                                <h4 className="font-medium">{order.title}</h4>
                                <p className="text-sm text-muted-foreground">{order.orderNumber}</p>
                              </div>
                              <div className="text-right">
                                <p className="font-medium">{formatCurrency(order.totalAmount)}</p>
                                {getStatusBadge(order.status, 'order')}
                              </div>
                            </div>
                            <div className="text-sm text-muted-foreground">
                              <p>Created: {order.createdAt.toLocaleDateString()}</p>
                              {order.completionPercentage === 100 && (
                                <p>Completed: {order.updatedAt.toLocaleDateString()}</p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Job Cards Tab */}
                <TabsContent value="jobcards">
                  <Card>
                    <CardHeader>
                      <CardTitle>Job Card History</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {trackingInfo.jobCards.map((jobCard) => (
                          <div key={jobCard.id} className="p-4 border rounded-lg">
                            <div className="flex items-center justify-between mb-3">
                              <div>
                                <h4 className="font-medium">{jobCard.workDescription}</h4>
                                <p className="text-sm text-muted-foreground">{jobCard.jobCardNumber}</p>
                                <p className="text-sm text-muted-foreground">
                                  Technician: {jobCard.assignedTechnician.name}
                                </p>
                              </div>
                              <div className="text-right">
                                {getStatusBadge(jobCard.status, 'jobcard')}
                                <p className="text-sm text-muted-foreground mt-1">
                                  {jobCard.actualDuration ? `${jobCard.actualDuration} min` : `Est. ${jobCard.estimatedDuration} min`}
                                </p>
                              </div>
                            </div>
                            {jobCard.completionNotes && (
                              <p className="text-sm text-muted-foreground mt-2">
                                Notes: {jobCard.completionNotes}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Invoices Tab */}
                <TabsContent value="invoices">
                  <Card>
                    <CardHeader>
                      <CardTitle>Invoice History</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {trackingInfo.invoices.map((invoice) => (
                          <div key={invoice.id} className="p-4 border rounded-lg">
                            <div className="flex items-center justify-between mb-3">
                              <div>
                                <h4 className="font-medium">{invoice.invoiceNumber}</h4>
                                <p className="text-sm text-muted-foreground">
                                  Generated: {invoice.generatedAt.toLocaleDateString()}
                                </p>
                                {invoice.paidDate && (
                                  <p className="text-sm text-muted-foreground">
                                    Paid: {invoice.paidDate.toLocaleDateString()}
                                  </p>
                                )}
                              </div>
                              <div className="text-right">
                                <p className="font-medium">{formatCurrency(invoice.totalAmount)}</p>
                                {getStatusBadge(invoice.status, 'invoice')}
                                {invoice.paymentMethod && (
                                  <p className="text-xs text-muted-foreground mt-1">
                                    via {invoice.paymentMethod.replace('_', ' ')}
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Vehicles Tab */}
                <TabsContent value="vehicles">
                  <Card>
                    <CardHeader>
                      <CardTitle>Vehicle Information</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {trackingInfo.vehicles.map((vehicle) => (
                          <div key={vehicle.id} className="p-4 border rounded-lg">
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center space-x-3">
                                <Car className="w-8 h-8 text-blue-500" />
                                <div>
                                  <h4 className="font-medium">
                                    {vehicle.make} {vehicle.model} ({vehicle.year})
                                  </h4>
                                  <p className="text-sm text-muted-foreground">
                                    Plate: {vehicle.plateNumber} • Color: {vehicle.color}
                                  </p>
                                </div>
                              </div>
                              <Badge variant="outline">
                                {vehicle.mileage?.toLocaleString()} km
                              </Badge>
                            </div>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="text-muted-foreground">Engine:</span> {vehicle.engineType}
                              </div>
                              <div>
                                <span className="text-muted-foreground">Fuel:</span> {vehicle.fuelType}
                              </div>
                              {vehicle.lastServiceDate && (
                                <div>
                                  <span className="text-muted-foreground">Last Service:</span> {vehicle.lastServiceDate.toLocaleDateString()}
                                </div>
                              )}
                              {vehicle.nextServiceDue && (
                                <div>
                                  <span className="text-muted-foreground">Next Service:</span> {vehicle.nextServiceDue.toLocaleDateString()}
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Timeline Tab */}
                <TabsContent value="timeline">
                  <Card>
                    <CardHeader>
                      <CardTitle>Activity Timeline</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {trackingInfo.timeline.map((activity, index) => (
                          <div key={index} className="flex items-start space-x-4">
                            <div className="flex flex-col items-center">
                              <div className="w-3 h-3 rounded-full bg-blue-500" />
                              {index < trackingInfo.timeline.length - 1 && (
                                <div className="w-px h-8 bg-gray-200 mt-2" />
                              )}
                            </div>
                            <div className="flex-1 pb-4">
                              <div className="flex items-center justify-between">
                                <p className="font-medium">{activity.description}</p>
                                {activity.amount && (
                                  <p className="font-medium">{formatCurrency(activity.amount)}</p>
                                )}
                              </div>
                              <div className="flex items-center gap-2 mt-1">
                                <p className="text-sm text-muted-foreground">
                                  {activity.date.toLocaleDateString()} at {activity.date.toLocaleTimeString()}
                                </p>
                                {getStatusBadge(activity.status, activity.type as any)}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          )}

          {isLoading && (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500" />
              <span className="ml-3">Loading customer tracking information...</span>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CustomerTrackingSystem;
