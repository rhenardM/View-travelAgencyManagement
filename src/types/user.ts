
export interface AuthUser {
	id?: string | number;
	name?: string;
	firstName?: string;
	lastName?: string;
	email: string;
	role?: string;
	avatar?: string;
	token?: string;
}
