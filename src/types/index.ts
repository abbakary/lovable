// Core Types for Vehicle Service Tracking App

export type UserRole = 'admin' | 'office_manager';

export type CustomerType = 'government' | 'ngo' | 'private' | 'personal';

export type PersonalCustomerType = 'owner' | 'driver';

export type GovernmentCustomerType = 'ministry' | 'agency' | 'council' | 'parastatal';

export type NGOCustomerType = 'international' | 'local' | 'religious' | 'community';

export type PrivateCustomerType = 'company' | 'partnership' | 'sole_proprietorship';

export type VisitType = 'ask' | 'service' | 'sales';

export type ServiceCategory = 'car_service' | 'tire_purchase' | 'inquiry';

export type ServiceStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled';

export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';

export type VisitStatus = 'arrived' | 'in_progress' | 'completed' | 'cancelled';

export interface CustomerSubTypes {
  government: GovernmentCustomerType;
  ngo: NGOCustomerType;
  private: PrivateCustomerType;
  personal: PersonalCustomerType;
}

export interface Visit {
  id: string;
  customerId: string;
  customerName: string;
  type: VisitType;
  status: VisitStatus;
  arrivalTime: Date;
  departureTime?: Date;
  estimatedDuration?: number; // in minutes
  actualDuration?: number;
  desiredService?: string; // for service visits
  salesDetails?: {
    productType: string;
    quantity?: number;
    estimatedValue?: number;
  };
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Customer {
  id: string;
  // Basic Information
  firstName: string;
  lastName: string;
  companyName?: string;
  type: CustomerType;
  subType?: GovernmentCustomerType | NGOCustomerType | PrivateCustomerType | PersonalCustomerType;
  
  // Contact & Address
  phone: string;
  email?: string;
  alternativePhone?: string;
  address?: {
    street?: string;
    city?: string;
    district?: string;
    country?: string;
  };
  
  // Business Information (for non-personal customers)
  businessRegistrationNumber?: string;
  taxId?: string;
  contactPerson?: string;
  
  // System fields
  registrationDate: Date;
  totalOrders: number;
  totalSpent: number;
  notes?: string;
  
  // Registration status
  isComplete: boolean;
  isDraft: boolean;
}

export interface DraftCustomer {
  id: string;
  step: number;
  data: Partial<Customer>;
  lastModified: Date;
}

export interface Vehicle {
  id: string;
  customerId: string;
  make: string;
  model: string;
  year: number;
  plateNumber: string;
  color?: string;
  engineType?: string;
  notes?: string;
}

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  basePrice: number;
  duration: number; // in minutes
  isActive: boolean;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: 'tire' | 'oil' | 'filter' | 'brake_pad' | 'battery' | 'other';
  brand: string;
  model?: string;
  size?: string; // For tires
  quantity: number;
  unitPrice: number;
  supplier?: string;
  description?: string;
  isActive: boolean;
}

export interface JobCard {
  id: string;
  orderId: string;
  customerId: string;
  vehicleId?: string;
  assignedTo?: string; // User who will perform the service
  services: string[]; // Service IDs
  items: { itemId: string; quantity: number; unitPrice: number }[];
  status: ServiceStatus;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  estimatedDuration: number; // in minutes
  actualDuration?: number;
  notes?: string;
  startTime?: Date;
  endTime?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Order {
  id: string;
  customerId: string;
  jobCardId?: string;
  type: ServiceCategory;
  status: ServiceStatus;
  totalAmount: number;
  timeIn: Date;
  timeOut?: Date;
  estimatedCompletion?: Date;
  actualCompletion?: Date;
  paymentStatus: 'pending' | 'partial' | 'paid';
  notes?: string;
  reasonForFailure?: string; // If service was not successful
  createdAt: Date;
  updatedAt: Date;
}

export interface Invoice {
  id: string;
  orderId: string;
  customerId: string;
  jobCardId?: string;
  invoiceNumber: string;
  amount: number;
  tax: number;
  total: number;
  currency: 'TSH';
  status: InvoiceStatus;
  dueDate: Date;
  paidDate?: Date;
  items: {
    description: string;
    quantity: number;
    unitPrice: number;
    total: number;
  }[];
  createdAt: Date;
  createdBy: string; // User ID
}

export interface DashboardStats {
  todayOrders: number;
  pendingServices: number;
  completedToday: number;
  revenue: {
    today: number;
    week: number;
    month: number;
    year: number;
  };
  customers: {
    total: number;
    new: number;
    returning: number;
  };
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  isActive: boolean;
}
