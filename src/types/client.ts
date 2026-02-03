
export type ClientStatus = 'Verified' | 'Pending' | 'Rejected';

export interface FileProof {
	id: number;
	type: string;
	filePath: string;
	status: string;
	downloadCount?: number;
}

export interface Client {
	id: string;
	name: string;
	firstName?: string;
	lastName?: string;
	email: string;
	phone: string;
	address: string;
	avatar: string;
	profilePicturePath?: string | FileProof;
	identityProofs?: FileProof[];
	status: ClientStatus;
	createdDate: string;
	createdAt?: string;
	referenceNumber: string;
	documentType: string;
	documentUrl: string | FileProof;
	documentSize: string;
	uploadDate: string;
}
