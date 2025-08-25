import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Search, Filter, Eye, Download, Send, Receipt, Calendar, DollarSign } from "lucide-react";
import { useApp } from "@/contexts/AppContext";
import { Invoice, InvoiceStatus } from "@/types";

export default function InvoicesPage() {
  const { invoices, customers, orders } = useApp();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<InvoiceStatus | "all">("all");
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [isViewOpen, setIsViewOpen] = useState(false);

  const filteredInvoices = invoices.filter(invoice => {
    const customer = customers.find(c => c.id === invoice.customerId);
    const matchesSearch = invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         "";
    const matchesStatus = statusFilter === "all" || invoice.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: InvoiceStatus) => {
    switch (status) {
      case "draft": return "status-pending";
      case "sent": return "status-in-progress";
      case "paid": return "status-completed";
      case "overdue": return "status-cancelled";
      default: return "status-pending";
    }
  };

  const totalPending = invoices.filter(inv => inv.status === "sent" || inv.status === "draft").reduce((sum, inv) => sum + inv.totalAmount, 0);
  const totalPaid = invoices.filter(inv => inv.status === "paid").reduce((sum, inv) => sum + inv.totalAmount, 0);
  const overdueCount = invoices.filter(inv => inv.status === "overdue").length;

  const handleViewInvoice = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setIsViewOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Invoices</h1>
          <p className="text-muted-foreground">Manage customer invoices and payments</p>
        </div>
        <Button className="bg-gradient-primary hover:bg-gradient-primary/90">
          <Plus className="w-4 h-4 mr-2" />
          Create Invoice
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Receipt className="w-8 h-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Total Invoices</p>
                <p className="text-xl font-bold">{invoices.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Calendar className="w-8 h-8 text-warning" />
              <div>
                <p className="text-sm text-muted-foreground">Pending Amount</p>
                <p className="text-xl font-bold text-warning">TSh {totalPending.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <DollarSign className="w-8 h-8 text-success" />
              <div>
                <p className="text-sm text-muted-foreground">Paid Amount</p>
                <p className="text-xl font-bold text-success">TSh {totalPaid.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Receipt className="w-8 h-8 text-destructive" />
              <div>
                <p className="text-sm text-muted-foreground">Overdue</p>
                <p className="text-xl font-bold text-destructive">{overdueCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search invoices..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={(value: InvoiceStatus | "all") => setStatusFilter(value)}>
              <SelectTrigger className="w-48">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="sent">Sent</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="overdue">Overdue</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Invoices List */}
      <div className="grid gap-4">
        {filteredInvoices.map((invoice) => {
          const customer = customers.find(c => c.id === invoice.customerId);
          const order = orders.find(o => o.id === invoice.orderId);
          
          return (
            <Card key={invoice.id} className="hover:shadow-elegant transition-all duration-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Receipt className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Invoice #{invoice.invoiceNumber}</CardTitle>
                      <CardDescription>
                        {customer?.name} • Order #{order?.id.slice(-6).toUpperCase()}
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getStatusColor(invoice.status)}>
                      {invoice.status.toUpperCase()}
                    </Badge>
                    <Badge variant="outline" className="text-success">
                      TSh {invoice.totalAmount.toLocaleString()}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Issue Date</p>
                    <p className="font-medium">{invoice.issueDate.toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Due Date</p>
                    <p className="font-medium">{invoice.dueDate.toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Subtotal</p>
                    <p className="font-medium">TSh {invoice.subtotal.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Tax Amount</p>
                    <p className="font-medium">TSh {invoice.taxAmount.toLocaleString()}</p>
                  </div>
                </div>

                {invoice.items.length > 0 && (
                  <div className="mb-4">
                    <p className="text-sm font-medium mb-2">Items ({invoice.items.length}):</p>
                    <div className="space-y-1">
                      {invoice.items.slice(0, 3).map((item, index) => (
                        <div key={index} className="text-sm text-muted-foreground flex justify-between">
                          <span>{item.description}</span>
                          <span>TSh {(item.quantity * item.unitPrice).toLocaleString()}</span>
                        </div>
                      ))}
                      {invoice.items.length > 3 && (
                        <p className="text-sm text-muted-foreground">
                          +{invoice.items.length - 3} more items
                        </p>
                      )}
                    </div>
                  </div>
                )}

                <div className="flex justify-end gap-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleViewInvoice(invoice)}
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    View
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-1" />
                    Download
                  </Button>
                  {invoice.status === "draft" && (
                    <Button size="sm" className="bg-gradient-primary hover:bg-gradient-primary/90">
                      <Send className="w-4 h-4 mr-1" />
                      Send
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredInvoices.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <Receipt className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">No invoices found</h3>
            <p className="text-muted-foreground">Invoices will be automatically generated from completed orders</p>
          </CardContent>
        </Card>
      )}

      {/* Invoice View Dialog */}
      <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedInvoice && (
            <>
              <DialogHeader>
                <DialogTitle>Invoice #{selectedInvoice.invoiceNumber}</DialogTitle>
                <DialogDescription>
                  Invoice details and breakdown
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6">
                {/* Invoice Header */}
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-medium mb-2">Bill To:</h3>
                    <div className="text-sm text-muted-foreground">
                      <p>{customers.find(c => c.id === selectedInvoice.customerId)?.name}</p>
                      <p>{customers.find(c => c.id === selectedInvoice.customerId)?.email}</p>
                      <p>{customers.find(c => c.id === selectedInvoice.customerId)?.phone}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge className={getStatusColor(selectedInvoice.status)} className="mb-2">
                      {selectedInvoice.status.toUpperCase()}
                    </Badge>
                    <div className="text-sm">
                      <p><strong>Issue Date:</strong> {selectedInvoice.issueDate.toLocaleDateString()}</p>
                      <p><strong>Due Date:</strong> {selectedInvoice.dueDate.toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>

                {/* Invoice Items */}
                <div>
                  <h3 className="font-medium mb-4">Items</h3>
                  <div className="border rounded-lg overflow-hidden">
                    <div className="grid grid-cols-5 gap-4 p-3 bg-muted/50 font-medium text-sm">
                      <span>Description</span>
                      <span className="text-center">Quantity</span>
                      <span className="text-right">Unit Price</span>
                      <span className="text-right">Tax</span>
                      <span className="text-right">Total</span>
                    </div>
                    {selectedInvoice.items.map((item, index) => (
                      <div key={index} className="grid grid-cols-5 gap-4 p-3 border-t text-sm">
                        <span>{item.description}</span>
                        <span className="text-center">{item.quantity}</span>
                        <span className="text-right">TSh {item.unitPrice.toLocaleString()}</span>
                        <span className="text-right">TSh 0</span>
                        <span className="text-right font-medium">
                          TSh {(item.quantity * item.unitPrice).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Invoice Totals */}
                <div className="flex justify-end">
                  <div className="w-80 space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span>TSh {selectedInvoice.subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tax:</span>
                      <span>TSh {selectedInvoice.taxAmount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2 font-bold">
                      <span>Total:</span>
                      <span>TSh {selectedInvoice.totalAmount.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsViewOpen(false)}>
                  Close
                </Button>
                <Button>
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}