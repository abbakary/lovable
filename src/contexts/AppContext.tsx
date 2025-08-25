import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Customer, Order, JobCard, Invoice, Service, InventoryItem, User, DashboardStats } from '@/types';

interface AppContextType {
  // Current user
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;

  // Data
  customers: Customer[];
  orders: Order[];
  jobCards: JobCard[];
  invoices: Invoice[];
  services: Service[];
  inventory: InventoryItem[];
  stats: DashboardStats;

  // Actions
  addCustomer: (customer: Omit<Customer, 'id' | 'registrationDate' | 'totalOrders' | 'totalSpent'>) => void;
  updateCustomer: (id: string, updates: Partial<Customer>) => void;
  addOrder: (order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateOrder: (id: string, updates: Partial<Order>) => void;
  addJobCard: (jobCard: Omit<JobCard, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateJobCard: (id: string, updates: Partial<JobCard>) => void;
  addInventoryItem: (item: Omit<InventoryItem, 'id'>) => void;
  updateInventoryItem: (id: string, updates: Partial<InventoryItem>) => void;

  // Filters and search
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedCustomer: Customer | null;
  setSelectedCustomer: (customer: Customer | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Mock data for demonstration
const mockUser: User = {
  id: '1',
  name: 'John Doe',
  email: 'john@company.com',
  role: 'admin',
  isActive: true
};

const mockStats: DashboardStats = {
  todayOrders: 12,
  pendingServices: 8,
  completedToday: 15,
  revenue: {
    today: 450000,
    week: 2800000,
    month: 12500000,
    year: 156000000
  },
  customers: {
    total: 1247,
    new: 23,
    returning: 89
  }
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(mockUser);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [jobCards, setJobCards] = useState<JobCard[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [stats] = useState<DashboardStats>(mockStats);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  const generateId = () => Math.random().toString(36).substr(2, 9);

  const addCustomer = (customerData: Omit<Customer, 'id' | 'registrationDate' | 'totalOrders' | 'totalSpent'>) => {
    const newCustomer: Customer = {
      ...customerData,
      id: generateId(),
      registrationDate: new Date(),
      totalOrders: 0,
      totalSpent: 0,
    };
    setCustomers(prev => [newCustomer, ...prev]);
  };

  const updateCustomer = (id: string, updates: Partial<Customer>) => {
    setCustomers(prev => prev.map(customer => 
      customer.id === id ? { ...customer, ...updates } : customer
    ));
  };

  const addOrder = (orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newOrder: Order = {
      ...orderData,
      id: generateId(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setOrders(prev => [newOrder, ...prev]);
  };

  const updateOrder = (id: string, updates: Partial<Order>) => {
    setOrders(prev => prev.map(order => 
      order.id === id ? { ...order, ...updates, updatedAt: new Date() } : order
    ));
  };

  const addJobCard = (jobCardData: Omit<JobCard, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newJobCard: JobCard = {
      ...jobCardData,
      id: generateId(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setJobCards(prev => [newJobCard, ...prev]);
  };

  const updateJobCard = (id: string, updates: Partial<JobCard>) => {
    setJobCards(prev => prev.map(jobCard => 
      jobCard.id === id ? { ...jobCard, ...updates, updatedAt: new Date() } : jobCard
    ));
  };

  const addInventoryItem = (itemData: Omit<InventoryItem, 'id'>) => {
    const newItem: InventoryItem = {
      ...itemData,
      id: generateId(),
    };
    setInventory(prev => [newItem, ...prev]);
  };

  const updateInventoryItem = (id: string, updates: Partial<InventoryItem>) => {
    setInventory(prev => prev.map(item => 
      item.id === id ? { ...item, ...updates } : item
    ));
  };

  const value: AppContextType = {
    currentUser,
    setCurrentUser,
    customers,
    orders,
    jobCards,
    invoices,
    services,
    inventory,
    stats,
    addCustomer,
    updateCustomer,
    addOrder,
    updateOrder,
    addJobCard,
    updateJobCard,
    addInventoryItem,
    updateInventoryItem,
    searchTerm,
    setSearchTerm,
    selectedCustomer,
    setSelectedCustomer,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};