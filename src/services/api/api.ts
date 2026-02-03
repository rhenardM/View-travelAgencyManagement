import axios from 'axios';

// Récupère le token JWT depuis le localStorage (ou sessionStorage si besoin)
function getToken() {
	return localStorage.getItem('token');
}

// Utilisation de la variable d'environnement pour l'URL de l'API
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';

const api = axios.create({
	baseURL: API_BASE_URL,
	headers: {
		'Content-Type': 'application/json',
	},
});

// Intercepteur pour ajouter le token JWT à chaque requête
api.interceptors.request.use(
	(config) => {
		const token = getToken();
		if (token) {
			if (config.headers) {
				// Axios v1+ : headers peut être AxiosHeaders ou un objet simple
				(config.headers as any)['Authorization'] = `Bearer ${token}`;
			}
		}
		return config;
	},
	(error) => Promise.reject(error)
);

// Intercepteur pour gérer les erreurs 401 (token expiré)
api.interceptors.response.use(
	(response) => response,
	(error) => {
		if (error.response && error.response.status === 401) {
			// Supprimer le token et rediriger vers la page de login
			localStorage.removeItem('token');
			window.location.href = '/login';
		}
		return Promise.reject(error);
	}
);

export default api;
