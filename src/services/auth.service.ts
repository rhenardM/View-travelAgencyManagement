import api from './api/api';

interface LoginPayload {
	username: string;
	password: string;
}

interface RegisterPayload {
	firstName: string;
	lastName: string;
	email: string;
	password: string;
	roles?: string[];
}

const TOKEN_KEY = 'token';

export const AuthService = {
	async login(payload: LoginPayload) {
		const { data } = await api.post('/login', payload);
		if (data.token) {
			localStorage.setItem(TOKEN_KEY, data.token);
		}
		return data;
	},

	async register(payload: RegisterPayload) {
		const { data } = await api.post('/register', payload);
		return data;
	},

	logout() {
		localStorage.removeItem(TOKEN_KEY);
		// Optionnel : appeler l'API de logout si besoin
		// return api.post('/logout/');
	},

	getToken() {
		return localStorage.getItem(TOKEN_KEY);
	},

	isAuthenticated() {
		return !!localStorage.getItem(TOKEN_KEY);
	}
};
