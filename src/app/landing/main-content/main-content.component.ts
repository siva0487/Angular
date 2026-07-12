import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-main-content',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <main class="h-full">
      <section class="mx-auto px-4 py-6 h-full">
        <div class="bg-white rounded-xl shadow-lg p-8 h-full overflow-auto">
          <router-outlet></router-outlet>
        </div>
      </section>
    </main>
  `,
  styles: [`:host { display: block; }`]
})
export class MainContentComponent {}
