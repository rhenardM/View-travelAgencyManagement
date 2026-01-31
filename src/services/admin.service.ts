import api from './api/api';

export const AdminService = {
  async getTotalClients(): Promise<number> {
    const { data } = await api.get('/admin/clients/total');
    return data.total;
  },
  async getClientsGrowth(): Promise<{ month: string; total: number }[]> {
    const { data } = await api.get('/admin/clients/growth');
    return data.growth;
  },
  async getTotalUsers(): Promise<number> {
    const { data } = await api.get('/admin/users/total');
    return data.total;
  },
  async getRecentClients(limit = 10): Promise<any[]> {
    const { data } = await api.get(`/admin/clients/recent?limit=${limit}`);
    return data.clients;
  }
};
