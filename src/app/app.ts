import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LandingComponent } from './landing/landing.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LandingComponent],
  template: `<app-landing></app-landing>`,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-app');
}
