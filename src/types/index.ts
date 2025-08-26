// Advanced Vehicle Service Tracking App - Comprehensive Types System
// Designed for professional POS tracking portal with logical flow

export type UserRole = 'admin' | 'office_manager';

// Enhanced Customer Types including bodaboda as requested
export type CustomerType = 'government' | 'ngo' | 'private' | 'personal' | 'bodaboda';

export type PersonalCustomerType = 'owner' | 'driver';
export type GovernmentCustomerType = 'ministry' | 'agency' | 'council' | 'parastatal';
export type NGOCustomerType = 'international' | 'local' | 'religious' | 'community';
export type PrivateCustomerType = 'company' | 'partnership' | 'sole_proprietorship';
export type BodabodaCustomerType = 'regular' | 'occasional' | 'new';

// Service and Order Types
export type ServiceCategory = 'car_service' | 'tire_service' | 'oil_change' | 'brake_service' | 'battery_service' | 'consultation' | 'parts_sales' | 'tire_sales' | 'general_repair' | 'emergency_service';

export type ServiceStatus = 'pending' | 'in_progress' | 'on_hold' | 'completed' | 'cancelled' | 'failed';
export type OrderStatus = 'created' | 'assigned' | 'in_progress' | 'quality_check' | 'completed' | 'delivered' | 'cancelled';
export type JobCardStatus = 'created' | 'assigned' | 'started' | 'parts_ordered' | 'in_progress' | 'testing' | 'completed' | 'on_hold';
export type InvoiceStatus = 'draft' | 'generated' | 'sent' | 'paid' | 'partial_paid' | 'overdue' | 'cancelled';
export type VisitStatus = 'arrived' | 'waiting' | 'in_service' | 'completed' | 'cancelled';

// Payment and Currency
export type Currency = 'TSH';
export type PaymentMethod = 'cash' | 'mobile_money' | 'bank_transfer' | 'cheque' | 'credit';
export type PaymentStatus = 'pending' | 'partial' | 'paid' | 'refunded' | 'failed';

// Inventory and Item Types
export type InventoryCategory = 'tire' | 'oil' | 'filter' | 'brake_pad' | 'battery' | 'parts' | 'tools' | 'consumables' | 'accessories';
export type ItemCondition = 'new' | 'used' | 'refurbished';
export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock' | 'discontinued';

// Priority Levels
export type Priority = 'low' | 'medium' | 'high' | 'urgent' | 'emergency';

// Time Tracking Interface
export interface TimeTracking {
  arrivalTime: Date;
  serviceStartTime?: Date;
  serviceEndTime?: Date;
  departureTime?: Date;
  estimatedDuration: number; // in minutes
  actualDuration?: number; // in minutes
  waitingTime?: number; // in minutes
  breakdowns?: Array<{
    activity: string;
    startTime: Date;
    endTime?: Date;
    duration?: number;
  }>;
}

// Enhanced Customer Interface
export interface Customer {
  id: string;
  customerNumber: string; // Auto-generated unique number
  
  // Basic Information
  firstName: string;
  lastName: string;
  fullName: string; // Computed field
  companyName?: string;
  type: CustomerType;
  subType?: GovernmentCustomerType | NGOCustomerType | PrivateCustomerType | PersonalCustomerType | BodabodaCustomerType;
  
  // Contact & Address
  phone: string;
  email?: string;
  alternativePhone?: string;
  address?: {
    street?: string;
    city?: string;
    district?: string;
    region?: string;
    country?: string;
    postalCode?: string;
  };
  
  // Business Information (for non-personal customers)
  businessRegistrationNumber?: string;
  taxId?: string;
  vatNumber?: string;
  contactPerson?: string;
  
  // Tracking & Analytics
  registrationDate: Date;
  lastVisitDate?: Date;
  totalVisits: number;
  totalOrders: number;
  totalSpent: number;
  averageOrderValue: number;
  preferredServices: ServiceCategory[];
  
  // Customer Relationship
  customerSince: Date;
  loyaltyLevel: 'new' | 'regular' | 'loyal' | 'vip';
  creditLimit?: number;
  paymentTerms?: string;
  
  // System fields
  isActive: boolean;
  isComplete: boolean;
  isDraft: boolean;
  notes?: string;
  tags?: string[]; // For categorization and search
  
  // Metadata
  createdBy: string; // User ID
  updatedBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Vehicle Information (Enhanced)
export interface VehicleInfo {
  id?: string;
  customerId?: string;
  make: string;
  model: string;
  year: number;
  plateNumber: string;
  color?: string;
  engineType?: string;
  engineSize?: string;
  fuelType?: 'petrol' | 'diesel' | 'hybrid' | 'electric';
  transmission?: 'manual' | 'automatic' | 'cvt';
  mileage?: number;
  vinNumber?: string;
  chassisNumber?: string;
  registrationExpiry?: Date;
  insuranceExpiry?: Date;
  lastServiceDate?: Date;
  nextServiceDue?: Date;
  notes?: string;
  isActive?: boolean;
}

// Enhanced Service Item
export interface ServiceItem {
  id: string;
  inventoryItemId?: string; // Link to inventory
  name: string;
  description?: string;
  category: InventoryCategory;
  brand?: string;
  model?: string;
  partNumber?: string;
  size?: string;
  specification?: string;
  condition: ItemCondition;
  quantity: number;
  unitPrice: number;
  discount?: number;
  discountType?: 'percentage' | 'fixed';
  totalPrice: number;
  taxRate?: number;
  taxAmount?: number;
  warranty?: string;
  supplier?: string;
  notes?: string;
  serialNumbers?: string[];
}

// Comprehensive Inventory Item
export interface InventoryItem {
  id: string;
  itemCode: string; // Unique item code
  name: string;
  description?: string;
  category: InventoryCategory;
  subCategory?: string;
  brand: string;
  model?: string;
  partNumber?: string;
  size?: string;
  specification?: string;
  
  // Pricing
  costPrice: number;
  sellingPrice: number;
  minimumPrice?: number;
  currency: Currency;
  
  // Stock Management
  currentStock: number;
  minimumStock: number;
  maximumStock?: number;
  reorderLevel: number;
  reorderQuantity: number;
  stockStatus: StockStatus;
  location?: string; // Warehouse location
  
  // Supplier Information
  supplier?: {
    name: string;
    contact?: string;
    email?: string;
    leadTime?: number; // days
  };
  
  // Metadata
  condition: ItemCondition;
  warranty?: string;
  isActive: boolean;
  isService: boolean; // true for services, false for physical items
  
  // Tracking
  createdBy: string;
  updatedBy?: string;
  createdAt: Date;
  updatedAt: Date;
  lastStockUpdate?: Date;
  
  // Analytics
  totalSold?: number;
  totalRevenue?: number;
  lastSaleDate?: Date;
  
  notes?: string;
  images?: string[];
  tags?: string[];
}

// Enhanced Order Interface (Core of the tracking system)
export interface Order {
  id: string;
  orderNumber: string; // Auto-generated unique order number
  
  // Customer Information
  customerId: string;
  customerInfo: Pick<Customer, 'firstName' | 'lastName' | 'phone' | 'type'>;
  
  // Order Details
  type: ServiceCategory;
  title: string;
  description?: string;
  priority: Priority;
  status: OrderStatus;
  
  // Vehicle Information (if applicable)
  vehicleInfo?: VehicleInfo;
  
  // Service Details
  serviceDetails?: {
    category: ServiceCategory;
    description: string;
    specialInstructions?: string;
    requiredSkills?: string[];
    estimatedDuration?: number;
  };
  
  // Items and Pricing
  items: ServiceItem[];
  subtotal: number;
  discountAmount?: number;
  taxAmount: number;
  totalAmount: number;
  currency: Currency;
  
  // Time Tracking
  timeTracking: TimeTracking;
  
  // Assignment
  assignedTo?: string; // User ID
  assignedTechnician?: {
    id: string;
    name: string;
    skills: string[];
  };
  
  // Status Tracking
  estimatedCompletion?: Date;
  actualCompletion?: Date;
  completionPercentage: number;
  
  // Quality and Completion
  qualityCheckPassed?: boolean;
  customerSatisfaction?: number; // 1-5 rating
  reasonForFailure?: string;
  completionNotes?: string;
  
  // Financial
  paymentStatus: PaymentStatus;
  paymentMethod?: PaymentMethod;
  paidAmount?: number;
  balanceAmount?: number;
  
  // Relationships
  jobCardId?: string;
  invoiceId?: string;
  
  // Metadata
  createdBy: string;
  updatedBy?: string;
  createdAt: Date;
  updatedAt: Date;
  
  // Additional tracking
  tags?: string[];
  internalNotes?: string;
  customerNotes?: string;
}

// Comprehensive Job Card (What needs to be done, who will do it)
export interface JobCard {
  id: string;
  jobCardNumber: string; // Auto-generated unique number
  
  // Linked Order
  orderId: string;
  customerId: string;
  
  // Assignment Details
  assignedTo: string; // User ID - WHO WILL DO IT
  assignedTechnician: {
    id: string;
    name: string;
    skills: string[];
    experience: string;
  };
  supervisorId?: string;
  
  // Work Details - WHAT NEEDS TO BE DONE
  workDescription: string;
  serviceType: ServiceCategory;
  workInstructions: string[];
  specialRequirements?: string[];
  safetyRequirements?: string[];
  qualityStandards?: string[];
  
  // Vehicle and Service Information
  vehicleInfo?: VehicleInfo;
  servicesRequired: Array<{
    serviceId: string;
    serviceName: string;
    description: string;
    estimatedTime: number;
    actualTime?: number;
    status: ServiceStatus;
    completedAt?: Date;
  }>;
  
  // Parts and Materials
  partsRequired: ServiceItem[];
  partsIssued: ServiceItem[];
  additionalPartsUsed?: ServiceItem[];
  
  // Progress Tracking
  status: JobCardStatus;
  priority: Priority;
  progressNotes: Array<{
    timestamp: Date;
    note: string;
    addedBy: string;
    status: JobCardStatus;
  }>;
  
  // Time Management
  timeTracking: TimeTracking;
  estimatedDuration: number;
  actualDuration?: number;
  
  // Quality Control
  qualityChecks: Array<{
    checkPoint: string;
    status: 'pending' | 'passed' | 'failed';
    checkedBy?: string;
    checkedAt?: Date;
    notes?: string;
  }>;
  
  // Completion Details
  workCompleted?: boolean;
  completionNotes?: string;
  customerApproval?: boolean;
  finalInspection?: {
    inspectedBy: string;
    inspectedAt: Date;
    passed: boolean;
    notes?: string;
  };
  
  // Issues and Delays
  issues?: Array<{
    issueType: string;
    description: string;
    reportedAt: Date;
    reportedBy: string;
    resolvedAt?: Date;
    resolution?: string;
  }>;
  
  // Metadata
  createdBy: string;
  updatedBy?: string;
  startedAt?: Date;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// Auto-Generated Invoice Interface
export interface Invoice {
  id: string;
  invoiceNumber: string; // Auto-generated unique invoice number
  
  // Source Information
  orderId: string;
  jobCardId?: string;
  customerId: string;
  
  // Customer Details (for invoice display)
  customerInfo: {
    name: string;
    companyName?: string;
    phone: string;
    email?: string;
    address?: string;
    taxId?: string;
    vatNumber?: string;
  };
  
  // Invoice Items (auto-populated from order)
  items: Array<{
    description: string;
    quantity: number;
    unitPrice: number;
    discount?: number;
    taxRate?: number;
    taxAmount?: number;
    totalAmount: number;
    category: InventoryCategory;
  }>;
  
  // Financial Details
  subtotal: number;
  discountAmount?: number;
  taxAmount: number;
  totalAmount: number;
  paidAmount?: number;
  balanceAmount?: number;
  currency: Currency;
  
  // Status and Dates
  status: InvoiceStatus;
  generatedAt: Date; // Auto-generated timestamp
  dueDate: Date;
  paidDate?: Date;
  sentDate?: Date;
  
  // Payment Tracking
  paymentStatus: PaymentStatus;
  paymentMethod?: PaymentMethod;
  paymentReference?: string;
  
  // Auto-generation Details
  generatedBy: string; // System or User ID
  generatedFromOrder: boolean;
  autoGenerated: boolean; // Always true for this system
  
  // Additional Information
  terms?: string;
  notes?: string;
  internalNotes?: string;
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
  
  // Tracking
  printedAt?: Date;
  emailedAt?: Date;
  deliveredAt?: Date;
}

// Visit Interface (When customer arrives at office)
export interface Visit {
  id: string;
  visitNumber: string; // Auto-generated
  
  // Customer Information
  customerId: string;
  customerName: string;
  customerType: CustomerType;
  isExistingCustomer: boolean;
  
  // Visit Details
  visitType: 'inquiry' | 'service' | 'sales' | 'pickup' | 'complaint';
  visitReason: string;
  priority: Priority;
  
  // Status and Time
  status: VisitStatus;
  timeTracking: TimeTracking;
  
  // Service Details (if applicable)
  serviceCategory?: ServiceCategory;
  serviceDetails?: {
    category: ServiceCategory;
    description: string;
    vehicleInfo?: VehicleInfo;
    estimatedCost?: number;
    estimatedDuration?: number;
  };
  
  // Sales Details (if applicable)
  salesDetails?: {
    productType: string;
    items?: ServiceItem[];
    quantity?: number;
    estimatedValue?: number;
  };
  
  // Outcome
  outcome?: 'order_created' | 'quote_provided' | 'no_action' | 'rescheduled' | 'cancelled';
  orderId?: string; // If order was created from this visit
  
  // Reception Details
  receivedBy: string; // User ID of reception/office staff
  handledBy?: string; // User ID who handled the service
  
  // Notes
  receptionNotes?: string;
  customerNotes?: string;
  internalNotes?: string;
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
}

// Dashboard Statistics (Advanced Analytics)
export interface DashboardStats {
  // Today's Metrics
  today: {
    orders: number;
    visits: number;
    completedServices: number;
    revenue: number;
    pendingOrders: number;
    activeJobCards: number;
    newCustomers: number;
  };
  
  // Weekly Metrics
  week: {
    orders: number;
    revenue: number;
    averageOrderValue: number;
    completionRate: number;
    customerSatisfaction: number;
  };
  
  // Monthly Metrics
  month: {
    orders: number;
    revenue: number;
    newCustomers: number;
    repeatCustomers: number;
    topServices: Array<{
      service: ServiceCategory;
      count: number;
      revenue: number;
    }>;
  };
  
  // Yearly Metrics
  year: {
    revenue: number;
    orders: number;
    customers: number;
    growth: number; // percentage
  };
  
  // Customer Analytics
  customers: {
    total: number;
    new: number;
    returning: number;
    byType: Record<CustomerType, number>;
    loyaltyDistribution: Record<'new' | 'regular' | 'loyal' | 'vip', number>;
  };
  
  // Inventory Analytics
  inventory: {
    totalItems: number;
    lowStockItems: number;
    outOfStockItems: number;
    totalValue: number;
    topSellingItems: Array<{
      itemId: string;
      name: string;
      quantitySold: number;
      revenue: number;
    }>;
  };
  
  // Operational Metrics
  operations: {
    averageServiceTime: number;
    onTimeCompletion: number;
    qualityScore: number;
    pendingJobCards: number;
    overdueOrders: number;
  };
}

// User Interface (Enhanced)
export interface User {
  id: string;
  employeeId: string;
  username: string;
  
  // Personal Information
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phone?: string;
  
  // Role and Permissions
  role: UserRole;
  permissions: string[];
  department?: string;
  position?: string;
  
  // Skills (for technicians)
  skills?: string[];
  experience?: string;
  certifications?: string[];
  
  // Status
  isActive: boolean;
  isOnline?: boolean;
  lastLogin?: Date;
  
  // Metadata
  hiredDate?: Date;
  createdAt: Date;
  updatedAt: Date;
  createdBy?: string;
  
  // Performance (for analytics)
  completedOrders?: number;
  averageRating?: number;
  efficiency?: number;
}

// System Configuration
export interface SystemConfig {
  currency: Currency;
  taxRate: number;
  businessInfo: {
    name: string;
    address: string;
    phone: string;
    email: string;
    website?: string;
    registrationNumber?: string;
    taxId?: string;
  };
  orderNumberPrefix: string;
  invoiceNumberPrefix: string;
  jobCardNumberPrefix: string;
  defaultPaymentTerms: string;
  autoGenerateInvoices: boolean;
  autoAssignJobCards: boolean;
}

// Search and Filter Interfaces
export interface CustomerSearchFilter {
  searchTerm?: string;
  customerType?: CustomerType;
  registrationDateFrom?: Date;
  registrationDateTo?: Date;
  totalSpentFrom?: number;
  totalSpentTo?: number;
  isActive?: boolean;
  tags?: string[];
}

export interface OrderSearchFilter {
  searchTerm?: string;
  status?: OrderStatus;
  dateFrom?: Date;
  dateTo?: Date;
  customerId?: string;
  assignedTo?: string;
  serviceCategory?: ServiceCategory;
  priority?: Priority;
  amountFrom?: number;
  amountTo?: number;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: string[];
  meta?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

// Customer Tracking Interface (for the tracking button functionality)
export interface CustomerTrackingInfo {
  customer: Customer;
  visits: Visit[];
  orders: Order[];
  jobCards: JobCard[];
  invoices: Invoice[];
  vehicles: VehicleInfo[];
  totalSpent: number;
  lastActivity: Date;
  timeline: Array<{
    date: Date;
    type: 'visit' | 'order' | 'jobcard' | 'invoice' | 'payment';
    description: string;
    amount?: number;
    status: string;
  }>;
}
