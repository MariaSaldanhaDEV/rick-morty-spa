// src/app/components/history-display/history-display.component.ts
import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavigationHistoryService } from '../../services/navigation-history.service';

@Component({
  selector: 'app-history-display',
  template: `
    <div class="mt-8 p-4 bg-gray-700 rounded-md shadow-md">
      <h3 class="text-xl font-semibold mb-3 text-white">Histórico Recente</h3>
      <div *ngIf="historyService.history().length > 0; else noHistory">
        <ul>
          <li *ngFor="let item of historyService.history()" class="mb-2 last:mb-0">
            <a [routerLink]="item.url" class="text-blue-300 hover:text-blue-200 transition-colors duration-200">
              {{ item.name }}
            </a>
          </li>
        </ul>
        <button (click)="historyService.clearHistory()" class="mt-4 w-full bg-red-600 text-white py-2 rounded-md hover:bg-red-700 transition-colors duration-200">
          Limpar Histórico
        </button>
      </div>
      <ng-template #noHistory>
        <p class="text-gray-400 text-sm italic">O histórico de navegação está vazio.</p>
      </ng-template>
    </div>
  `,
  standalone: true,
  imports: [CommonModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HistoryDisplayComponent {
  historyService = inject(NavigationHistoryService);
}
