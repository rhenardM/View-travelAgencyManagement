import { useState } from 'react';
import { ClientService, ClientCreatePayload, ClientUpdatePayload } from '../services/client.service';
import { Client } from '../types/client';

export function useClients() {
	const [clients, setClients] = useState<Client[]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const fetchClients = async () => {
		setLoading(true);
		setError(null);
		try {
			const data = await ClientService.list();
			setClients(data);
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

	return { clients, loading, error, fetchClients, createClient, updateClient, deleteClient };
}
