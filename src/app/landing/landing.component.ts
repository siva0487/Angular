import { Component } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { MainContentComponent } from './main-content/main-content.component';
import { FooterComponent } from './footer/footer.component';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [HeaderComponent, MainContentComponent, FooterComponent],
  template: `
    <div class="flex flex-col h-[100vh] bg-gray-50">
      <app-header></app-header>
        <div class="flex-1 min-h-0 overflow-auto" style="height:calc(100vh - 7rem);">
          <app-main-content></app-main-content>
        </div>
      <app-footer></app-footer>
    </div>
  `,
  styles: [`:host { display: block; }`]
})
export class LandingComponent {}
