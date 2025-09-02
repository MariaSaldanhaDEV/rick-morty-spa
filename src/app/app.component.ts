import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HistoryDisplayComponent } from './components/history-display/history-display.component';
import { SearchService } from './services/search.service';

@Component({
  selector: 'app-root',
  template: `
    <div class="dashboard-container">
      <header class="dashboard-header">
        <h1 class="text-2xl font-bold text-white">Rick & Morty SPA</h1>
        <nav class="search-bar flex items-center space-x-4">
          <input
            #searchInput
            type="text"
            placeholder="Buscar por ID (ex: 1) ou nome..."
            (input)="onSearch(searchInput.value)"
            class="search-input"
          />
          <button class="text-white hover:text-gray-400 transition-colors duration-200">
            <i class="ph ph-bell text-2xl"></i>
          </button>
          <button class="text-white hover:text-gray-400 transition-colors duration-200">
            <i class="ph ph-magnifying-glass text-2xl"></i>
          </button>
          <button class="bg-gray-700 rounded-full w-10 h-10 flex items-center justify-center text-white">
            <i class="ph ph-user text-xl"></i>
          </button>
        </nav>
      </header>
      <div class="main-content-wrapper">
        <aside class="dashboard-sidebar">
          <nav>
            <ul>
              <li>
                <a routerLink="/dashboard" routerLinkActive="active" class="sidebar-link">Dashboard</a>
              </li>
              <li>
                <a routerLink="/characters" routerLinkActive="active" class="sidebar-link">Personagens</a>
              </li>
              <li>
                <a routerLink="/episodes" routerLinkActive="active" class="sidebar-link">Episódios</a>
              </li>
            </ul>
          </nav>
          <app-history-display></app-history-display>
        </aside>
        <main class="dashboard-content">
          <router-outlet></router-outlet>
        </main>
      </div>
    </div>
  `,
  styles: `
    .dashboard-container { display: flex; flex-direction: column; height: 100vh; font-family: 'Inter', sans-serif; background-color: #1a202c; color: #e2e8f0; }
    .dashboard-header { background-color: #2d3748; padding: 1rem 2rem; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2); border-bottom-left-radius: 0.5rem; border-bottom-right-radius: 0.5rem; position: sticky; top: 0; z-index: 1000; }
    .search-input { background-color: #4a5568; border: 1px solid #4a5568; border-radius: 0.5rem; padding: 0.5rem 1rem; color: white; outline: none; transition: border-color 0.3s; width: 250px; }
    .search-input::placeholder { color: #a0aec0; }
    .search-input:focus { border-color: #63b3ed; }
    .main-content-wrapper { display: flex; flex: 1; overflow: hidden; }
    .dashboard-sidebar { width: 200px; background-color: #2d3748; padding: 1rem 0; box-shadow: 2px 0 4px rgba(0, 0, 0, 0.2); border-top-right-radius: 0.5rem; border-bottom-right-radius: 0.5rem; position: sticky; top: 0; height: 100%; overflow-y: auto; }
    .dashboard-sidebar nav { margin-bottom: 2rem; }
    .dashboard-sidebar ul { list-style: none; padding: 0; margin: 0; }
    .sidebar-link { display: block; padding: 0.75rem 2rem; color: #a0aec0; text-decoration: none; transition: background-color 0.3s ease; border-radius: 0.25rem; margin: 0.25rem 1rem; }
    .sidebar-link:hover, .sidebar-link.active { background-color: #4a5568; color: #fff; }
    .dashboard-content { flex: 1; padding: 2rem; overflow-y: auto; }
    @media (max-width: 768px) {
      .dashboard-header { flex-direction: column; align-items: flex-start; }
      .search-bar { margin-top: 1rem; }
      .main-content-wrapper { flex-direction: column; }
      .dashboard-sidebar { width: 100%; height: auto; position: relative; box-shadow: none; border-radius: 0; padding-bottom: 0; }
      .dashboard-sidebar ul { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.5rem; }
      .sidebar-link { margin: 0.25rem; padding: 0.5rem 1rem; }
      .dashboard-header { padding: 1rem; }
      .dashboard-content { padding: 1rem; }
    }
  `,
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    HistoryDisplayComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private searchService = inject(SearchService);
  private router = inject(Router);

  onSearch(term: string): void {
    const id = parseInt(term, 10);
    if (!isNaN(id) && id > 0) {
      this.router.navigate(['/details', id]);
    } else {
      this.searchService.setSearchTerm(term);
    }
  }
}
