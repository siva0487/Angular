import { Component } from '@angular/core';

@Component({
  selector: 'app-item4',
  standalone: true,
  template: `
    <div class="space-y-6">
      <h2 class="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-4">Feature 4: Security & Compliance</h2>
      <p class="text-lg text-gray-700 leading-relaxed">Your data is protected with enterprise-grade security measures.</p>
      <div class="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-6 mt-6">
        <h3 class="text-2xl font-bold text-gray-900 mb-4">Security Features</h3>
        <ul class="space-y-3">
          <li class="flex items-center text-gray-700">
            <span class="inline-block w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
            End-to-end encryption for all data transfer
          </li>
          <li class="flex items-center text-gray-700">
            <span class="inline-block w-2 h-2 bg-purple-600 rounded-full mr-3"></span>
            GDPR and SOC 2 compliant infrastructure
          </li>
          <li class="flex items-center text-gray-700">
            <span class="inline-block w-2 h-2 bg-pink-600 rounded-full mr-3"></span>
            Regular security audits and penetration testing
          </li>
        </ul>
      </div>
    </div>
  `,
  styles: [`:host { display: block; }`]
})
export class Item4Component {}
