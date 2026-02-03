import api from './api/api';
import { Client } from '../types/client';

export interface ClientCreatePayload {
	name: string;
	firstName: string;
	lastName: string;
	phone: string;
	email: string;
	adresse: string;
	identityType: string;
	profilePicture?: File | null;
	identityFile: File;
}

export interface ClientUpdatePayload extends Partial<ClientCreatePayload> {}

export const ClientService = {
	// Lister les clients
	async list(): Promise<Client[]> {
		const { data } = await api.get('/clients/');
		return data;
	},

	// Détail d'un client
	async get(id: string | number): Promise<Client> {
		const { data } = await api.get(`/clients/${id}`);
		return data;
	},

	// Créer un client (multipart/form-data)
	async create(payload: ClientCreatePayload): Promise<Client> {
		const formData = new FormData();
		Object.entries(payload).forEach(([key, value]) => {
			// Ne pas ajouter les fichiers null ou undefined
			if (value !== undefined && value !== null) {
				// Pour les fichiers, vérifier que c'est bien un File
				if (key === 'profilePicture' || key === 'identityFile') {
					if (value instanceof File) {
						formData.append(key, value);
					}
				} else {
					formData.append(key, value as any);
				}
			}
		});
		const { data } = await api.post('/clients/', formData, {
			headers: { 'Content-Type': 'multipart/form-data' },
		});
		return data;
	},

	// Modifier un client (multipart/form-data)
	async update(id: string | number, payload: ClientUpdatePayload): Promise<Client> {
		const formData = new FormData();
		Object.entries(payload).forEach(([key, value]) => {
			// Ne pas ajouter les fichiers null ou undefined
			if (value !== undefined && value !== null) {
				// Pour les fichiers, vérifier que c'est bien un File
				if (key === 'profilePicture' || key === 'identityFile') {
					if (value instanceof File) {
						formData.append(key, value);
					}
				} else {
					formData.append(key, value as any);
				}
			}
		});
		const { data } = await api.put(`/clients/${id}`, formData, {
			headers: { 'Content-Type': 'multipart/form-data' },
		});
		return data;
	},

	// Supprimer un client
	async remove(id: string | number): Promise<void> {
		await api.delete(`/clients/${id}`);
	},
};
