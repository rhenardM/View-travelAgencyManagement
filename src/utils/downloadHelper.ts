import { ClientService } from '../services/client.service';

/**
 * Télécharge un document d'identité d'un client
 * @param clientId - L'ID du client
 * @param proofId - L'ID de la preuve d'identité
 * @param filename - Le nom du fichier à télécharger (optionnel)
 */
export const downloadIdentityDocument = async (
  clientId: number | string,
  proofId: number,
  filename?: string
): Promise<void> => {
  try {
    const blob = await ClientService.downloadIdentityProof(clientId, proofId);
    
    // Créer un URL temporaire pour le blob
    const url = window.URL.createObjectURL(blob);
    
    // Créer un élément <a> temporaire pour déclencher le téléchargement
    const a = document.createElement('a');
    a.href = url;
    a.download = filename || `identity_proof_${proofId}.pdf`;
    document.body.appendChild(a);
    a.click();
    
    // Nettoyer
    a.remove();
    window.URL.revokeObjectURL(url);
  } catch (error: any) {
    console.error('Error downloading identity document:', error);
    
    // Si l'erreur contient un blob, essayer de le parser
    if (error?.response?.data instanceof Blob) {
      try {
        const text = await error.response.data.text();
        const errorData = JSON.parse(text);
        throw new Error(errorData.error || 'Erreur lors du téléchargement du document');
      } catch (parseError) {
        throw new Error(`Erreur serveur (${error?.response?.status || '500'}): Le document n'a pas pu être téléchargé`);
      }
    }
    
    throw new Error(
      error?.response?.data?.error || 
      error?.message || 
      'Erreur lors du téléchargement du document'
    );
  }
};

/**
 * Ouvre un document d'identité dans un nouvel onglet
 * @param clientId - L'ID du client
 * @param proofId - L'ID de la preuve d'identité
 */
export const openIdentityDocument = async (
  clientId: number | string,
  proofId: number
): Promise<void> => {
  try {
    const blob = await ClientService.downloadIdentityProof(clientId, proofId);
    
    // Créer un URL temporaire pour le blob
    const url = window.URL.createObjectURL(blob);
    
    // Ouvrir dans un nouvel onglet
    window.open(url, '_blank');
    
    // Note: On ne révoque pas l'URL immédiatement car elle est utilisée dans le nouvel onglet
    // Elle sera révoquée automatiquement quand l'onglet sera fermé
  } catch (error: any) {
    console.error('Error opening identity document:', error);
    
    // Si l'erreur contient un blob, essayer de le parser
    if (error?.response?.data instanceof Blob) {
      try {
        const text = await error.response.data.text();
        const errorData = JSON.parse(text);
        throw new Error(errorData.error || 'Erreur lors de l\'ouverture du document');
      } catch (parseError) {
        throw new Error(`Erreur serveur (${error?.response?.status || '500'}): Le document n'a pas pu être ouvert`);
      }
    }
    
    throw new Error(
      error?.response?.data?.error || 
      error?.message || 
      'Erreur lors de l\'ouverture du document'
    );
  }
};
