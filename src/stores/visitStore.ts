import { Visit, VisitType, VisitStatus } from '@/types';

class VisitStore {
  private visits: Visit[] = [];
  private listeners: Array<() => void> = [];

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

  // Visit management
  getVisits(): Visit[] {
    return [...this.visits];
  }

  getVisit(id: string): Visit | undefined {
    return this.visits.find(v => v.id === id);
  }

  getCustomerVisits(customerId: string): Visit[] {
    return this.visits.filter(v => v.customerId === customerId);
  }

  getTodaysVisits(): Visit[] {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    return this.visits.filter(v => 
      v.arrivalTime >= today && v.arrivalTime < tomorrow
    );
  }

  getActiveVisits(): Visit[] {
    return this.visits.filter(v => 
      v.status === 'arrived' || v.status === 'in_progress'
    );
  }

  createVisit(visitData: {
    customerId: string;
    customerName: string;
    type: VisitType;
    arrivalTime?: Date;
    estimatedDuration?: number;
    desiredService?: string;
    salesDetails?: {
      productType: string;
      quantity?: number;
      estimatedValue?: number;
    };
    notes?: string;
  }): Visit {
    const visit: Visit = {
      ...visitData,
      id: this.generateId(),
      status: 'arrived',
      arrivalTime: visitData.arrivalTime || new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    this.visits.unshift(visit);
    this.notify();
    return visit;
  }

  updateVisit(id: string, updates: Partial<Visit>): void {
    const index = this.visits.findIndex(v => v.id === id);
    if (index !== -1) {
      this.visits[index] = { 
        ...this.visits[index], 
        ...updates, 
        updatedAt: new Date() 
      };
      this.notify();
    }
  }

  startVisit(id: string): void {
    this.updateVisit(id, { status: 'in_progress' });
  }

  completeVisit(id: string, departureTime?: Date): void {
    const visit = this.getVisit(id);
    if (visit) {
      const departure = departureTime || new Date();
      const actualDuration = Math.round(
        (departure.getTime() - visit.arrivalTime.getTime()) / (1000 * 60)
      );
      
      this.updateVisit(id, {
        status: 'completed',
        departureTime: departure,
        actualDuration,
      });
    }
  }

  cancelVisit(id: string, reason?: string): void {
    this.updateVisit(id, {
      status: 'cancelled',
      notes: reason ? `${this.getVisit(id)?.notes || ''}\nCancellation reason: ${reason}`.trim() : undefined,
    });
  }

  deleteVisit(id: string): void {
    this.visits = this.visits.filter(v => v.id !== id);
    this.notify();
  }

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
  }

  // Statistics and analytics
  getVisitStats() {
    const total = this.visits.length;
    const today = this.getTodaysVisits();
    const active = this.getActiveVisits();
    
    const byType = this.visits.reduce((acc, visit) => {
      acc[visit.type] = (acc[visit.type] || 0) + 1;
      return acc;
    }, {} as Record<VisitType, number>);

    const byStatus = this.visits.reduce((acc, visit) => {
      acc[visit.status] = (acc[visit.status] || 0) + 1;
      return acc;
    }, {} as Record<VisitStatus, number>);

    const averageDuration = this.visits
      .filter(v => v.actualDuration)
      .reduce((sum, v) => sum + (v.actualDuration || 0), 0) / 
      this.visits.filter(v => v.actualDuration).length || 0;

    return {
      total,
      todayCount: today.length,
      activeCount: active.length,
      byType,
      byStatus,
      averageDuration: Math.round(averageDuration),
    };
  }
}

export const visitStore = new VisitStore();
