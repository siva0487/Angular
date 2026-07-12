import { Component } from '@angular/core';

@Component({
  selector: 'app-item1',
  standalone: true,
  template: `
    <div class="space-y-6">
      <h2 class="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-4">Feature 1: Getting Started</h2>
      <p class="text-lg text-gray-700 leading-relaxed">Welcome to the first section of our application. Learn the basics and get started with our intuitive interface.</p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        <div class="bg-blue-50 border-l-4 border-blue-600 p-4 rounded">
          <h3 class="font-semibold text-blue-900 mb-2">Easy Setup</h3>
          <p class="text-gray-700">Get started in minutes with our simple setup process.</p>
        </div>
        <div class="bg-purple-50 border-l-4 border-purple-600 p-4 rounded">
          <h3 class="font-semibold text-purple-900 mb-2">Fast Performance</h3>
          <p class="text-gray-700">Optimized for speed and reliability.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`:host { display: block; }`]
})
export class Item1Component {}
