import { mockPaymentSchedules } from '../mock/paymentSchedules';

export const paymentScheduleService = {
  getSchedule: async (policyRef: string) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    return mockPaymentSchedules.find(s => s.policyRef === policyRef) || null;
  },
  
  generateSchedule: async (data: any) => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    return { success: true, id: `SCH-${Math.floor(Math.random() * 1000)}` };
  }
};
