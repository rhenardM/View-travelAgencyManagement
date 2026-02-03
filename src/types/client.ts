
export type ClientStatus = 'Verified' | 'Pending' | 'Rejected';

export type IdentityType = 'passport' | 'national_id' | 'driver_license' | 'voter_card' | 'other';

export interface IdentityProof {
	id: number;
	identityType: IdentityType;
	filePath: string;
	downloadCount: number;
}

export interface Client {
	id: number | string;
	name: string;
	firstName: string;
	lastName: string;
	email: string;
	phone: string;
	adresse: string;
	profilePicturePath: string | null;
	identityProofs: IdentityProof[];
	createdAt: string;
	// Legacy fields for backwards compatibility
	address?: string;
	avatar?: string;
	status?: ClientStatus;
	createdDate?: string;
	referenceNumber?: string;
	documentType?: string;
	documentUrl?: string;
	documentSize?: string;
	uploadDate?: string;
}
