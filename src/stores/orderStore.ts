import { Order, ServiceItem } from '@/types';

class OrderStore {
  private orders: Order[] = [];
  private listeners: Array<() => void> = [];

  constructor() {
    this.initializeMockData();
  }

  private initializeMockData() {
    // Generate realistic mock orders with comprehensive data
    const mockOrders: Order[] = [
      {
        id: 'order_001',
        orderNumber: 'ORD-2024-0001',
        customerId: 'cust_001',
        customerInfo: {
          firstName: 'John',
          lastName: 'Mwalimu',
          phone: '+255 789 123 456',
          type: 'personal'
        },
        type: 'tire_service',
        title: 'Tire Replacement - Front Wheels',
        description: 'Replace front tires with new Continental tires',
        priority: 'medium',
        status: 'completed',
        vehicleInfo: {
          id: 'vehicle_001',
          customerId: 'cust_001',
          make: 'Toyota',
          model: 'Corolla',
          year: 2019,
          plateNumber: 'T 123 ABC',
          color: 'White',
          engineType: 'Petrol',
          engineSize: '1.6L',
          fuelType: 'petrol',
          transmission: 'manual',
          mileage: 85000
        },
        serviceDetails: {
          category: 'tire_service',
          description: 'Replace worn front tires, check alignment',
          specialInstructions: 'Customer prefers Continental brand',
          requiredSkills: ['tire_fitting', 'wheel_alignment'],
          estimatedDuration: 120
        },
        items: [
          {
            id: 'item_001',
            inventoryItemId: 'inv_tire_001',
            name: 'Continental Tire 185/65R15',
            description: 'Continental Premium Contact tire',
            category: 'tire',
            brand: 'Continental',
            model: 'Premium Contact',
            size: '185/65R15',
            condition: 'new',
            quantity: 2,
            unitPrice: 85000,
            totalPrice: 170000,
            taxRate: 18,
            taxAmount: 30600,
            warranty: '2 years',
            supplier: 'Continental Tanzania Ltd'
          },
          {
            id: 'item_002',
            name: 'Wheel Alignment Service',
            description: 'Professional wheel alignment',
            category: 'tire',
            condition: 'new',
            quantity: 1,
            unitPrice: 25000,
            totalPrice: 25000,
            taxRate: 18,
            taxAmount: 4500
          }
        ],
        subtotal: 195000,
        taxAmount: 35100,
        totalAmount: 230100,
        currency: 'TSH',
        timeTracking: {
          arrivalTime: new Date('2024-12-18T08:30:00'),
          serviceStartTime: new Date('2024-12-18T09:00:00'),
          serviceEndTime: new Date('2024-12-18T11:15:00'),
          departureTime: new Date('2024-12-18T11:30:00'),
          estimatedDuration: 120,
          actualDuration: 135,
          waitingTime: 30
        },
        assignedTo: 'tech_001',
        assignedTechnician: {
          id: 'tech_001',
          name: 'Juma Mwinyi',
          skills: ['tire_fitting', 'wheel_alignment', 'brake_service']
        },
        estimatedCompletion: new Date('2024-12-18T11:00:00'),
        actualCompletion: new Date('2024-12-18T11:15:00'),
        completionPercentage: 100,
        qualityCheckPassed: true,
        customerSatisfaction: 5,
        completionNotes: 'Service completed successfully, customer satisfied',
        paymentStatus: 'paid',
        paymentMethod: 'mobile_money',
        paidAmount: 230100,
        balanceAmount: 0,
        jobCardId: 'job_001',
        invoiceId: 'inv_001',
        createdBy: 'admin',
        createdAt: new Date('2024-12-18T08:00:00'),
        updatedAt: new Date('2024-12-18T11:30:00'),
        tags: ['tire-service', 'completed'],
        customerNotes: 'Very satisfied with the service quality'
      },
      {
        id: 'order_002',
        orderNumber: 'ORD-2024-0002',
        customerId: 'cust_002',
        customerInfo: {
          firstName: 'Maria',
          lastName: 'Hassan',
          phone: '+255 756 789 123',
          type: 'private'
        },
        type: 'brake_service',
        title: 'Brake Pad Replacement - Fleet Vehicle',
        description: 'Replace brake pads on company vehicle',
        priority: 'high',
        status: 'in_progress',
        vehicleInfo: {
          id: 'vehicle_002',
          customerId: 'cust_002',
          make: 'Mitsubishi',
          model: 'L200',
          year: 2020,
          plateNumber: 'T 456 DEF',
          color: 'Silver',
          engineType: 'Diesel',
          engineSize: '2.4L',
          fuelType: 'diesel',
          transmission: 'manual',
          mileage: 120000
        },
        serviceDetails: {
          category: 'brake_service',
          description: 'Replace front and rear brake pads',
          specialInstructions: 'Check brake fluid level, test brake system',
          requiredSkills: ['brake_service', 'hydraulic_systems'],
          estimatedDuration: 180
        },
        items: [
          {
            id: 'item_003',
            inventoryItemId: 'inv_brake_001',
            name: 'Brake Pad Set - Front',
            description: 'Ceramic brake pads for front wheels',
            category: 'brake_pad',
            brand: 'Bosch',
            model: 'Ceramic Pro',
            condition: 'new',
            quantity: 1,
            unitPrice: 65000,
            totalPrice: 65000,
            taxRate: 18,
            taxAmount: 11700,
            warranty: '1 year'
          },
          {
            id: 'item_004',
            inventoryItemId: 'inv_brake_002',
            name: 'Brake Pad Set - Rear',
            description: 'Ceramic brake pads for rear wheels',
            category: 'brake_pad',
            brand: 'Bosch',
            model: 'Ceramic Pro',
            condition: 'new',
            quantity: 1,
            unitPrice: 55000,
            totalPrice: 55000,
            taxRate: 18,
            taxAmount: 9900,
            warranty: '1 year'
          }
        ],
        subtotal: 120000,
        taxAmount: 21600,
        totalAmount: 141600,
        currency: 'TSH',
        timeTracking: {
          arrivalTime: new Date('2024-12-18T14:00:00'),
          serviceStartTime: new Date('2024-12-18T14:30:00'),
          estimatedDuration: 180,
          waitingTime: 30
        },
        assignedTo: 'tech_002',
        assignedTechnician: {
          id: 'tech_002',
          name: 'Ahmed Salum',
          skills: ['brake_service', 'hydraulic_systems', 'general_repair']
        },
        estimatedCompletion: new Date('2024-12-18T17:30:00'),
        completionPercentage: 65,
        paymentStatus: 'pending',
        jobCardId: 'job_002',
        createdBy: 'admin',
        createdAt: new Date('2024-12-18T13:45:00'),
        updatedAt: new Date('2024-12-18T16:00:00'),
        tags: ['brake-service', 'in-progress', 'fleet'],
        internalNotes: 'Customer has 4 more vehicles for service this month'
      },
      {
        id: 'order_003',
        orderNumber: 'ORD-2024-0003',
        customerId: 'cust_003',
        customerInfo: {
          firstName: 'Mohammed',
          lastName: 'Ally',
          phone: '+255 678 234 567',
          type: 'bodaboda'
        },
        type: 'oil_change',
        title: 'Engine Oil Change - Motorcycle',
        description: 'Regular oil change for bodaboda motorcycle',
        priority: 'low',
        status: 'completed',
        vehicleInfo: {
          id: 'vehicle_003',
          customerId: 'cust_003',
          make: 'Bajaj',
          model: 'Boxer',
          year: 2021,
          plateNumber: 'MC 789 GHI',
          color: 'Red',
          engineType: 'Petrol',
          engineSize: '125cc',
          fuelType: 'petrol',
          transmission: 'manual',
          mileage: 45000
        },
        serviceDetails: {
          category: 'oil_change',
          description: 'Change engine oil and oil filter',
          estimatedDuration: 45
        },
        items: [
          {
            id: 'item_005',
            inventoryItemId: 'inv_oil_001',
            name: 'Engine Oil 10W-40',
            description: 'Motorcycle engine oil',
            category: 'oil',
            brand: 'Shell',
            model: 'Advance 4T',
            condition: 'new',
            quantity: 1,
            unitPrice: 15000,
            totalPrice: 15000,
            taxRate: 18,
            taxAmount: 2700
          },
          {
            id: 'item_006',
            name: 'Oil Filter',
            description: 'Motorcycle oil filter',
            category: 'filter',
            condition: 'new',
            quantity: 1,
            unitPrice: 8000,
            totalPrice: 8000,
            taxRate: 18,
            taxAmount: 1440
          }
        ],
        subtotal: 23000,
        taxAmount: 4140,
        totalAmount: 27140,
        currency: 'TSH',
        timeTracking: {
          arrivalTime: new Date('2024-12-16T10:15:00'),
          serviceStartTime: new Date('2024-12-16T10:30:00'),
          serviceEndTime: new Date('2024-12-16T11:10:00'),
          departureTime: new Date('2024-12-16T11:15:00'),
          estimatedDuration: 45,
          actualDuration: 40,
          waitingTime: 15
        },
        assignedTo: 'tech_003',
        assignedTechnician: {
          id: 'tech_003',
          name: 'Hassan Omari',
          skills: ['oil_change', 'motorcycle_service', 'small_repairs']
        },
        estimatedCompletion: new Date('2024-12-16T11:15:00'),
        actualCompletion: new Date('2024-12-16T11:10:00'),
        completionPercentage: 100,
        qualityCheckPassed: true,
        customerSatisfaction: 4,
        paymentStatus: 'paid',
        paymentMethod: 'cash',
        paidAmount: 27140,
        balanceAmount: 0,
        jobCardId: 'job_003',
        invoiceId: 'inv_003',
        createdBy: 'admin',
        createdAt: new Date('2024-12-16T10:00:00'),
        updatedAt: new Date('2024-12-16T11:15:00'),
        tags: ['oil-change', 'bodaboda', 'completed']
      }
    ];

    this.orders = mockOrders;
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

  // Order management methods
  getOrders(): Order[] {
    return [...this.orders];
  }

  getOrder(id: string): Order | undefined {
    return this.orders.find(o => o.id === id);
  }

  getOrdersByCustomer(customerId: string): Order[] {
    return this.orders.filter(o => o.customerId === customerId);
  }

  addOrder(orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'updatedAt'>): Order {
    const order: Order = {
      ...orderData,
      id: this.generateId(),
      orderNumber: this.generateOrderNumber(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    this.orders.unshift(order);
    this.notify();
    return order;
  }

  updateOrder(id: string, updates: Partial<Order>): void {
    const index = this.orders.findIndex(o => o.id === id);
    if (index !== -1) {
      this.orders[index] = { 
        ...this.orders[index], 
        ...updates, 
        updatedAt: new Date() 
      };
      this.notify();
    }
  }

  deleteOrder(id: string): void {
    this.orders = this.orders.filter(o => o.id !== id);
    this.notify();
  }

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
  }

  private generateOrderNumber(): string {
    const count = this.orders.length + 1;
    const year = new Date().getFullYear();
    return `ORD-${year}-${count.toString().padStart(4, '0')}`;
  }

  // Statistics
  getStats() {
    const total = this.orders.length;
    const completed = this.orders.filter(o => o.status === 'completed').length;
    const inProgress = this.orders.filter(o => o.status === 'in_progress').length;
    const pending = this.orders.filter(o => o.status === 'created').length;
    
    const totalRevenue = this.orders
      .filter(o => o.status === 'completed')
      .reduce((sum, order) => sum + order.totalAmount, 0);

    return {
      total,
      completed,
      inProgress,
      pending,
      totalRevenue,
      averageOrderValue: total > 0 ? totalRevenue / completed : 0
    };
  }
}

export const orderStore = new OrderStore();
