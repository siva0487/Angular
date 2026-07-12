import { Component } from '@angular/core';

@Component({
  selector: 'app-item2',
  standalone: true,
  template: `
    <div class="space-y-6">
      <h2 class="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-4">Feature 2: Advanced Features</h2>
      <p class="text-lg text-gray-700 leading-relaxed">Discover advanced features that take your experience to the next level.</p>
      <div class="space-y-4">
        <div class="flex items-start space-x-4">
          <div class="flex-shrink-0"><div class="flex items-center justify-center h-12 w-12 rounded-md bg-blue-500 text-white font-bold">✓</div></div>
          <div><h3 class="text-xl font-semibold text-gray-900">Real-time Updates</h3><p class="text-gray-700">Stay informed with instant notifications and live data.</p></div>
        </div>
        <div class="flex items-start space-x-4">
          <div class="flex-shrink-0"><div class="flex items-center justify-center h-12 w-12 rounded-md bg-purple-500 text-white font-bold">✓</div></div>
          <div><h3 class="text-xl font-semibold text-gray-900">Smart Analytics</h3><p class="text-gray-700">Gain insights with our powerful analytics dashboard.</p></div>
        </div>
      </div>
    </div>
  `,
  styles: [`:host { display: block; }`]
})
export class Item2Component {}
