import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Search, Filter, Eye, Edit, Clock, User, CheckCircle, AlertCircle } from "lucide-react";
import { useApp } from "@/contexts/AppContext";
import { JobCard, JobCardStatus } from "@/types";

export default function JobCardsPage() {
  const { jobCards, addJobCard, updateJobCard, orders, customers } = useApp();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<JobCardStatus | "all">("all");
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const [newJobCard, setNewJobCard] = useState({
    orderId: "",
    assignedTo: "",
    estimatedHours: 1,
    instructions: "",
    priority: "medium" as const
  });

  const filteredJobCards = jobCards.filter(jobCard => {
    const matchesSearch = jobCard.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         jobCard.instructions.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || jobCard.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleCreateJobCard = () => {
    addJobCard({
      ...newJobCard,
      status: "assigned",
      actualHours: 0,
      notes: [],
      materials: [],
      timeIn: null,
      timeOut: null
    });
    setIsCreateOpen(false);
    setNewJobCard({
      orderId: "",
      assignedTo: "",
      estimatedHours: 1,
      instructions: "",
      priority: "medium"
    });
  };

  const getStatusColor = (status: JobCardStatus) => {
    switch (status) {
      case "assigned": return "status-pending";
      case "in_progress": return "status-in-progress";
      case "completed": return "status-completed";
      case "on_hold": return "status-cancelled";
      default: return "status-pending";
    }
  };

  const getStatusIcon = (status: JobCardStatus) => {
    switch (status) {
      case "assigned": return <Clock className="w-4 h-4" />;
      case "in_progress": return <AlertCircle className="w-4 h-4" />;
      case "completed": return <CheckCircle className="w-4 h-4" />;
      case "on_hold": return <AlertCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Job Cards</h1>
          <p className="text-muted-foreground">Track work assignments and progress</p>
        </div>
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-primary hover:bg-gradient-primary/90">
              <Plus className="w-4 h-4 mr-2" />
              New Job Card
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Job Card</DialogTitle>
              <DialogDescription>
                Assign work to a technician with detailed instructions
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="order">Order</Label>
                  <Select value={newJobCard.orderId} onValueChange={(value) => setNewJobCard({...newJobCard, orderId: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select order" />
                    </SelectTrigger>
                    <SelectContent>
                      {orders.map((order) => {
                        const customer = customers.find(c => c.id === order.customerId);
                        return (
                          <SelectItem key={order.id} value={order.id}>
                            Order #{order.id.slice(-6).toUpperCase()} - {customer?.name}
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="assignedTo">Assign To</Label>
                  <Input
                    value={newJobCard.assignedTo}
                    onChange={(e) => setNewJobCard({...newJobCard, assignedTo: e.target.value})}
                    placeholder="Technician name"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="estimatedHours">Estimated Hours</Label>
                  <Input
                    type="number"
                    min="0.5"
                    step="0.5"
                    value={newJobCard.estimatedHours}
                    onChange={(e) => setNewJobCard({...newJobCard, estimatedHours: parseFloat(e.target.value) || 1})}
                    placeholder="2.5"
                  />
                </div>
                <div>
                  <Label htmlFor="priority">Priority</Label>
                  <Select value={newJobCard.priority} onValueChange={(value: "low" | "medium" | "high") => setNewJobCard({...newJobCard, priority: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="instructions">Work Instructions</Label>
                <Textarea
                  value={newJobCard.instructions}
                  onChange={(e) => setNewJobCard({...newJobCard, instructions: e.target.value})}
                  placeholder="Detailed instructions for the technician..."
                  rows={4}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateJobCard} className="bg-gradient-primary hover:bg-gradient-primary/90">
                Create Job Card
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search job cards..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={(value: JobCardStatus | "all") => setStatusFilter(value)}>
              <SelectTrigger className="w-48">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="assigned">Assigned</SelectItem>
                <SelectItem value="in_progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="on_hold">On Hold</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Job Cards List */}
      <div className="grid gap-4">
        {filteredJobCards.map((jobCard) => {
          const order = orders.find(o => o.id === jobCard.orderId);
          const customer = order ? customers.find(c => c.id === order.customerId) : null;
          
          return (
            <Card key={jobCard.id} className="hover:shadow-elegant transition-all duration-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {getStatusIcon(jobCard.status)}
                    <div>
                      <CardTitle className="text-lg">Job Card #{jobCard.id.slice(-6).toUpperCase()}</CardTitle>
                      <CardDescription>
                        {customer?.name} • Order #{order?.id.slice(-6).toUpperCase()}
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getStatusColor(jobCard.status)}>
                      {jobCard.status.replace('_', ' ')}
                    </Badge>
                    <Badge variant="outline" className={
                      jobCard.priority === "high" ? "border-destructive text-destructive" :
                      jobCard.priority === "medium" ? "border-warning text-warning" :
                      "border-muted-foreground text-muted-foreground"
                    }>
                      {jobCard.priority}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Assigned To</p>
                    <p className="font-medium flex items-center gap-1">
                      <User className="w-3 h-3" />
                      {jobCard.assignedTo}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Estimated Time</p>
                    <p className="font-medium flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {jobCard.estimatedHours}h
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Created</p>
                    <p className="font-medium">{jobCard.createdAt.toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm text-muted-foreground mb-2">Instructions</p>
                  <p className="text-sm bg-muted/30 p-3 rounded-lg">{jobCard.instructions}</p>
                </div>

                {jobCard.timeIn && (
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Time In</p>
                      <p className="font-medium">{jobCard.timeIn.toLocaleTimeString()}</p>
                    </div>
                    {jobCard.timeOut && (
                      <div>
                        <p className="text-sm text-muted-foreground">Time Out</p>
                        <p className="font-medium">{jobCard.timeOut.toLocaleTimeString()}</p>
                      </div>
                    )}
                  </div>
                )}

                <div className="flex justify-end gap-2">
                  {jobCard.status === "assigned" && (
                    <Button 
                      size="sm" 
                      onClick={() => updateJobCard(jobCard.id, { 
                        status: "in_progress", 
                        timeIn: new Date() 
                      })}
                      className="bg-gradient-primary hover:bg-gradient-primary/90"
                    >
                      Start Work
                    </Button>
                  )}
                  {jobCard.status === "in_progress" && (
                    <Button 
                      size="sm" 
                      onClick={() => updateJobCard(jobCard.id, { 
                        status: "completed", 
                        timeOut: new Date(),
                        actualHours: jobCard.timeIn ? 
                          (new Date().getTime() - jobCard.timeIn.getTime()) / (1000 * 60 * 60) : 
                          jobCard.estimatedHours
                      })}
                      variant="outline"
                    >
                      Complete
                    </Button>
                  )}
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4 mr-1" />
                    View
                  </Button>
                  <Button variant="outline" size="sm">
                    <Edit className="w-4 h-4 mr-1" />
                    Edit
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredJobCards.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <AlertCircle className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">No job cards found</h3>
            <p className="text-muted-foreground">Create job cards to assign work to technicians</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}