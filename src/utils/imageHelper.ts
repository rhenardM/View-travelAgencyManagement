/**
 * Helper pour construire les URLs complètes des images
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';
// En développement, on utilise le proxy de Vite, donc pas besoin du BASE_URL complet
const isDevelopment = import.meta.env.DEV;
const BASE_URL = isDevelopment ? '' : API_BASE_URL.replace('/api', '');

export interface FileProof {
	id: number;
	type: string;
	filePath: string;
	status: string;
}

/**
 * Extrait le chemin de fichier depuis un objet FileProof ou une chaîne
 */
export function extractFilePath(fileData: string | FileProof | undefined | null): string | null {
	if (!fileData) return null;
	
	if (typeof fileData === 'string') {
		return fileData;
	}
	
	if (typeof fileData === 'object' && 'filePath' in fileData) {
		return fileData.filePath;
	}
	
	return null;
}

/**
 * Construit l'URL complète d'une image à partir d'un chemin relatif ou d'un objet FileProof
 */
export function getImageUrl(fileData: string | FileProof | undefined | null): string | null {
	const filePath = extractFilePath(fileData);
	
	if (!filePath) return null;
	
	// Si le chemin commence déjà par http:// ou https://, le retourner tel quel
	if (filePath.startsWith('http://') || filePath.startsWith('https://')) {
		return filePath;
	}
	
	// En développement, utiliser le proxy Vite (chemin relatif)
	// En production, utiliser l'URL complète du serveur
	const fullUrl = isDevelopment ? filePath : `${BASE_URL}${filePath}`;
	return fullUrl;
}

