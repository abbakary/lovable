import { Customer, DraftCustomer } from '@/types';

class CustomerStore {
  private customers: Customer[] = [];
  private drafts: DraftCustomer[] = [];
  private listeners: Array<() => void> = [];

  constructor() {
    this.initializeMockData();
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
