import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="bg-gray-800 text-gray-100 flex-none">
      <div class="mx-auto px-4 py-6">
        <div class="text-center">
          <p class="text-lg font-semibold mb-2">MyApp</p>
          <p class="text-gray-400">&copy; 2026 My Company. All rights reserved.</p>
          <div class="mt-4 flex justify-center gap-4">
            <a href="#" class="hover:text-white transition-colors">Privacy</a>
            <a href="#" class="hover:text-white transition-colors">Terms</a>
            <a href="#" class="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`:host { display: block; }`]
})
export class FooterComponent {}
