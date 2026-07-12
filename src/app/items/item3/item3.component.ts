import { Component } from '@angular/core';

@Component({
  selector: 'app-item3',
  standalone: true,
  template: `
    <div class="space-y-6">
      <h2 class="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-4">Feature 3: Integration</h2>
      <p class="text-lg text-gray-700 leading-relaxed">Connect with your favorite tools and services seamlessly.</p>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <div class="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg shadow-sm hover:shadow-md transition">
          <div class="text-3xl mb-2">🔗</div>
          <h3 class="font-semibold text-gray-900 mb-2">Easy Integration</h3>
          <p class="text-sm text-gray-700">Connect any service in seconds.</p>
        </div>
        <div class="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg shadow-sm hover:shadow-md transition">
          <div class="text-3xl mb-2">🔄</div>
          <h3 class="font-semibold text-gray-900 mb-2">Auto Sync</h3>
          <p class="text-sm text-gray-700">Automatic data synchronization.</p>
        </div>
        <div class="bg-gradient-to-br from-pink-50 to-pink-100 p-6 rounded-lg shadow-sm hover:shadow-md transition">
          <div class="text-3xl mb-2">⚡</div>
          <h3 class="font-semibold text-gray-900 mb-2">Fast & Reliable</h3>
          <p class="text-sm text-gray-700">99.9% uptime guaranteed.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`:host { display: block; }`]
})
export class Item3Component {}
