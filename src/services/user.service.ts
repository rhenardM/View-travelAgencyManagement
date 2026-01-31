import api from './api/api';
import { AuthUser } from '../types/user';

export const UserService = {
  async me(): Promise<AuthUser> {
    const { data } = await api.get('/me');
    return data;
  }
};
