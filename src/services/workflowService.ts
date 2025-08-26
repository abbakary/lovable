// Advanced Workflow Service - Handles automatic Order → Job Card → Invoice flow
// This service manages the logical flow of the tracking system

import { Order, JobCard, Invoice, Customer, ServiceItem, User, TimeTracking } from '@/types';

export class WorkflowService {
  
  /**
   * Complete workflow: Customer Registration → Order Creation → Job Card Auto-Generation → Invoice Auto-Generation
   */
  
  // Step 1: Customer arrives and is registered (handled by customer service)
  
  // Step 2: Create Order from customer visit/service request
  static async createOrderFromVisit(visitData: {
    customerId: string;
    customerInfo: Pick<Customer, 'firstName' | 'lastName' | 'phone' | 'type'>;
    serviceCategory: string;
    serviceDetails: any;
    vehicleInfo?: any;
    items: ServiceItem[];
    priority: 'low' | 'medium' | 'high' | 'urgent' | 'emergency';
    estimatedDuration: number;
    createdBy: string;
  }): Promise<Order> {
    
    const orderId = this.generateOrderNumber();
    const timeTracking: TimeTracking = {
      arrivalTime: new Date(),
      estimatedDuration: visitData.estimatedDuration,
      breakdowns: []
    };

    // Calculate pricing
    const subtotal = visitData.items.reduce((sum, item) => sum + item.totalPrice, 0);
    const taxAmount = subtotal * 0.18; // 18% VAT in Tanzania
    const totalAmount = subtotal + taxAmount;

    const order: Order = {
      id: orderId,
      orderNumber: orderId,
      customerId: visitData.customerId,
      customerInfo: visitData.customerInfo,
      type: visitData.serviceCategory as any,
      title: `${visitData.serviceCategory.replace('_', ' ')} Service`,
      description: visitData.serviceDetails?.description || '',
      priority: visitData.priority,
      status: 'created',
      vehicleInfo: visitData.vehicleInfo,
      serviceDetails: visitData.serviceDetails,
      items: visitData.items,
      subtotal,
      taxAmount,
      totalAmount,
      currency: 'TSH',
      timeTracking,
      completionPercentage: 0,
      paymentStatus: 'pending',
      createdBy: visitData.createdBy,
      createdAt: new Date(),
      updatedAt: new Date(),
      tags: [visitData.serviceCategory, visitData.customerInfo.type]
    };

    // Save order to store/database
    await this.saveOrder(order);

    // Automatically create job card
    const jobCard = await this.autoCreateJobCard(order);
    
    // Update order with job card reference
    order.jobCardId = jobCard.id;
    await this.updateOrder(order.id, { jobCardId: jobCard.id, status: 'assigned' });

    return order;
  }

  // Step 3: Auto-generate Job Card from Order
  static async autoCreateJobCard(order: Order): Promise<JobCard> {
    const jobCardId = this.generateJobCardNumber();
    
    // Determine work instructions based on service type
    const workInstructions = this.generateWorkInstructions(order.type, order.serviceDetails);
    
    // Auto-assign technician based on skills and availability
    const assignedTechnician = await this.autoAssignTechnician(order.type, order.priority);

    const jobCard: JobCard = {
      id: jobCardId,
      jobCardNumber: jobCardId,
      orderId: order.id,
      customerId: order.customerId,
      
      // Assignment - WHO WILL DO IT
      assignedTo: assignedTechnician.id,
      assignedTechnician: assignedTechnician,
      
      // Work Details - WHAT NEEDS TO BE DONE
      workDescription: order.description || `${order.type.replace('_', ' ')} service`,
      serviceType: order.type,
      workInstructions: workInstructions,
      specialRequirements: order.serviceDetails?.specialInstructions ? [order.serviceDetails.specialInstructions] : [],
      safetyRequirements: this.getSafetyRequirements(order.type),
      qualityStandards: this.getQualityStandards(order.type),
      
      // Vehicle and Service Information
      vehicleInfo: order.vehicleInfo,
      servicesRequired: [{
        serviceId: order.id,
        serviceName: order.title,
        description: order.description || '',
        estimatedTime: order.timeTracking.estimatedDuration,
        status: 'pending'
      }],
      
      // Parts and Materials
      partsRequired: order.items,
      partsIssued: [],
      
      // Progress Tracking
      status: 'created',
      priority: order.priority,
      progressNotes: [{
        timestamp: new Date(),
        note: 'Job card automatically created from order',
        addedBy: 'system',
        status: 'created'
      }],
      
      // Time Management
      timeTracking: { ...order.timeTracking },
      estimatedDuration: order.timeTracking.estimatedDuration,
      
      // Quality Control
      qualityChecks: this.generateQualityChecks(order.type),
      
      // Metadata
      createdBy: 'system',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    // Save job card
    await this.saveJobCard(jobCard);

    // Send notification to assigned technician
    await this.notifyTechnician(assignedTechnician.id, jobCard);

    return jobCard;
  }

  // Step 4: Auto-generate Invoice when service is completed
  static async autoGenerateInvoice(orderId: string, completedBy: string): Promise<Invoice> {
    const order = await this.getOrder(orderId);
    const jobCard = order.jobCardId ? await this.getJobCard(order.jobCardId) : null;
    const customer = await this.getCustomer(order.customerId);

    if (!order) throw new Error('Order not found');

    const invoiceId = this.generateInvoiceNumber();
    
    // Prepare invoice items from order
    const invoiceItems = order.items.map(item => ({
      description: `${item.name} - ${item.description || ''}`,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      discount: item.discount || 0,
      taxRate: item.taxRate || 0.18,
      taxAmount: item.taxAmount || (item.totalPrice * 0.18),
      totalAmount: item.totalPrice,
      category: item.category
    }));

    // Add service charge if applicable
    if (jobCard && jobCard.actualDuration) {
      const laborCost = this.calculateLaborCost(order.type, jobCard.actualDuration);
      if (laborCost > 0) {
        invoiceItems.push({
          description: `Labor - ${order.type.replace('_', ' ')} service`,
          quantity: 1,
          unitPrice: laborCost,
          discount: 0,
          taxRate: 0.18,
          taxAmount: laborCost * 0.18,
          totalAmount: laborCost + (laborCost * 0.18),
          category: 'labor'
        });
      }
    }

    const subtotal = invoiceItems.reduce((sum, item) => sum + (item.unitPrice * item.quantity) - (item.discount || 0), 0);
    const totalTax = invoiceItems.reduce((sum, item) => sum + (item.taxAmount || 0), 0);
    const totalAmount = subtotal + totalTax;

    const invoice: Invoice = {
      id: invoiceId,
      invoiceNumber: invoiceId,
      orderId: order.id,
      jobCardId: order.jobCardId,
      customerId: order.customerId,
      
      // Customer Details for invoice
      customerInfo: {
        name: `${customer.firstName} ${customer.lastName}`,
        companyName: customer.companyName,
        phone: customer.phone,
        email: customer.email,
        address: customer.address ? Object.values(customer.address).filter(Boolean).join(', ') : undefined,
        taxId: customer.taxId,
        vatNumber: customer.vatNumber
      },
      
      // Invoice Items
      items: invoiceItems,
      
      // Financial Details
      subtotal,
      discountAmount: order.discountAmount || 0,
      taxAmount: totalTax,
      totalAmount,
      currency: 'TSH',
      
      // Status and Dates
      status: 'generated',
      generatedAt: new Date(),
      dueDate: new Date(Date.now() + (30 * 24 * 60 * 60 * 1000)), // 30 days from now
      
      // Payment Tracking
      paymentStatus: 'pending',
      
      // Auto-generation Details
      generatedBy: completedBy,
      generatedFromOrder: true,
      autoGenerated: true,
      
      // Metadata
      createdAt: new Date(),
      updatedAt: new Date()
    };

    // Save invoice
    await this.saveInvoice(invoice);

    // Update order with invoice reference
    await this.updateOrder(orderId, { 
      invoiceId: invoice.id, 
      status: 'completed',
      actualCompletion: new Date()
    });

    // Send invoice to customer (if email available)
    if (customer.email) {
      await this.sendInvoiceEmail(invoice, customer.email);
    }

    return invoice;
  }

  // Utility Methods

  static generateOrderNumber(): string {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const random = Math.floor(Math.random() * 9999).toString().padStart(4, '0');
    return `ORD-${year}${month}${day}-${random}`;
  }

  static generateJobCardNumber(): string {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const random = Math.floor(Math.random() * 9999).toString().padStart(4, '0');
    return `JC-${year}${month}${day}-${random}`;
  }

  static generateInvoiceNumber(): string {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const random = Math.floor(Math.random() * 9999).toString().padStart(4, '0');
    return `INV-${year}${month}${day}-${random}`;
  }

  static generateWorkInstructions(serviceType: string, serviceDetails?: any): string[] {
    const baseInstructions = {
      car_service: [
        'Perform comprehensive vehicle inspection',
        'Check all fluid levels and top up if necessary',
        'Inspect brakes, tires, and suspension',
        'Test all electrical systems',
        'Clean vehicle interior and exterior',
        'Document all findings and recommendations'
      ],
      tire_service: [
        'Remove old tires carefully',
        'Inspect rims for damage or wear',
        'Mount new tires with proper alignment',
        'Balance wheels to manufacturer specifications',
        'Check tire pressure and adjust to recommended levels',
        'Test drive to ensure proper installation'
      ],
      oil_change: [
        'Warm up engine to operating temperature',
        'Drain old oil completely',
        'Replace oil filter',
        'Install new oil per manufacturer specifications',
        'Check for leaks',
        'Reset oil change indicator if applicable'
      ],
      brake_service: [
        'Inspect brake pads and rotors',
        'Check brake fluid level and condition',
        'Test brake pedal feel and travel',
        'Replace worn components as needed',
        'Bleed brake system if necessary',
        'Perform road test to verify proper operation'
      ]
    };

    return baseInstructions[serviceType] || [
      'Follow standard service procedures',
      'Use appropriate tools and safety equipment',
      'Document all work performed',
      'Test functionality before completion'
    ];
  }

  static async autoAssignTechnician(serviceType: string, priority: string): Promise<any> {
    // Mock technician assignment - replace with real logic
    const technicians = [
      { id: 'tech1', name: 'John Mwalimu', skills: ['car_service', 'brake_service'], experience: '5 years' },
      { id: 'tech2', name: 'Mary Juma', skills: ['tire_service', 'oil_change'], experience: '3 years' },
      { id: 'tech3', name: 'David Kibe', skills: ['car_service', 'tire_service', 'brake_service'], experience: '8 years' }
    ];

    // Find technician with required skills
    const availableTech = technicians.find(tech => tech.skills.includes(serviceType)) || technicians[0];
    
    return availableTech;
  }

  static getSafetyRequirements(serviceType: string): string[] {
    const requirements = {
      car_service: ['Use proper lifting procedures', 'Wear safety glasses', 'Use appropriate tools'],
      tire_service: ['Use tire changing safety procedures', 'Ensure vehicle is properly secured', 'Check tire pressure carefully'],
      brake_service: ['Use brake-safe cleaning solvents only', 'Wear appropriate protective equipment', 'Follow brake fluid handling procedures']
    };

    return requirements[serviceType] || ['Follow standard safety procedures'];
  }

  static getQualityStandards(serviceType: string): string[] {
    const standards = {
      car_service: ['All systems must function properly', 'No warning lights should be present', 'Vehicle must pass road test'],
      tire_service: ['Tires must be properly balanced', 'Correct tire pressure maintained', 'No vibration during test drive'],
      brake_service: ['Brake pedal feel must be firm', 'No brake fluid leaks', 'Stopping distance within specifications']
    };

    return standards[serviceType] || ['Work must meet manufacturer standards'];
  }

  static generateQualityChecks(serviceType: string): any[] {
    const checks = {
      car_service: [
        { checkPoint: 'Engine operation', status: 'pending' },
        { checkPoint: 'Brake system', status: 'pending' },
        { checkPoint: 'Tire condition', status: 'pending' },
        { checkPoint: 'Electrical systems', status: 'pending' }
      ],
      tire_service: [
        { checkPoint: 'Tire mounting', status: 'pending' },
        { checkPoint: 'Wheel balance', status: 'pending' },
        { checkPoint: 'Tire pressure', status: 'pending' },
        { checkPoint: 'Test drive', status: 'pending' }
      ]
    };

    return checks[serviceType] || [
      { checkPoint: 'Work completion', status: 'pending' },
      { checkPoint: 'Quality inspection', status: 'pending' }
    ];
  }

  static calculateLaborCost(serviceType: string, duration: number): number {
    // Labor rates per hour in TSH
    const laborRates = {
      car_service: 15000,
      tire_service: 8000,
      oil_change: 5000,
      brake_service: 12000
    };

    const rate = laborRates[serviceType] || 10000;
    const hours = duration / 60; // Convert minutes to hours
    
    return Math.round(rate * hours);
  }

  // Mock database operations - replace with real implementations
  static async saveOrder(order: Order): Promise<void> {
    console.log('Saving order:', order);
    // Implementation: Save to database/store
  }

  static async saveJobCard(jobCard: JobCard): Promise<void> {
    console.log('Saving job card:', jobCard);
    // Implementation: Save to database/store
  }

  static async saveInvoice(invoice: Invoice): Promise<void> {
    console.log('Saving invoice:', invoice);
    // Implementation: Save to database/store
  }

  static async getOrder(id: string): Promise<Order> {
    // Implementation: Fetch from database/store
    return {} as Order;
  }

  static async getJobCard(id: string): Promise<JobCard> {
    // Implementation: Fetch from database/store
    return {} as JobCard;
  }

  static async getCustomer(id: string): Promise<Customer> {
    // Implementation: Fetch from database/store
    return {} as Customer;
  }

  static async updateOrder(id: string, updates: Partial<Order>): Promise<void> {
    console.log('Updating order:', id, updates);
    // Implementation: Update in database/store
  }

  static async notifyTechnician(technicianId: string, jobCard: JobCard): Promise<void> {
    console.log('Notifying technician:', technicianId, 'about job card:', jobCard.jobCardNumber);
    // Implementation: Send notification (email, SMS, push notification)
  }

  static async sendInvoiceEmail(invoice: Invoice, email: string): Promise<void> {
    console.log('Sending invoice email to:', email, 'for invoice:', invoice.invoiceNumber);
    // Implementation: Send email with invoice attachment
  }

  // Status Update Methods
  static async updateOrderStatus(orderId: string, status: string, updatedBy: string): Promise<void> {
    const updates = {
      status,
      updatedBy,
      updatedAt: new Date()
    };

    // If completing order, auto-generate invoice
    if (status === 'completed') {
      await this.autoGenerateInvoice(orderId, updatedBy);
    }

    await this.updateOrder(orderId, updates);
  }

  static async updateJobCardStatus(jobCardId: string, status: string, updatedBy: string, notes?: string): Promise<void> {
    const jobCard = await this.getJobCard(jobCardId);
    
    const progressNote = {
      timestamp: new Date(),
      note: notes || `Status updated to ${status}`,
      addedBy: updatedBy,
      status: status as any
    };

    // Add time tracking
    const timeUpdates: any = {};
    if (status === 'started' && !jobCard.timeTracking.serviceStartTime) {
      timeUpdates.serviceStartTime = new Date();
    } else if (status === 'completed' && !jobCard.timeTracking.serviceEndTime) {
      timeUpdates.serviceEndTime = new Date();
      timeUpdates.actualDuration = jobCard.timeTracking.serviceStartTime ? 
        Math.round((new Date().getTime() - jobCard.timeTracking.serviceStartTime.getTime()) / (1000 * 60)) : 
        undefined;
    }

    const updates = {
      status,
      updatedBy,
      updatedAt: new Date(),
      progressNotes: [...jobCard.progressNotes, progressNote],
      timeTracking: { ...jobCard.timeTracking, ...timeUpdates }
    };

    // If job card is completed, update related order status
    if (status === 'completed') {
      await this.updateOrderStatus(jobCard.orderId, 'completed', updatedBy);
    }

    console.log('Updating job card:', jobCardId, updates);
    // Implementation: Update in database/store
  }
}

export default WorkflowService;
