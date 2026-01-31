
export type ClientStatus = 'Verified' | 'Pending' | 'Rejected';

export interface Client {
	id: string;
	name: string;
	email: string;
	phone: string;
	address: string;
	avatar: string;
	status: ClientStatus;
	createdDate: string;
	referenceNumber: string;
	documentType: string;
	documentUrl: string;
	documentSize: string;
	uploadDate: string;
}
