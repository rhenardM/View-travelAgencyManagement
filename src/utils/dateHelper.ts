/**
 * Helper pour formater les dates en français
 */

const MOIS_FR = [
  'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
  'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'
];

/**
 * Formate une date ISO en format français lisible
 * Ex: "2026-01-28T13:59:29+00:00" -> "28 janvier 2026 à 13:59"
 */
export function formatDateFr(dateString: string | undefined | null): string {
  if (!dateString) return '-';
  
  try {
    const date = new Date(dateString);
    
    // Vérifier que la date est valide
    if (isNaN(date.getTime())) return dateString;
    
    const jour = date.getDate();
    const mois = MOIS_FR[date.getMonth()];
    const annee = date.getFullYear();
    const heures = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    
    return `${jour} ${mois} ${annee} à ${heures}:${minutes}`;
  } catch (e) {
    return dateString;
  }
}

/**
 * Formate une date ISO en format français court
 * Ex: "2026-01-28T13:59:29+00:00" -> "28 jan. 2026"
 */
export function formatDateShortFr(dateString: string | undefined | null): string {
  if (!dateString) return '-';
  
  try {
    const date = new Date(dateString);
    
    if (isNaN(date.getTime())) return dateString;
    
    const jour = date.getDate();
    const mois = MOIS_FR[date.getMonth()].substring(0, 3);
    const annee = date.getFullYear();
    
    return `${jour} ${mois}. ${annee}`;
  } catch (e) {
    return dateString;
  }
}
