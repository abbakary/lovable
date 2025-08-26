import { useState, useEffect } from 'react';
import { jobCardStore } from '@/stores/jobCardStore';
import { JobCard } from '@/types';

export const useJobCardStore = () => {
  const [jobCards, setJobCards] = useState<JobCard[]>([]);

  useEffect(() => {
    // Initial load
    setJobCards(jobCardStore.getJobCards());

    // Subscribe to changes
    const unsubscribe = jobCardStore.subscribe(() => {
      setJobCards(jobCardStore.getJobCards());
    });

    return unsubscribe;
  }, []);

  return {
    jobCards,
    addJobCard: jobCardStore.addJobCard.bind(jobCardStore),
    updateJobCard: jobCardStore.updateJobCard.bind(jobCardStore),
    deleteJobCard: jobCardStore.deleteJobCard.bind(jobCardStore),
    getJobCard: jobCardStore.getJobCard.bind(jobCardStore),
    getJobCardByOrder: jobCardStore.getJobCardByOrder.bind(jobCardStore),
    getJobCardsByCustomer: jobCardStore.getJobCardsByCustomer.bind(jobCardStore),
    getStats: jobCardStore.getStats.bind(jobCardStore),
  };
};
