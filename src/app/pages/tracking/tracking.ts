import { Component, inject } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

import { TrackingList } from './components/tracking-list/tracking-list';
import { CreateTrackingDialog } from './components/create-tracking-dialog/create-tracking-dialog';

import { TrackingService } from '../../core/services/tracking';
import { Tracking } from '../../core/models/tracking.model';
import { TokenGenerator } from '../../core/utils/token-generator';

@Component({
  selector: 'app-tracking',
  standalone: true,
  imports: [
    TrackingList,
    MatDialogModule
  ],
  templateUrl: './tracking.html',
  styleUrl: './tracking.css'
})
export class TrackingComponent {

  private dialog = inject(MatDialog);
  private trackingService = inject(TrackingService);

  trackings = this.trackingService.getAll();

  openDialog() {

    const dialogRef = this.dialog.open(CreateTrackingDialog, {
      width: '650px'
    });

    dialogRef.afterClosed().subscribe(result => {

      if (!result) return;

      const token = TokenGenerator.generate();

      const tracking: Tracking = {

        id: Date.now(),

        customerName: result.customerName!,

        phoneNumber: result.phoneNumber!,

        email: result.email ?? '',

        purpose: result.purpose ?? '',

        status: 'ACTIVE',

        trackingToken: token,

        trackingUrl:
          `http://localhost:4200/customer/${token}`,

        createdDate: new Date(),

        expiryDate: new Date()

      };

      this.trackingService.add(tracking);

    });

  }

}