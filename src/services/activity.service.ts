import api from './api/api';

export interface Activity {
  id: string;
  type: string;
  clientName: string;
  description: string;
  time: string;
  status?: string;
}

export const ActivityService = {
  async list(): Promise<Activity[]> {
    // Utilise le même endpoint que le test curl
    const { data } = await api.get('/admin/clients/recent?limit=5');
    // On adapte le format pour correspondre à Activity[]
    if (Array.isArray(data.clients)) {
      return data.clients.map((client: any) => ({
        id: client.id,
        type: 'recent',
        clientName: client.name,
        description: `${client.firstName} ${client.lastName}`.trim() || '-',
        time: client.createdAt,
      }));
    }
    return [];
  }
};
