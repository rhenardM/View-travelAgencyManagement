
export enum View {
  Login = 'login',
  Register = 'register',
  Dashboard = 'dashboard',
  Clients = 'clients',
  Verifications = 'verifications',
  Documents = 'documents',
  Reports = 'reports',
  Settings = 'settings',
  ClientDetail = 'client_detail',
  UserProfile = 'user_profile'
}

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

export interface Activity {
  id: string;
  type: 'verification' | 'upload' | 'update' | 'note';
  clientName: string;
  description: string;
  time: string;
  status?: ClientStatus;
}

export interface AuthUser {
  name: string;
  email: string;
  role: 'Agent' | 'Admin';
  avatar: string;
}
