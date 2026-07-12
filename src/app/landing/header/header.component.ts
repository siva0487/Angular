import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg h-16">
      <div class="mx-auto px-4 h-full w-full flex items-center justify-between" style="display: flex; align-items: center;">
        <div>
          <img src="/Logo_Black-01.png" style="height: 2.5rem; width: auto;" alt="Logo" class="h-10 w-auto" />
        </div>
        <nav class="flex">
          @for (item of menuItems; track item; let i = $index) {
            <a [routerLink]="'/item' + (i + 1)"
               routerLinkActive="active-menu"
               [routerLinkActiveOptions]="{ exact: true }"
               class="px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:bg-white hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-600">
              {{ item }}
            </a>
          }
        </nav>
      </div>
    </header>
  `,
  styles: [`
    :host { display: block; }
    .active-menu { 
      @apply bg-white text-blue-600 shadow-md;
    }
  `]
})
export class HeaderComponent {
  menuItems = ['Item 1','Item 2','Item 3','Item 4','Item 5'];
}
