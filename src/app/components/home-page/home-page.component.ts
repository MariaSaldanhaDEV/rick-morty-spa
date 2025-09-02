import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home-page',
  template: `
    <h2 class="text-3xl font-bold mb-6 text-white text-center">Bem-vindo à Rick & Morty SPA!</h2>
    <p class="text-center text-gray-300 text-lg">Use o menu lateral para navegar e explorar o universo de Rick e Morty.</p>
  `,
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomePageComponent {}
