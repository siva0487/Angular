import { Injectable, signal } from '@angular/core';
import { Tracking } from '../models/tracking.model';

@Injectable({
  providedIn: 'root'
})
export class TrackingService {

  private readonly trackingSignal = signal<Tracking[]>([
    {
      id: 1,
      customerName: 'Rahul',
      phoneNumber: '9876543210',
      email: 'rahul@test.com',
      purpose: 'Delivery',
      status: 'ACTIVE',
      trackingToken: 'ABC123',
      trackingUrl: 'http://localhost:4200/customer/ABC123',
      createdDate: new Date(),
      expiryDate: new Date()
    }
  ]);

  getAll() {
    return this.trackingSignal.asReadonly();
  }

  add(tracking: Tracking) {
    this.trackingSignal.update(list => [...list, tracking]);
  }

}