import api from './api/api';
import { AuthUser, UserProfile } from '../types/user';

export const UserService = {
  // Obtenir les informations de l'utilisateur connecté (via /api/me)
  async me(): Promise<AuthUser> {
    const { data } = await api.get('/me');
    return data;
  },

  // Obtenir le profil utilisateur
  async getProfile(): Promise<UserProfile> {
    const { data } = await api.get('/profile');
    return data;
  },

  // Mettre à jour le profil utilisateur
  async updateProfile(formData: FormData): Promise<UserProfile> {
    const { data } = await api.put('/profile', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return data;
  }
};
