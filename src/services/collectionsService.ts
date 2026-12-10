import { mockCollections } from '../mock/collections';

export const collectionsService = {
  getCollection: async (id: string) => {
    await new Promise(resolve => setTimeout(resolve, 600));
    return mockCollections.find(c => c.id === id) || null;
  },
  
  createCollection: async (data: any) => {
    await new Promise(resolve => setTimeout(resolve, 1200));
    return { success: true, id: `COLL-${Math.floor(Math.random() * 1000)}` };
  },

  registerChargeback: async (data: any) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { success: true };
  }
};
