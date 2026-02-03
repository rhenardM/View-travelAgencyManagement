
export interface AuthUser {
	id: number;
	email: string;
	firstName: string;
	lastName: string;
	roles: string[];
	profilePicturePath?: string | null;
	// Legacy fields
	name?: string;
	role?: string;
	avatar?: string;
	token?: string;
}

export interface UserProfile {
	id: number;
	email: string;
	firstName: string;
	lastName: string;
	roles: string[];
	profilePicturePath?: string | null;
}
