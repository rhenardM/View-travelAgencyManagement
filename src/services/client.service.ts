import api from './api/api';
import { Client, IdentityType } from '../types/client';

export interface ClientCreatePayload {
	name: string;
	firstName: string;
	lastName: string;
	phone: string;
	email: string;
	adresse: string;
	identityType?: IdentityType;
	profilePicture?: File | null;
	identityFile?: File | null;
}

export interface ClientUpdatePayload extends Partial<ClientCreatePayload> {}

export interface ClientsPaginatedResponse {
	data: Client[];
	pagination: {
		page: number;
		limit: number;
		total: number;
		totalPages: number;
	};
}

export const ClientService = {
	// Lister les clients avec pagination
	async list(page: number = 1, limit: number = 10): Promise<ClientsPaginatedResponse> {
		const { data } = await api.get(`/clients?page=${page}&limit=${limit}`);
		return data;
	},

	// Détail d'un client
	async get(id: string | number): Promise<Client> {
		const { data } = await api.get(`/clients/${id}`);
		return data;
	},

	// Télécharger un document d'identité
	async downloadIdentityProof(clientId: number | string, proofId: number): Promise<Blob> {
		const response = await api.get(
			`/clients/${clientId}/identity-proofs/${proofId}/download`,
			{ responseType: 'blob' }
		);
		return response.data;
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
		const { data } = await api.post('/clients', formData, {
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
