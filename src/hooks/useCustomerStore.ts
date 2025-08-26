import { useState, useEffect } from 'react';
import { customerStore } from '@/stores/customerStore';
import { Customer, DraftCustomer } from '@/types';

export const useCustomerStore = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [drafts, setDrafts] = useState<DraftCustomer[]>([]);

  useEffect(() => {
    // Initial load
    setCustomers(customerStore.getCustomers());
    setDrafts(customerStore.getDrafts());

    // Subscribe to changes
    const unsubscribe = customerStore.subscribe(() => {
      setCustomers(customerStore.getCustomers());
      setDrafts(customerStore.getDrafts());
    });

    return unsubscribe;
  }, []);

  return {
    customers,
    drafts,
    addCustomer: customerStore.addCustomer.bind(customerStore),
    updateCustomer: customerStore.updateCustomer.bind(customerStore),
    deleteCustomer: customerStore.deleteCustomer.bind(customerStore),
    getCustomer: customerStore.getCustomer.bind(customerStore),
    searchCustomers: customerStore.searchCustomers.bind(customerStore),
    saveDraft: customerStore.saveDraft.bind(customerStore),
    getDraft: customerStore.getDraft.bind(customerStore),
    deleteDraft: customerStore.deleteDraft.bind(customerStore),
    finalizeDraft: customerStore.finalizeDraft.bind(customerStore),
    getStats: customerStore.getStats.bind(customerStore),
  };
};
