import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { 
  Play, 
  Pause, 
  Square, 
  Clock, 
  Timer, 
  CheckCircle, 
  AlertCircle, 
  Activity, 
  Calendar, 
  User, 
  BarChart3,
  TrendingUp,
  Target,
  Zap
} from "lucide-react";
import { Order, JobCard, TimeTracking, ServiceStatus, JobCardStatus } from "@/types";
import { useAuth } from "@/contexts/AuthContext";
import WorkflowService from "@/services/workflowService";
import { toast } from "sonner";

interface TimeTrackingSystemProps {
  orderId?: string;
  jobCardId?: string;
  onStatusUpdate?: (status: string) => void;
}

interface ActiveTimer {
  id: string;
  type: 'order' | 'jobcard';
  title: string;
  startTime: Date;
  elapsedTime: number;
  status: string;
}

const TimeTrackingSystem: React.FC<TimeTrackingSystemProps> = ({
  orderId,
  jobCardId,
  onStatusUpdate
}) => {
  const { currentUser } = useAuth();
  
  // State Management
  const [activeTimers, setActiveTimers] = useState<ActiveTimer[]>([]);
  const [selectedTimer, setSelectedTimer] = useState<ActiveTimer | null>(null);
  const [showStatusDialog, setShowStatusDialog] = useState(false);
  const [newStatus, setNewStatus] = useState('');
  const [statusNotes, setStatusNotes] = useState('');
  const [timeBreakdown, setTimeBreakdown] = useState<any[]>([]);

  // Mock data for demonstration
  const [orders, setOrders] = useState<Order[]>([]);
  const [jobCards, setJobCards] = useState<JobCard[]>([]);

  useEffect(() => {
    loadActiveWork();
    const interval = setInterval(updateTimers, 1000);
    return () => clearInterval(interval);
  }, []);

  const loadActiveWork = () => {
    // Mock active work items
    const mockOrders: Order[] = [
      {
        id: 'order1',
        orderNumber: 'ORD-20241218-0156',
        customerId: 'customer1',
        customerInfo: { firstName: 'John', lastName: 'Mwalimu', phone: '+255789123456', type: 'personal' },
        type: 'tire_service',
        title: 'Tire Service - Michelin Replacement',
        description: 'Replace 4 tires with Michelin 195/65R15',
        priority: 'medium',
        status: 'in_progress',
        items: [],
        subtotal: 720000,
        taxAmount: 129600,
        totalAmount: 849600,
        currency: 'TSH',
        timeTracking: {
          arrivalTime: new Date('2024-12-18T09:00:00'),
          serviceStartTime: new Date('2024-12-18T09:15:00'),
          estimatedDuration: 120,
          breakdowns: [
            {
              activity: 'Initial inspection',
              startTime: new Date('2024-12-18T09:15:00'),
              endTime: new Date('2024-12-18T09:30:00'),
              duration: 15
            }
          ]
        },
        completionPercentage: 60,
        paymentStatus: 'pending',
        createdBy: 'admin',
        createdAt: new Date('2024-12-18T09:00:00'),
        updatedAt: new Date('2024-12-18T10:30:00')
      }
    ];

    const mockJobCards: JobCard[] = [
      {
        id: 'jobcard1',
        jobCardNumber: 'JC-20241218-0156',
        orderId: 'order1',
        customerId: 'customer1',
        assignedTo: currentUser?.id || 'tech1',
        assignedTechnician: {
          id: currentUser?.id || 'tech1',
          name: currentUser?.name || 'David Kibe',
          skills: ['tire_service', 'wheel_alignment'],
          experience: '5 years'
        },
        workDescription: 'Replace 4 Michelin tires with proper alignment',
        serviceType: 'tire_service',
        workInstructions: ['Remove old tires', 'Inspect rims', 'Mount new tires', 'Balance wheels'],
        status: 'in_progress',
        priority: 'medium',
        progressNotes: [],
        timeTracking: {
          arrivalTime: new Date('2024-12-18T09:00:00'),
          serviceStartTime: new Date('2024-12-18T09:15:00'),
          estimatedDuration: 120,
          breakdowns: []
        },
        estimatedDuration: 120,
        partsRequired: [],
        partsIssued: [],
        qualityChecks: [],
        createdBy: 'system',
        createdAt: new Date('2024-12-18T09:00:00'),
        updatedAt: new Date('2024-12-18T10:30:00')
      }
    ];

    setOrders(mockOrders);
    setJobCards(mockJobCards);

    // Create active timers for in-progress items
    const timers: ActiveTimer[] = [
      ...mockOrders
        .filter(order => order.status === 'in_progress' && order.timeTracking.serviceStartTime)
        .map(order => ({
          id: order.id,
          type: 'order' as const,
          title: order.title,
          startTime: order.timeTracking.serviceStartTime!,
          elapsedTime: 0,
          status: order.status
        })),
      ...mockJobCards
        .filter(jobCard => jobCard.status === 'in_progress' && jobCard.timeTracking.serviceStartTime)
        .map(jobCard => ({
          id: jobCard.id,
          type: 'jobcard' as const,
          title: jobCard.workDescription,
          startTime: jobCard.timeTracking.serviceStartTime!,
          elapsedTime: 0,
          status: jobCard.status
        }))
    ];

    setActiveTimers(timers);
  };

  const updateTimers = () => {
    setActiveTimers(prev => prev.map(timer => ({
      ...timer,
      elapsedTime: Math.floor((new Date().getTime() - timer.startTime.getTime()) / 1000)
    })));
  };

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`;
    } else if (minutes > 0) {
      return `${minutes}m ${secs}s`;
    } else {
      return `${secs}s`;
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-GB', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const startTimer = (id: string, type: 'order' | 'jobcard') => {
    const now = new Date();
    
    if (type === 'order') {
      const order = orders.find(o => o.id === id);
      if (order && !order.timeTracking.serviceStartTime) {
        const updatedOrder = {
          ...order,
          status: 'in_progress' as any,
          timeTracking: {
            ...order.timeTracking,
            serviceStartTime: now
          }
        };
        setOrders(prev => prev.map(o => o.id === id ? updatedOrder : o));
        
        const newTimer: ActiveTimer = {
          id,
          type,
          title: order.title,
          startTime: now,
          elapsedTime: 0,
          status: 'in_progress'
        };
        setActiveTimers(prev => [...prev, newTimer]);
        
        toast.success('Timer started for order');
      }
    } else {
      const jobCard = jobCards.find(j => j.id === id);
      if (jobCard && !jobCard.timeTracking.serviceStartTime) {
        const updatedJobCard = {
          ...jobCard,
          status: 'in_progress' as JobCardStatus,
          timeTracking: {
            ...jobCard.timeTracking,
            serviceStartTime: now
          }
        };
        setJobCards(prev => prev.map(j => j.id === id ? updatedJobCard : j));
        
        const newTimer: ActiveTimer = {
          id,
          type,
          title: jobCard.workDescription,
          startTime: now,
          elapsedTime: 0,
          status: 'in_progress'
        };
        setActiveTimers(prev => [...prev, newTimer]);
        
        toast.success('Timer started for job card');
      }
    }
  };

  const pauseTimer = (id: string, type: 'order' | 'jobcard') => {
    const timer = activeTimers.find(t => t.id === id);
    if (!timer) return;

    // Add break activity
    const breakActivity = {
      activity: 'Break/Pause',
      startTime: new Date(),
      duration: 0
    };

    if (type === 'order') {
      const order = orders.find(o => o.id === id);
      if (order) {
        const updatedOrder = {
          ...order,
          status: 'on_hold' as any,
          timeTracking: {
            ...order.timeTracking,
            breakdowns: [...(order.timeTracking.breakdowns || []), breakActivity]
          }
        };
        setOrders(prev => prev.map(o => o.id === id ? updatedOrder : o));
      }
    } else {
      const jobCard = jobCards.find(j => j.id === id);
      if (jobCard) {
        const updatedJobCard = {
          ...jobCard,
          status: 'on_hold' as JobCardStatus,
          timeTracking: {
            ...jobCard.timeTracking,
            breakdowns: [...(jobCard.timeTracking.breakdowns || []), breakActivity]
          }
        };
        setJobCards(prev => prev.map(j => j.id === id ? updatedJobCard : j));
      }
    }

    setActiveTimers(prev => prev.map(t => 
      t.id === id ? { ...t, status: 'on_hold' } : t
    ));
    
    toast.info('Timer paused');
  };

  const resumeTimer = (id: string, type: 'order' | 'jobcard') => {
    if (type === 'order') {
      const order = orders.find(o => o.id === id);
      if (order) {
        const updatedOrder = {
          ...order,
          status: 'in_progress' as any
        };
        setOrders(prev => prev.map(o => o.id === id ? updatedOrder : o));
      }
    } else {
      const jobCard = jobCards.find(j => j.id === id);
      if (jobCard) {
        const updatedJobCard = {
          ...jobCard,
          status: 'in_progress' as JobCardStatus
        };
        setJobCards(prev => prev.map(j => j.id === id ? updatedJobCard : j));
      }
    }

    setActiveTimers(prev => prev.map(t => 
      t.id === id ? { ...t, status: 'in_progress' } : t
    ));
    
    toast.success('Timer resumed');
  };

  const completeTimer = (id: string, type: 'order' | 'jobcard') => {
    const timer = activeTimers.find(t => t.id === id);
    if (!timer) return;

    const now = new Date();
    const actualDuration = Math.floor((now.getTime() - timer.startTime.getTime()) / (1000 * 60));

    if (type === 'order') {
      const order = orders.find(o => o.id === id);
      if (order) {
        const updatedOrder = {
          ...order,
          status: 'completed' as any,
          completionPercentage: 100,
          actualCompletion: now,
          timeTracking: {
            ...order.timeTracking,
            serviceEndTime: now,
            departureTime: now,
            actualDuration
          }
        };
        setOrders(prev => prev.map(o => o.id === id ? updatedOrder : o));
        
        // Auto-generate invoice
        WorkflowService.updateOrderStatus(id, 'completed', currentUser?.id || 'system');
      }
    } else {
      const jobCard = jobCards.find(j => j.id === id);
      if (jobCard) {
        const updatedJobCard = {
          ...jobCard,
          status: 'completed' as JobCardStatus,
          workCompleted: true,
          completedAt: now,
          timeTracking: {
            ...jobCard.timeTracking,
            serviceEndTime: now,
            actualDuration
          }
        };
        setJobCards(prev => prev.map(j => j.id === id ? updatedJobCard : j));
        
        // Update job card status
        WorkflowService.updateJobCardStatus(id, 'completed', currentUser?.id || 'system', 'Work completed successfully');
      }
    }

    setActiveTimers(prev => prev.filter(t => t.id !== id));
    
    toast.success(`${type === 'order' ? 'Order' : 'Job card'} completed successfully!`);
    
    if (onStatusUpdate) {
      onStatusUpdate('completed');
    }
  };

  const handleStatusChange = (timer: ActiveTimer) => {
    setSelectedTimer(timer);
    setNewStatus('');
    setStatusNotes('');
    setShowStatusDialog(true);
  };

  const updateStatus = async () => {
    if (!selectedTimer || !newStatus) return;

    try {
      if (selectedTimer.type === 'order') {
        await WorkflowService.updateOrderStatus(selectedTimer.id, newStatus, currentUser?.id || 'system');
      } else {
        await WorkflowService.updateJobCardStatus(selectedTimer.id, newStatus, currentUser?.id || 'system', statusNotes);
      }

      // Update local state
      setActiveTimers(prev => prev.map(t => 
        t.id === selectedTimer.id ? { ...t, status: newStatus } : t
      ));

      toast.success('Status updated successfully');
      setShowStatusDialog(false);
      
      if (onStatusUpdate) {
        onStatusUpdate(newStatus);
      }
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const getStatusColor = (status: string) => {
    const colors = {
      'created': 'bg-gray-100 text-gray-800',
      'assigned': 'bg-blue-100 text-blue-800',
      'in_progress': 'bg-orange-100 text-orange-800',
      'on_hold': 'bg-yellow-100 text-yellow-800',
      'completed': 'bg-green-100 text-green-800',
      'cancelled': 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const calculateEfficiency = (timer: ActiveTimer) => {
    const item = timer.type === 'order' 
      ? orders.find(o => o.id === timer.id)
      : jobCards.find(j => j.id === timer.id);
    
    if (!item) return 0;
    
    const estimatedMinutes = item.timeTracking.estimatedDuration || 120;
    const actualMinutes = timer.elapsedTime / 60;
    
    return Math.round((estimatedMinutes / actualMinutes) * 100);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Time Tracking & Status Management</h2>
          <p className="text-muted-foreground">Monitor active work and manage status updates in real-time</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-sm">
            <Activity className="w-4 h-4 mr-1" />
            {activeTimers.length} Active
          </Badge>
        </div>
      </div>

      {/* Active Timers */}
      {activeTimers.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {activeTimers.map((timer) => (
            <Card key={timer.id} className="bg-gradient-to-br from-white to-gray-50 shadow-lg">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold">{timer.title}</CardTitle>
                  <Badge className={getStatusColor(timer.status)}>
                    {timer.status.replace('_', ' ')}
                  </Badge>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Timer className="w-4 h-4" />
                  <span>{timer.type === 'order' ? 'Order' : 'Job Card'}</span>
                  <span>•</span>
                  <span>Started at {formatTime(timer.startTime)}</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Timer Display */}
                <div className="text-center bg-blue-50 rounded-lg p-4">
                  <div className="text-3xl font-bold text-blue-600 mb-1">
                    {formatDuration(timer.elapsedTime)}
                  </div>
                  <div className="text-sm text-blue-500">
                    Efficiency: {calculateEfficiency(timer)}%
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2">
                  {timer.status === 'in_progress' ? (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => pauseTimer(timer.id, timer.type)}
                        className="flex-1"
                      >
                        <Pause className="w-4 h-4 mr-2" />
                        Pause
                      </Button>
                      <Button
                        onClick={() => completeTimer(timer.id, timer.type)}
                        className="flex-1 bg-green-600 hover:bg-green-700"
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Complete
                      </Button>
                    </>
                  ) : timer.status === 'on_hold' ? (
                    <>
                      <Button
                        onClick={() => resumeTimer(timer.id, timer.type)}
                        className="flex-1 bg-blue-600 hover:bg-blue-700"
                      >
                        <Play className="w-4 h-4 mr-2" />
                        Resume
                      </Button>
                      <Button
                        onClick={() => completeTimer(timer.id, timer.type)}
                        className="flex-1 bg-green-600 hover:bg-green-700"
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Complete
                      </Button>
                    </>
                  ) : (
                    <Button
                      onClick={() => startTimer(timer.id, timer.type)}
                      className="flex-1 bg-blue-600 hover:bg-blue-700"
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Start
                    </Button>
                  )}
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleStatusChange(timer)}
                  >
                    <Activity className="w-4 h-4 mr-2" />
                    Update Status
                  </Button>
                </div>

                {/* Progress Indicator */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>{timer.type === 'order' 
                      ? orders.find(o => o.id === timer.id)?.completionPercentage || 0
                      : 75}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                      style={{ 
                        width: `${timer.type === 'order' 
                          ? orders.find(o => o.id === timer.id)?.completionPercentage || 0
                          : 75}%` 
                      }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="text-center py-12">
          <CardContent>
            <Clock className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-lg font-medium mb-2">No Active Timers</h3>
            <p className="text-muted-foreground">
              Start working on orders or job cards to begin time tracking
            </p>
          </CardContent>
        </Card>
      )}

      {/* Available Work Items */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Target className="w-5 h-5 mr-2" />
            Available Work Items
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {/* Orders */}
            {orders.filter(order => order.status === 'created' || order.status === 'assigned').map(order => (
              <div key={order.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <h4 className="font-medium">{order.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    Order {order.orderNumber} • Est. {order.timeTracking.estimatedDuration} min
                  </p>
                </div>
                <Button
                  onClick={() => startTimer(order.id, 'order')}
                  size="sm"
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Play className="w-4 h-4 mr-2" />
                  Start
                </Button>
              </div>
            ))}

            {/* Job Cards */}
            {jobCards.filter(jobCard => jobCard.status === 'created' || jobCard.status === 'assigned').map(jobCard => (
              <div key={jobCard.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <h4 className="font-medium">{jobCard.workDescription}</h4>
                  <p className="text-sm text-muted-foreground">
                    Job Card {jobCard.jobCardNumber} • Est. {jobCard.estimatedDuration} min
                  </p>
                </div>
                <Button
                  onClick={() => startTimer(jobCard.id, 'jobcard')}
                  size="sm"
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Play className="w-4 h-4 mr-2" />
                  Start
                </Button>
              </div>
            ))}

            {orders.filter(o => o.status === 'created' || o.status === 'assigned').length === 0 && 
             jobCards.filter(j => j.status === 'created' || j.status === 'assigned').length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <Zap className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>All work items are currently in progress or completed</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Status Update Dialog */}
      <Dialog open={showStatusDialog} onOpenChange={setShowStatusDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update Status</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">New Status</label>
              <Select value={newStatus} onValueChange={setNewStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="Select new status" />
                </SelectTrigger>
                <SelectContent>
                  {selectedTimer?.type === 'order' ? (
                    <>
                      <SelectItem value="assigned">Assigned</SelectItem>
                      <SelectItem value="in_progress">In Progress</SelectItem>
                      <SelectItem value="on_hold">On Hold</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </>
                  ) : (
                    <>
                      <SelectItem value="assigned">Assigned</SelectItem>
                      <SelectItem value="started">Started</SelectItem>
                      <SelectItem value="in_progress">In Progress</SelectItem>
                      <SelectItem value="testing">Testing</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="on_hold">On Hold</SelectItem>
                    </>
                  )}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Notes (Optional)</label>
              <Textarea
                value={statusNotes}
                onChange={(e) => setStatusNotes(e.target.value)}
                placeholder="Add any notes about this status change..."
                rows={3}
              />
            </div>

            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowStatusDialog(false)}>
                Cancel
              </Button>
              <Button onClick={updateStatus} disabled={!newStatus}>
                Update Status
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TimeTrackingSystem;
