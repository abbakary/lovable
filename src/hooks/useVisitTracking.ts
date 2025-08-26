import { useState, useEffect } from 'react';
import { visitStore } from '@/stores/visitStore';
import { Visit, VisitType } from '@/types';

export const useVisitTracking = () => {
  const [visits, setVisits] = useState<Visit[]>([]);

  useEffect(() => {
    // Initial load
    setVisits(visitStore.getVisits());

    // Subscribe to changes
    const unsubscribe = visitStore.subscribe(() => {
      setVisits(visitStore.getVisits());
    });

    return unsubscribe;
  }, []);

  return {
    visits,
    todaysVisits: visitStore.getTodaysVisits(),
    activeVisits: visitStore.getActiveVisits(),
    createVisit: visitStore.createVisit.bind(visitStore),
    updateVisit: visitStore.updateVisit.bind(visitStore),
    startVisit: visitStore.startVisit.bind(visitStore),
    completeVisit: visitStore.completeVisit.bind(visitStore),
    cancelVisit: visitStore.cancelVisit.bind(visitStore),
    deleteVisit: visitStore.deleteVisit.bind(visitStore),
    getVisit: visitStore.getVisit.bind(visitStore),
    getCustomerVisits: visitStore.getCustomerVisits.bind(visitStore),
    getVisitStats: visitStore.getVisitStats.bind(visitStore),
  };
};
