import { useState } from 'react';
import { AuthService } from '../services/auth.service';

export function useAuth() {
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const login = async (username: string, password: string) => {
		setLoading(true);
		setError(null);
		try {
			await AuthService.login({ username, password });
			return true;
		} catch (e: any) {
			console.error('[useAuth] login error:', e, e?.response?.data);
			setError(e?.response?.data?.error || 'Erreur de connexion');
			return false;
		} finally {
			setLoading(false);
		}
	};

	const logout = () => {
		AuthService.logout();
	};

	const isAuthenticated = AuthService.isAuthenticated();

	return { login, logout, isAuthenticated, loading, error };
}
