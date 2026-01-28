
export enum View {
  Login = 'login',
  Register = 'register',
  Dashboard = 'dashboard',
  Clients = 'clients',
  Verifications = 'verifications',
  Documents = 'documents',
  Reports = 'reports',
  Settings = 'settings',
  ClientDetail = 'client_detail'
}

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
