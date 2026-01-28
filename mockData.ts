
import { Client, Activity } from './types';

export const mockClients: Client[] = [
  {
    id: '1',
    name: 'Alexander Thompson',
    email: 'a.thompson@example.com',
    phone: '+1 (555) 012-3456',
    address: '123 Business Way, Silicon Valley, CA 94025',
    avatar: 'https://picsum.photos/seed/alex/100/100',
    status: 'Verified',
    createdDate: 'Oct 12, 2023',
    referenceNumber: 'C-2023-8841',
    documentType: 'Passport',
    documentUrl: 'https://picsum.photos/seed/passport1/800/500',
    documentSize: '2.4 MB',
    uploadDate: 'Oct 14, 2023'
  },
  {
    id: '2',
    name: 'Elena Rodriguez',
    email: 'elena.r@fintech.io',
    phone: '+34 600 123 456',
    address: 'Calle Mayor 45, Madrid, Spain',
    avatar: 'https://picsum.photos/seed/elena/100/100',
    status: 'Pending',
    createdDate: 'Nov 02, 2023',
    referenceNumber: 'C-2023-9102',
    documentType: 'ID Card',
    documentUrl: 'https://picsum.photos/seed/id1/800/500',
    documentSize: '1.1 MB',
    uploadDate: 'Nov 03, 2023'
  },
  {
    id: '3',
    name: 'Marcus Chen',
    email: 'm.chen@techsolutions.com',
    phone: '+65 9123 4567',
    address: '8 Marina View, Singapore 018960',
    avatar: 'https://picsum.photos/seed/marcus/100/100',
    status: 'Rejected',
    createdDate: 'Oct 28, 2023',
    referenceNumber: 'C-2023-7742',
    documentType: 'Passport',
    documentUrl: 'https://picsum.photos/seed/passport2/800/500',
    documentSize: '3.7 MB',
    uploadDate: 'Oct 29, 2023'
  },
  {
    id: '4',
    name: 'Sarah Jenkins',
    email: 's.jenkins@creative.co',
    phone: '+44 20 7946 0123',
    address: '15 Baker St, London, UK',
    avatar: 'https://picsum.photos/seed/sarah/100/100',
    status: 'Verified',
    createdDate: 'Sep 15, 2023',
    referenceNumber: 'C-2023-6619',
    documentType: 'Driver License',
    documentUrl: 'https://picsum.photos/seed/license1/800/500',
    documentSize: '1.8 MB',
    uploadDate: 'Sep 16, 2023'
  },
  {
    id: '5',
    name: 'Dimitri Volkov',
    email: 'd.volkov@global.ru',
    phone: '+7 495 123 45 67',
    address: 'Tverskaya St, Moscow, Russia',
    avatar: 'https://picsum.photos/seed/dimitri/100/100',
    status: 'Pending',
    createdDate: 'Nov 10, 2023',
    referenceNumber: 'C-2023-1004',
    documentType: 'Passport',
    documentUrl: 'https://picsum.photos/seed/passport3/800/500',
    documentSize: '2.9 MB',
    uploadDate: 'Nov 11, 2023'
  }
];

export const mockActivities: Activity[] = [
  {
    id: 'a1',
    type: 'verification',
    clientName: 'Alexander Thompson',
    description: 'Identity verified successfully',
    time: '2 hours ago',
    status: 'Verified'
  },
  {
    id: 'a2',
    type: 'upload',
    clientName: 'Elena Rodriguez',
    description: 'Uploaded new ID document',
    time: '4 hours ago'
  },
  {
    id: 'a3',
    type: 'note',
    clientName: 'Marcus Chen',
    description: 'Rejection note added: Document blurry',
    time: 'Yesterday'
  },
  {
    id: 'a4',
    type: 'update',
    clientName: 'Sarah Jenkins',
    description: 'Profile information updated',
    time: '2 days ago'
  }
];

export const chartData = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 600 },
  { name: 'Mar', value: 500 },
  { name: 'Apr', value: 900 },
  { name: 'May', value: 1100 },
  { name: 'Jun', value: 1400 },
  { name: 'Jul', value: 1300 },
];

export const distributionData = [
  { name: 'Verified', value: 65, fill: '#059669' },
  { name: 'Pending', value: 25, fill: '#D97706' },
  { name: 'Rejected', value: 10, fill: '#DC2626' },
];
