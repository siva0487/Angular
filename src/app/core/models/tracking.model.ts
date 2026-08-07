export interface Tracking {
  id: number;
  customerName: string;
  phoneNumber: string;
  email: string;
  purpose: string;
  status: 'ACTIVE' | 'WAITING' | 'EXPIRED';
  trackingToken: string;
  trackingUrl: string;
  createdDate: Date;
  expiryDate: Date;
}