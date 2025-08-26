import { Customer, DraftCustomer } from '@/types';

class CustomerStore {
  private customers: Customer[] = [];
  private drafts: DraftCustomer[] = [];
  private listeners: Array<() => void> = [];

  constructor() {
    this.initializeMockData();
  }

  private initializeMockData() {
    // Generate realistic mock customers with comprehensive data
    const mockCustomers: Customer[] = [
      {
        id: 'cust_001',
        customerNumber: 'CUST-2024-0001',
        firstName: 'John',
        lastName: 'Mwalimu',
        fullName: 'John Mwalimu',
        type: 'personal',
        subType: 'owner',
        phone: '+255 789 123 456',
        email: 'john.mwalimu@email.com',
        address: {
          street: 'Msimbazi Street',
          city: 'Dar es Salaam',
          district: 'Kinondoni',
          region: 'Dar es Salaam',
          country: 'Tanzania'
        },
        registrationDate: new Date('2024-01-15'),
        lastVisitDate: new Date('2024-12-18'),
        totalVisits: 15,
        totalOrders: 12,
        totalSpent: 3450000,
        averageOrderValue: 287500,
        preferredServices: ['tire_service', 'oil_change'],
        customerSince: new Date('2024-01-15'),
        loyaltyLevel: 'loyal',
        creditLimit: 500000,
        paymentTerms: 'Net 30',
        isActive: true,
        isComplete: true,
        isDraft: false,
        notes: 'Reliable customer, prefers weekend appointments',
        tags: ['vip', 'regular-maintenance'],
        createdBy: 'admin',
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date('2024-12-18')
      },
      {
        id: 'cust_002',
        customerNumber: 'CUST-2024-0002',
        firstName: 'Maria',
        lastName: 'Hassan',
        fullName: 'Maria Hassan',
        companyName: 'Hassan Trading Ltd',
        type: 'private',
        subType: 'company',
        phone: '+255 756 789 123',
        email: 'maria@hassantrading.co.tz',
        alternativePhone: '+255 689 456 789',
        address: {
          street: 'Uhuru Street',
          city: 'Arusha',
          district: 'Arusha',
          region: 'Arusha',
          country: 'Tanzania'
        },
        businessRegistrationNumber: 'REG-2023-001234',
        taxId: 'TIN-123-456-789',
        vatNumber: 'VAT-20-123456-P',
        contactPerson: 'Maria Hassan',
        registrationDate: new Date('2024-03-20'),
        lastVisitDate: new Date('2024-12-17'),
        totalVisits: 8,
        totalOrders: 6,
        totalSpent: 2890000,
        averageOrderValue: 481667,
        preferredServices: ['brake_service', 'general_repair', 'parts_sales'],
        customerSince: new Date('2024-03-20'),
        loyaltyLevel: 'regular',
        creditLimit: 1000000,
        paymentTerms: 'Net 15',
        isActive: true,
        isComplete: true,
        isDraft: false,
        notes: 'Fleet of 5 vehicles, bulk service discounts applied',
        tags: ['fleet', 'business', 'bulk-orders'],
        createdBy: 'admin',
        createdAt: new Date('2024-03-20'),
        updatedAt: new Date('2024-12-17')
      },
      {
        id: 'cust_003',
        customerNumber: 'CUST-2024-0003',
        firstName: 'Mohammed',
        lastName: 'Ally',
        fullName: 'Mohammed Ally',
        type: 'bodaboda',
        subType: 'regular',
        phone: '+255 678 234 567',
        email: 'mohammed.ally@gmail.com',
        address: {
          street: 'Mtaa wa Amani',
          city: 'Mwanza',
          district: 'Nyamagana',
          region: 'Mwanza',
          country: 'Tanzania'
        },
        registrationDate: new Date('2024-06-10'),
        lastVisitDate: new Date('2024-12-16'),
        totalVisits: 22,
        totalOrders: 18,
        totalSpent: 1850000,
        averageOrderValue: 102778,
        preferredServices: ['tire_service', 'oil_change', 'brake_service'],
        customerSince: new Date('2024-06-10'),
        loyaltyLevel: 'loyal',
        isActive: true,
        isComplete: true,
        isDraft: false,
        notes: 'Bodaboda operator, frequent small repairs and maintenance',
        tags: ['bodaboda', 'frequent-visits', 'small-repairs'],
        createdBy: 'admin',
        createdAt: new Date('2024-06-10'),
        updatedAt: new Date('2024-12-16')
      },
      {
        id: 'cust_004',
        customerNumber: 'CUST-2024-0004',
        firstName: 'Sarah',
        lastName: 'Kimaro',
        fullName: 'Sarah Kimaro',
        companyName: 'Ministry of Health',
        type: 'government',
        subType: 'ministry',
        phone: '+255 712 345 678',
        email: 'sarah.kimaro@moh.go.tz',
        address: {
          street: 'Samora Avenue',
          city: 'Dodoma',
          district: 'Dodoma Urban',
          region: 'Dodoma',
          country: 'Tanzania'
        },
        businessRegistrationNumber: 'MOH-2024-001',
        taxId: 'GOV-123-456',
        contactPerson: 'Sarah Kimaro - Fleet Manager',
        registrationDate: new Date('2024-05-05'),
        lastVisitDate: new Date('2024-12-15'),
        totalVisits: 12,
        totalOrders: 10,
        totalSpent: 4500000,
        averageOrderValue: 450000,
        preferredServices: ['general_repair', 'tire_service', 'brake_service'],
        customerSince: new Date('2024-05-05'),
        loyaltyLevel: 'regular',
        creditLimit: 2000000,
        paymentTerms: 'Net 45',
        isActive: true,
        isComplete: true,
        isDraft: false,
        notes: 'Government fleet, requires proper documentation and receipts',
        tags: ['government', 'fleet', 'bulk-orders', 'documentation-required'],
        createdBy: 'admin',
        createdAt: new Date('2024-05-05'),
        updatedAt: new Date('2024-12-15')
      },
      {
        id: 'cust_005',
        customerNumber: 'CUST-2024-0005',
        firstName: 'David',
        lastName: 'Mfalila',
        fullName: 'David Mfalila',
        companyName: 'CARE International Tanzania',
        type: 'ngo',
        subType: 'international',
        phone: '+255 765 432 109',
        email: 'david.mfalila@care.org',
        address: {
          street: 'Toure Drive',
          city: 'Dar es Salaam',
          district: 'Kinondoni',
          region: 'Dar es Salaam',
          country: 'Tanzania'
        },
        businessRegistrationNumber: 'NGO-2020-0456',
        taxId: 'NGO-789-123',
        vatNumber: 'VAT-NGO-456789',
        contactPerson: 'David Mfalila - Operations Manager',
        registrationDate: new Date('2024-02-28'),
        lastVisitDate: new Date('2024-12-14'),
        totalVisits: 9,
        totalOrders: 7,
        totalSpent: 1950000,
        averageOrderValue: 278571,
        preferredServices: ['oil_change', 'general_repair', 'battery_service'],
        customerSince: new Date('2024-02-28'),
        loyaltyLevel: 'regular',
        creditLimit: 800000,
        paymentTerms: 'Net 30',
        isActive: true,
        isComplete: true,
        isDraft: false,
        notes: 'NGO fleet vehicles, humanitarian operations focus',
        tags: ['ngo', 'fleet', 'humanitarian'],
        createdBy: 'admin',
        createdAt: new Date('2024-02-28'),
        updatedAt: new Date('2024-12-14')
      }
    ];

    this.customers = mockCustomers;
  }

  // Subscribe to store changes
  subscribe(listener: () => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notify() {
    this.listeners.forEach(listener => listener());
  }

  // Customer management
  getCustomers(): Customer[] {
    return [...this.customers];
  }

  getCustomer(id: string): Customer | undefined {
    return this.customers.find(c => c.id === id);
  }

  addCustomer(customerData: Omit<Customer, 'id' | 'registrationDate' | 'totalOrders' | 'totalSpent'>): Customer {
    const customer: Customer = {
      ...customerData,
      id: this.generateId(),
      registrationDate: new Date(),
      totalOrders: 0,
      totalSpent: 0,
      isComplete: true,
      isDraft: false,
    };
    
    this.customers.unshift(customer);
    this.notify();
    return customer;
  }

  updateCustomer(id: string, updates: Partial<Customer>): void {
    const index = this.customers.findIndex(c => c.id === id);
    if (index !== -1) {
      this.customers[index] = { ...this.customers[index], ...updates };
      this.notify();
    }
  }

  deleteCustomer(id: string): void {
    this.customers = this.customers.filter(c => c.id !== id);
    this.notify();
  }

  searchCustomers(searchTerm: string): Customer[] {
    if (!searchTerm.trim()) return this.customers;
    
    const term = searchTerm.toLowerCase();
    return this.customers.filter(customer => 
      customer.firstName.toLowerCase().includes(term) ||
      customer.lastName.toLowerCase().includes(term) ||
      customer.phone.includes(term) ||
      customer.email?.toLowerCase().includes(term) ||
      customer.companyName?.toLowerCase().includes(term)
    );
  }

  // Draft management for partial saves
  getDrafts(): DraftCustomer[] {
    return [...this.drafts];
  }

  getDraft(id: string): DraftCustomer | undefined {
    return this.drafts.find(d => d.id === id);
  }

  saveDraft(step: number, data: Partial<Customer>, id?: string): DraftCustomer {
    const draftId = id || this.generateId();
    const existingIndex = this.drafts.findIndex(d => d.id === draftId);
    
    const draft: DraftCustomer = {
      id: draftId,
      step,
      data,
      lastModified: new Date(),
    };

    if (existingIndex !== -1) {
      this.drafts[existingIndex] = draft;
    } else {
      this.drafts.unshift(draft);
    }
    
    this.notify();
    return draft;
  }

  deleteDraft(id: string): void {
    this.drafts = this.drafts.filter(d => d.id !== id);
    this.notify();
  }

  finalizeDraft(draftId: string): Customer | null {
    const draft = this.getDraft(draftId);
    if (!draft || !this.isValidCustomer(draft.data)) {
      return null;
    }

    const customer = this.addCustomer(draft.data as Omit<Customer, 'id' | 'registrationDate' | 'totalOrders' | 'totalSpent'>);
    this.deleteDraft(draftId);
    return customer;
  }

  private isValidCustomer(data: Partial<Customer>): boolean {
    return !!(data.firstName && data.lastName && data.phone && data.type);
  }

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
  }

  // Statistics
  getStats() {
    const total = this.customers.length;
    const drafts = this.drafts.length;
    const byType = this.customers.reduce((acc, customer) => {
      acc[customer.type] = (acc[customer.type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return {
      total,
      drafts,
      byType,
      recentRegistrations: this.customers
        .filter(c => {
          const dayAgo = new Date();
          dayAgo.setDate(dayAgo.getDate() - 1);
          return c.registrationDate > dayAgo;
        }).length
    };
  }
}

export const customerStore = new CustomerStore();
