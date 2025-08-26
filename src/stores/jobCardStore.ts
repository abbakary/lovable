import { JobCard } from '@/types';

class JobCardStore {
  private jobCards: JobCard[] = [];
  private listeners: Array<() => void> = [];

  constructor() {
    this.initializeMockData();
  }

  private initializeMockData() {
    // Generate realistic mock job cards with comprehensive data
    const mockJobCards: JobCard[] = [
      {
        id: 'job_001',
        jobCardNumber: 'JOB-2024-0001',
        orderId: 'order_001',
        customerId: 'cust_001',
        assignedTo: 'tech_001',
        assignedTechnician: {
          id: 'tech_001',
          name: 'Juma Mwinyi',
          skills: ['tire_fitting', 'wheel_alignment', 'brake_service'],
          experience: '5 years'
        },
        supervisorId: 'super_001',
        workDescription: 'Replace front tires and perform wheel alignment',
        serviceType: 'tire_service',
        workInstructions: [
          'Remove front wheels safely',
          'Mount new Continental tires',
          'Balance wheels properly',
          'Perform wheel alignment',
          'Test drive and final check'
        ],
        specialRequirements: [
          'Use Continental Premium Contact tires only',
          'Check tire pressure to 32 PSI',
          'Ensure proper wheel torque'
        ],
        safetyRequirements: [
          'Use proper jack stands',
          'Wear safety glasses',
          'Follow tire mounting procedures'
        ],
        qualityStandards: [
          'Wheel balance within 5g tolerance',
          'Alignment within manufacturer specs',
          'No vibration during test drive'
        ],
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
        servicesRequired: [
          {
            serviceId: 'serv_001',
            serviceName: 'Tire Replacement',
            description: 'Replace front tires with new Continental tires',
            estimatedTime: 90,
            actualTime: 95,
            status: 'completed',
            completedAt: new Date('2024-12-18T10:35:00')
          },
          {
            serviceId: 'serv_002',
            serviceName: 'Wheel Alignment',
            description: 'Perform front wheel alignment',
            estimatedTime: 30,
            actualTime: 40,
            status: 'completed',
            completedAt: new Date('2024-12-18T11:15:00')
          }
        ],
        partsRequired: [
          {
            id: 'part_001',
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
            warranty: '2 years'
          }
        ],
        partsIssued: [
          {
            id: 'part_001',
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
            warranty: '2 years'
          }
        ],
        status: 'completed',
        priority: 'medium',
        progressNotes: [
          {
            timestamp: new Date('2024-12-18T09:00:00'),
            note: 'Job started, removing old tires',
            addedBy: 'tech_001',
            status: 'started'
          },
          {
            timestamp: new Date('2024-12-18T09:45:00'),
            note: 'Old tires removed, mounting new tires',
            addedBy: 'tech_001',
            status: 'in_progress'
          },
          {
            timestamp: new Date('2024-12-18T10:35:00'),
            note: 'New tires mounted and balanced',
            addedBy: 'tech_001',
            status: 'in_progress'
          },
          {
            timestamp: new Date('2024-12-18T11:15:00'),
            note: 'Wheel alignment completed, job finished',
            addedBy: 'tech_001',
            status: 'completed'
          }
        ],
        timeTracking: {
          arrivalTime: new Date('2024-12-18T08:30:00'),
          serviceStartTime: new Date('2024-12-18T09:00:00'),
          serviceEndTime: new Date('2024-12-18T11:15:00'),
          departureTime: new Date('2024-12-18T11:30:00'),
          estimatedDuration: 120,
          actualDuration: 135,
          waitingTime: 30
        },
        estimatedDuration: 120,
        actualDuration: 135,
        qualityChecks: [
          {
            checkPoint: 'Tire mounting',
            status: 'passed',
            checkedBy: 'super_001',
            checkedAt: new Date('2024-12-18T10:40:00'),
            notes: 'Tires properly mounted and balanced'
          },
          {
            checkPoint: 'Wheel alignment',
            status: 'passed',
            checkedBy: 'super_001',
            checkedAt: new Date('2024-12-18T11:20:00'),
            notes: 'Alignment within specifications'
          }
        ],
        workCompleted: true,
        completionNotes: 'All work completed to customer satisfaction',
        customerApproval: true,
        finalInspection: {
          inspectedBy: 'super_001',
          inspectedAt: new Date('2024-12-18T11:25:00'),
          passed: true,
          notes: 'Quality check passed, customer notified'
        },
        createdBy: 'admin',
        startedAt: new Date('2024-12-18T09:00:00'),
        completedAt: new Date('2024-12-18T11:15:00'),
        createdAt: new Date('2024-12-18T08:00:00'),
        updatedAt: new Date('2024-12-18T11:30:00')
      },
      {
        id: 'job_002',
        jobCardNumber: 'JOB-2024-0002',
        orderId: 'order_002',
        customerId: 'cust_002',
        assignedTo: 'tech_002',
        assignedTechnician: {
          id: 'tech_002',
          name: 'Ahmed Salum',
          skills: ['brake_service', 'hydraulic_systems', 'general_repair'],
          experience: '7 years'
        },
        supervisorId: 'super_001',
        workDescription: 'Replace front and rear brake pads on Mitsubishi L200',
        serviceType: 'brake_service',
        workInstructions: [
          'Safely lift vehicle and remove wheels',
          'Remove old brake pads',
          'Inspect brake discs for wear',
          'Install new ceramic brake pads',
          'Check brake fluid level',
          'Test brake system operation'
        ],
        specialRequirements: [
          'Use only Bosch Ceramic Pro brake pads',
          'Check brake fluid for contamination',
          'Ensure proper brake pedal feel'
        ],
        safetyRequirements: [
          'Use proper lifting equipment',
          'Wear safety glasses and gloves',
          'Follow brake service safety procedures'
        ],
        qualityStandards: [
          'Proper brake pad seating',
          'No brake fluid leaks',
          'Brake pedal travel within specs'
        ],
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
        servicesRequired: [
          {
            serviceId: 'serv_003',
            serviceName: 'Front Brake Pad Replacement',
            description: 'Replace front brake pads',
            estimatedTime: 90,
            actualTime: 85,
            status: 'completed',
            completedAt: new Date('2024-12-18T15:55:00')
          },
          {
            serviceId: 'serv_004',
            serviceName: 'Rear Brake Pad Replacement',
            description: 'Replace rear brake pads',
            estimatedTime: 90,
            status: 'in_progress'
          }
        ],
        partsRequired: [
          {
            id: 'part_002',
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
            warranty: '1 year'
          },
          {
            id: 'part_003',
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
            warranty: '1 year'
          }
        ],
        partsIssued: [
          {
            id: 'part_002',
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
            warranty: '1 year'
          }
        ],
        status: 'in_progress',
        priority: 'high',
        progressNotes: [
          {
            timestamp: new Date('2024-12-18T14:30:00'),
            note: 'Job started, vehicle inspection completed',
            addedBy: 'tech_002',
            status: 'started'
          },
          {
            timestamp: new Date('2024-12-18T15:00:00'),
            note: 'Front brake pads removed, installing new ones',
            addedBy: 'tech_002',
            status: 'in_progress'
          },
          {
            timestamp: new Date('2024-12-18T15:55:00'),
            note: 'Front brake pads completed, starting rear pads',
            addedBy: 'tech_002',
            status: 'in_progress'
          }
        ],
        timeTracking: {
          arrivalTime: new Date('2024-12-18T14:00:00'),
          serviceStartTime: new Date('2024-12-18T14:30:00'),
          estimatedDuration: 180,
          waitingTime: 30
        },
        estimatedDuration: 180,
        qualityChecks: [
          {
            checkPoint: 'Front brake pad installation',
            status: 'passed',
            checkedBy: 'super_001',
            checkedAt: new Date('2024-12-18T16:00:00'),
            notes: 'Front brake pads properly installed'
          },
          {
            checkPoint: 'Rear brake pad installation',
            status: 'pending'
          }
        ],
        workCompleted: false,
        createdBy: 'admin',
        startedAt: new Date('2024-12-18T14:30:00'),
        createdAt: new Date('2024-12-18T13:45:00'),
        updatedAt: new Date('2024-12-18T16:00:00')
      },
      {
        id: 'job_003',
        jobCardNumber: 'JOB-2024-0003',
        orderId: 'order_003',
        customerId: 'cust_003',
        assignedTo: 'tech_003',
        assignedTechnician: {
          id: 'tech_003',
          name: 'Hassan Omari',
          skills: ['oil_change', 'motorcycle_service', 'small_repairs'],
          experience: '4 years'
        },
        workDescription: 'Engine oil change for Bajaj Boxer motorcycle',
        serviceType: 'oil_change',
        workInstructions: [
          'Warm up engine to operating temperature',
          'Drain old engine oil completely',
          'Replace oil filter',
          'Add new Shell Advance 4T oil',
          'Check oil level and top up if needed',
          'Reset oil change indicator'
        ],
        specialRequirements: [
          'Use Shell Advance 4T 10W-40 oil only',
          'Dispose of old oil properly',
          'Check for any oil leaks'
        ],
        safetyRequirements: [
          'Engine should be warm but not too hot',
          'Use proper oil drain pan',
          'Wear protective gloves'
        ],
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
        servicesRequired: [
          {
            serviceId: 'serv_005',
            serviceName: 'Oil Change',
            description: 'Change engine oil and filter',
            estimatedTime: 45,
            actualTime: 40,
            status: 'completed',
            completedAt: new Date('2024-12-16T11:10:00')
          }
        ],
        partsRequired: [
          {
            id: 'part_004',
            inventoryItemId: 'inv_oil_001',
            name: 'Engine Oil 10W-40',
            description: 'Motorcycle engine oil',
            category: 'oil',
            brand: 'Shell',
            model: 'Advance 4T',
            condition: 'new',
            quantity: 1,
            unitPrice: 15000,
            totalPrice: 15000
          },
          {
            id: 'part_005',
            name: 'Oil Filter',
            description: 'Motorcycle oil filter',
            category: 'filter',
            condition: 'new',
            quantity: 1,
            unitPrice: 8000,
            totalPrice: 8000
          }
        ],
        partsIssued: [
          {
            id: 'part_004',
            inventoryItemId: 'inv_oil_001',
            name: 'Engine Oil 10W-40',
            description: 'Motorcycle engine oil',
            category: 'oil',
            brand: 'Shell',
            model: 'Advance 4T',
            condition: 'new',
            quantity: 1,
            unitPrice: 15000,
            totalPrice: 15000
          },
          {
            id: 'part_005',
            name: 'Oil Filter',
            description: 'Motorcycle oil filter',
            category: 'filter',
            condition: 'new',
            quantity: 1,
            unitPrice: 8000,
            totalPrice: 8000
          }
        ],
        status: 'completed',
        priority: 'low',
        progressNotes: [
          {
            timestamp: new Date('2024-12-16T10:30:00'),
            note: 'Started oil change, draining old oil',
            addedBy: 'tech_003',
            status: 'started'
          },
          {
            timestamp: new Date('2024-12-16T10:45:00'),
            note: 'Old oil drained, replacing filter',
            addedBy: 'tech_003',
            status: 'in_progress'
          },
          {
            timestamp: new Date('2024-12-16T11:10:00'),
            note: 'New oil added, service completed',
            addedBy: 'tech_003',
            status: 'completed'
          }
        ],
        timeTracking: {
          arrivalTime: new Date('2024-12-16T10:15:00'),
          serviceStartTime: new Date('2024-12-16T10:30:00'),
          serviceEndTime: new Date('2024-12-16T11:10:00'),
          departureTime: new Date('2024-12-16T11:15:00'),
          estimatedDuration: 45,
          actualDuration: 40,
          waitingTime: 15
        },
        estimatedDuration: 45,
        actualDuration: 40,
        qualityChecks: [
          {
            checkPoint: 'Oil level check',
            status: 'passed',
            checkedBy: 'tech_003',
            checkedAt: new Date('2024-12-16T11:12:00'),
            notes: 'Oil level correct, no leaks detected'
          }
        ],
        workCompleted: true,
        completionNotes: 'Oil change completed successfully',
        customerApproval: true,
        finalInspection: {
          inspectedBy: 'tech_003',
          inspectedAt: new Date('2024-12-16T11:15:00'),
          passed: true,
          notes: 'Service completed to standard'
        },
        createdBy: 'admin',
        startedAt: new Date('2024-12-16T10:30:00'),
        completedAt: new Date('2024-12-16T11:10:00'),
        createdAt: new Date('2024-12-16T10:00:00'),
        updatedAt: new Date('2024-12-16T11:15:00')
      }
    ];

    this.jobCards = mockJobCards;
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

  // Job card management methods
  getJobCards(): JobCard[] {
    return [...this.jobCards];
  }

  getJobCard(id: string): JobCard | undefined {
    return this.jobCards.find(j => j.id === id);
  }

  getJobCardByOrder(orderId: string): JobCard | undefined {
    return this.jobCards.find(j => j.orderId === orderId);
  }

  getJobCardsByCustomer(customerId: string): JobCard[] {
    return this.jobCards.filter(j => j.customerId === customerId);
  }

  addJobCard(jobCardData: Omit<JobCard, 'id' | 'jobCardNumber' | 'createdAt' | 'updatedAt'>): JobCard {
    const jobCard: JobCard = {
      ...jobCardData,
      id: this.generateId(),
      jobCardNumber: this.generateJobCardNumber(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    this.jobCards.unshift(jobCard);
    this.notify();
    return jobCard;
  }

  updateJobCard(id: string, updates: Partial<JobCard>): void {
    const index = this.jobCards.findIndex(j => j.id === id);
    if (index !== -1) {
      this.jobCards[index] = { 
        ...this.jobCards[index], 
        ...updates, 
        updatedAt: new Date() 
      };
      this.notify();
    }
  }

  deleteJobCard(id: string): void {
    this.jobCards = this.jobCards.filter(j => j.id !== id);
    this.notify();
  }

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
  }

  private generateJobCardNumber(): string {
    const count = this.jobCards.length + 1;
    const year = new Date().getFullYear();
    return `JOB-${year}-${count.toString().padStart(4, '0')}`;
  }

  // Statistics
  getStats() {
    const total = this.jobCards.length;
    const completed = this.jobCards.filter(j => j.status === 'completed').length;
    const inProgress = this.jobCards.filter(j => j.status === 'in_progress').length;
    const pending = this.jobCards.filter(j => j.status === 'created').length;
    
    return {
      total,
      completed,
      inProgress,
      pending,
      completionRate: total > 0 ? (completed / total) * 100 : 0
    };
  }
}

export const jobCardStore = new JobCardStore();
