import { useState } from 'react';
import { UserService } from '../services/user.service';
import { UserProfile } from '../types/user';

export function useProfile() {
	const [profile, setProfile] = useState<UserProfile | null>(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const fetchProfile = async () => {
		setLoading(true);
		setError(null);
		try {
			const data = await UserService.getProfile();
			setProfile(data);
			return data;
		} catch (e: any) {
			setError(e?.response?.data?.error || 'Erreur lors du chargement du profil');
			throw e;
		} finally {
			setLoading(false);
		}
	};

	const updateProfile = async (formData: FormData) => {
		setLoading(true);
		setError(null);
		try {
			const updated = await UserService.updateProfile(formData);
			setProfile(updated);
			return updated;
		} catch (e: any) {
			setError(e?.response?.data?.error || 'Erreur lors de la mise à jour du profil');
			throw e;
		} finally {
			setLoading(false);
		}
	};

	return { profile, loading, error, fetchProfile, updateProfile };
}
