import { useState, useEffect } from 'react';
import { invoiceStore } from '@/stores/invoiceStore';
import { Invoice } from '@/types';

export const useInvoiceStore = () => {
  const [invoices, setInvoices] = useState<Invoice[]>([]);

  useEffect(() => {
    // Initial load
    setInvoices(invoiceStore.getInvoices());

    // Subscribe to changes
    const unsubscribe = invoiceStore.subscribe(() => {
      setInvoices(invoiceStore.getInvoices());
    });

    return unsubscribe;
  }, []);

  return {
    invoices,
    addInvoice: invoiceStore.addInvoice.bind(invoiceStore),
    updateInvoice: invoiceStore.updateInvoice.bind(invoiceStore),
    deleteInvoice: invoiceStore.deleteInvoice.bind(invoiceStore),
    getInvoice: invoiceStore.getInvoice.bind(invoiceStore),
    getInvoiceByOrder: invoiceStore.getInvoiceByOrder.bind(invoiceStore),
    getInvoicesByCustomer: invoiceStore.getInvoicesByCustomer.bind(invoiceStore),
    recordPayment: invoiceStore.recordPayment.bind(invoiceStore),
    getStats: invoiceStore.getStats.bind(invoiceStore),
  };
};
