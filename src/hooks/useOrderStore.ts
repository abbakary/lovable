import { useState, useEffect } from 'react';
import { orderStore } from '@/stores/orderStore';
import { Order } from '@/types';

export const useOrderStore = () => {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    // Initial load
    setOrders(orderStore.getOrders());

    // Subscribe to changes
    const unsubscribe = orderStore.subscribe(() => {
      setOrders(orderStore.getOrders());
    });

    return unsubscribe;
  }, []);

  return {
    orders,
    addOrder: orderStore.addOrder.bind(orderStore),
    updateOrder: orderStore.updateOrder.bind(orderStore),
    deleteOrder: orderStore.deleteOrder.bind(orderStore),
    getOrder: orderStore.getOrder.bind(orderStore),
    getOrdersByCustomer: orderStore.getOrdersByCustomer.bind(orderStore),
    getStats: orderStore.getStats.bind(orderStore),
  };
};
