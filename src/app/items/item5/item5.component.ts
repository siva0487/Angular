import { Component } from '@angular/core';

@Component({
  selector: 'app-item5',
  standalone: true,
  template: `
    <div class="space-y-6">
      <h2 class="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-4">Feature 5: Support & Resources</h2>
      <p class="text-lg text-gray-700 leading-relaxed">We're here to help you succeed with dedicated support and comprehensive resources.</p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div class="bg-white border-2 border-blue-200 rounded-lg p-6 hover:border-blue-400 transition">
          <h3 class="text-xl font-bold text-gray-900 mb-3">📚 Documentation</h3>
          <p class="text-gray-700 mb-4">Comprehensive guides and API documentation available 24/7.</p>
          <button class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition">Read Docs</button>
        </div>
        <div class="bg-white border-2 border-purple-200 rounded-lg p-6 hover:border-purple-400 transition">
          <h3 class="text-xl font-bold text-gray-900 mb-3">💬 Community</h3>
          <p class="text-gray-700 mb-4">Join thousands of users in our active community forum.</p>
          <button class="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded transition">Join Community</button>
        </div>
      </div>
    </div>
  `,
  styles: [`:host { display: block; }`]
})
export class Item5Component {}
