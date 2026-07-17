import { Component, signal } from '@angular/core';
import { LandingComponent } from './landing/landing.component';

@Component({
  selector: 'app-root',
  imports: [LandingComponent],
  template: `<app-landing></app-landing>`,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-app');
}
