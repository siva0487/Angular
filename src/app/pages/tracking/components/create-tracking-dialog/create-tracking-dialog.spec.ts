import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateTrackingDialog } from './create-tracking-dialog';

describe('CreateTrackingDialog', () => {
  let component: CreateTrackingDialog;
  let fixture: ComponentFixture<CreateTrackingDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateTrackingDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(CreateTrackingDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
