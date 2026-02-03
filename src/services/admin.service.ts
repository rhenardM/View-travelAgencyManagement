import api from './api/api';
import { AuthUser } from '../types/user';

export interface ClientGrowth {
  month: string;
  count: number;
}

export interface RecentClient {
  id: number;
  name: string;
  firstName: string;
  lastName: string;
  createdAt: string;
}

export const AdminService = {
  async getTotalClients(): Promise<number> {
    const { data } = await api.get('/admin/clients/total');
    return data.total;
  },

  async getClientsGrowth(): Promise<ClientGrowth[]> {
    const { data } = await api.get('/admin/clients/growth');
    return data.growth;
  },

  async getTotalUsers(): Promise<number> {
    const { data } = await api.get('/admin/users/total');
    return data.total;
  },

  async getRecentClients(limit = 10): Promise<RecentClient[]> {
    const { data } = await api.get(`/admin/clients/recent?limit=${limit}`);
    return data.clients;
  },

  async getUsers(): Promise<AuthUser[]> {
    const { data } = await api.get('/admin/users');
    return data.users;
  }
};
