import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  MatDialogRef,
  MatDialogModule
} from '@angular/material/dialog';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-create-tracking-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule
  ],
  templateUrl: './create-tracking-dialog.html',
  styleUrl: './create-tracking-dialog.css'
})
export class CreateTrackingDialog {

  private fb = inject(FormBuilder);

  private dialogRef =
    inject(MatDialogRef<CreateTrackingDialog>);

  form = this.fb.group({

    customerName: ['', Validators.required],

    phoneNumber: ['', Validators.required],

    email: [''],

    purpose: [''],

    expiry: ['30 Minutes']

  });

  cancel() {
    this.dialogRef.close();
  }

  save() {

    if (this.form.invalid) {

      this.form.markAllAsTouched();

      return;

    }

    this.dialogRef.close(this.form.getRawValue());

  }

}