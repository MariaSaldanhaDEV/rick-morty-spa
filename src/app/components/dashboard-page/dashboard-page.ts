import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard-page',
  template: `
    <div class="p-6 md:p-12 min-h-screen bg-gray-900 text-white">
      <div class="mb-8">
        <h2 class="text-2xl md:text-3xl font-bold text-white mb-2">Todos os Itens</h2>
        <p class="text-lg text-gray-400">Total de 50 itens</p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <div class="bg-gray-800 rounded-lg shadow-lg overflow-hidden relative group">
          <img src="https://placehold.co/800x600/222222/555555?text=Item%201" alt="Imagem do Item 1" class="w-full h-48 object-cover">
          <div class="card-overlay"></div>
          <div class="card-title-text">Item 1</div>
          <div class="card-icon">
            <i class="ph ph-star-fill text-yellow-400 text-3xl"></i>
          </div>
        </div>
        <div class="bg-gray-800 rounded-lg shadow-lg overflow-hidden relative group">
          <img src="https://placehold.co/800x600/222222/555555?text=Item%202" alt="Imagem do Item 2" class="w-full h-48 object-cover">
          <div class="card-overlay"></div>
          <div class="card-title-text">Item 2</div>
          <div class="card-icon">
            <i class="ph ph-star text-white group-hover:text-yellow-400 text-3xl"></i>
          </div>
        </div>
        <div class="bg-gray-800 rounded-lg shadow-lg overflow-hidden relative group">
          <img src="https://placehold.co/800x600/222222/555555?text=Item%203" alt="Imagem do Item 3" class="w-full h-48 object-cover">
          <div class="card-overlay"></div>
          <div class="card-title-text">Item 3</div>
          <div class="card-icon">
            <i class="ph ph-star text-white group-hover:text-yellow-400 text-3xl"></i>
          </div>
        </div>
        <div class="bg-gray-800 rounded-lg shadow-lg overflow-hidden relative group">
          <img src="https://placehold.co/800x600/222222/555555?text=Item%204" alt="Imagem do Item 4" class="w-full h-48 object-cover">
          <div class="card-overlay"></div>
          <div class="card-title-text">Item 4</div>
          <div class="card-icon">
            <i class="ph ph-star text-white group-hover:text-yellow-400 text-3xl"></i>
          </div>
        </div>
        <div class="bg-gray-800 rounded-lg shadow-lg overflow-hidden relative group">
          <img src="https://placehold.co/800x600/222222/555555?text=Item%205" alt="Imagem do Item 5" class="w-full h-48 object-cover">
          <div class="card-overlay"></div>
          <div class="card-title-text">Item 5</div>
          <div class="card-icon">
            <i class="ph ph-star text-white group-hover:text-yellow-400 text-3xl"></i>
          </div>
        </div>
        <div class="bg-gray-800 rounded-lg shadow-lg overflow-hidden relative group">
          <img src="https://placehold.co/800x600/222222/555555?text=Item%206" alt="Imagem do Item 6" class="w-full h-48 object-cover">
          <div class="card-overlay"></div>
          <div class="card-title-text">Item 6</div>
          <div class="card-icon">
            <i class="ph ph-star text-white group-hover:text-yellow-400 text-3xl"></i>
          </div>
        </div>
        <div class="bg-gray-800 rounded-lg shadow-lg overflow-hidden relative group">
          <img src="https://placehold.co/800x600/222222/555555?text=Item%207" alt="Imagem do Item 7" class="w-full h-48 object-cover">
          <div class="card-overlay"></div>
          <div class="card-title-text">Item 7</div>
          <div class="card-icon">
            <i class="ph ph-star text-white group-hover:text-yellow-400 text-3xl"></i>
          </div>
        </div>
        <div class="bg-gray-800 rounded-lg shadow-lg overflow-hidden relative group">
          <img src="https://placehold.co/800x600/222222/555555?text=Item%208" alt="Imagem do Item 8" class="w-full h-48 object-cover">
          <div class="card-overlay"></div>
          <div class="card-title-text">Item 8</div>
          <div class="card-icon">
            <i class="ph ph-star text-white group-hover:text-yellow-400 text-3xl"></i>
          </div>
        </div>
        <div class="bg-gray-800 rounded-lg shadow-lg overflow-hidden relative group">
          <img src="https://placehold.co/800x600/222222/555555?text=Item%209" alt="Imagem do Item 9" class="w-full h-48 object-cover">
          <div class="card-overlay"></div>
          <div class="card-title-text">Item 9</div>
          <div class="card-icon">
            <i class="ph ph-star text-white group-hover:text-yellow-400 text-3xl"></i>
          </div>
        </div>
        <div class="bg-gray-800 rounded-lg shadow-lg overflow-hidden relative group">
          <img src="https://placehold.co/800x600/222222/555555?text=Item%2010" alt="Imagem do Item 10" class="w-full h-48 object-cover">
          <div class="card-overlay"></div>
          <div class="card-title-text">Item 10</div>
          <div class="card-icon">
            <i class="ph ph-star text-white group-hover:text-yellow-400 text-3xl"></i>
          </div>
        </div>
        <div class="bg-gray-800 rounded-lg shadow-lg overflow-hidden relative group">
          <img src="https://placehold.co/800x600/222222/555555?text=Item%2011" alt="Imagem do Item 11" class="w-full h-48 object-cover">
          <div class="card-overlay"></div>
          <div class="card-title-text">Item 11</div>
          <div class="card-icon">
            <i class="ph ph-star text-white group-hover:text-yellow-400 text-3xl"></i>
          </div>
        </div>
        <div class="bg-gray-800 rounded-lg shadow-lg overflow-hidden relative group">
          <img src="https://placehold.co/800x600/222222/555555?text=Item%2012" alt="Imagem do Item 12" class="w-full h-48 object-cover">
          <div class="card-overlay"></div>
          <div class="card-title-text">Item 12</div>
          <div class="card-icon">
            <i class="ph ph-star text-white group-hover:text-yellow-400 text-3xl"></i>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: `
    .card-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(to top, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.1));
      transition: background-color 0.3s ease;
      z-index: 10;
    }
    .card-title-text {
      position: absolute;
      bottom: 1rem;
      left: 1rem;
      color: white;
      font-weight: 600;
      font-size: 1.25rem;
      z-index: 20;
    }
    .card-icon {
      position: absolute;
      top: 1rem;
      right: 1rem;
      z-index: 20;
    }
    .ph-fill {
      transition: color 0.3s ease, transform 0.3s ease;
    }
  `,
  standalone: true,
  imports: [CommonModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardPageComponent {}