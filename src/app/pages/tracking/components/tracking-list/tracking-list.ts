import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';

import { Tracking } from '../../../../core/models/tracking.model';

@Component({
  selector: 'app-tracking-list',
  standalone: true,
  imports: [
    CommonModule,MatCardModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule
  ],
  templateUrl: './tracking-list.html',
  styleUrl: './tracking-list.css'
})
export class TrackingList {

  @Input() data: Tracking[] = [];

  displayedColumns = [
    'customer',
    'phone',
    'status',
    'created',
    'actions'
  ];

  copy(url: string) {
    navigator.clipboard.writeText(url);
  }

  view(row: Tracking) {
    console.log('View', row);
  }

  delete(row: Tracking) {
    console.log('Delete', row);
  }

}