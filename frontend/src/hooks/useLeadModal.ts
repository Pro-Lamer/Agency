import { useState } from 'react';

export function useLeadModal() {
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);

  return {
    isLeadModalOpen,
    openLeadModal: () => setIsLeadModalOpen(true),
    closeLeadModal: () => setIsLeadModalOpen(false),
  };
}
