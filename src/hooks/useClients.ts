import { useState } from 'react';
import { ClientService, ClientCreatePayload, ClientUpdatePayload } from '../services/client.service';
import { Client } from '../types/client';

export function useClients() {
	const [clients, setClients] = useState<Client[]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [pagination, setPagination] = useState({
		page: 1,
		limit: 10,
		total: 0,
		totalPages: 0
	});

	const fetchClients = async (page: number = 1, limit: number = 10) => {
		setLoading(true);
		setError(null);
		try {
			const response = await ClientService.list(page, limit);
			setClients(response.data);
			setPagination(response.pagination);
		} catch (e: any) {
			setError(e?.response?.data?.error || 'Erreur lors du chargement des clients');
		} finally {
			setLoading(false);
		}
	};

	const createClient = async (payload: ClientCreatePayload) => {
		setLoading(true);
		setError(null);
		try {
			const client = await ClientService.create(payload);
			setClients((prev) => [...prev, client]);
			return client;
		} catch (e: any) {
			setError(e?.response?.data?.error || 'Erreur lors de la création du client');
			throw e;
		} finally {
			setLoading(false);
		}
	};

	const updateClient = async (id: string | number, payload: ClientUpdatePayload) => {
		setLoading(true);
		setError(null);
		try {
			const updated = await ClientService.update(id, payload);
			setClients((prev) => prev.map((c) => (c.id === id ? updated : c)));
			return updated;
		} catch (e: any) {
			setError(e?.response?.data?.error || 'Erreur lors de la modification du client');
			throw e;
		} finally {
			setLoading(false);
		}
	};

	const deleteClient = async (id: string | number) => {
		setLoading(true);
		setError(null);
		try {
			await ClientService.remove(id);
			setClients((prev) => prev.filter((c) => c.id !== id));
		} catch (e: any) {
			setError(e?.response?.data?.error || 'Erreur lors de la suppression du client');
			throw e;
		} finally {
			setLoading(false);
		}
	};

	return { clients, loading, error, pagination, fetchClients, createClient, updateClient, deleteClient };
}
