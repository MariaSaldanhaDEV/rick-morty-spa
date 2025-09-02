import { Component, OnInit, signal, effect, inject, ChangeDetectionStrategy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RickMortyService } from '../../services/rick-morty.service';
import { RouterLink } from '@angular/router';
import { SearchService } from '../../services/search.service';

export interface Episode {
  id: number;
  name: string;
  air_date: string;
  episode: string;
}

@Component({
  selector: 'app-episode-list',
  template: `
    <div class="episode-container">
      <h2 class="page-title">Episódios</h2>
      <div class="grid-container">
        <ng-container *ngFor="let episode of filteredEpisodes()">
          <a [routerLink]="['/details', episode.id]" class="episode-card">
            <div class="card-content">
              <h3 class="episode-name">{{ episode.name }}</h3>
              <p class="episode-info">
                <strong>Episódio:</strong> {{ episode.episode }}
              </p>
              <p class="episode-info">
                <strong>Data de Lançamento:</strong> {{ episode.air_date }}
              </p>
            </div>
          </a>
        </ng-container>
      </div>
      <div *ngIf="loadingMore()" class="loading-indicator">Carregando mais...</div>
      <div *ngIf="!hasMore()" class="no-more-results">Todos os episódios foram carregados.</div>
      <div *ngIf="!loadingMore() && filteredEpisodes().length === 0" class="no-results-found">
        Nenhum episódio encontrado com a busca atual.
      </div>
    </div>
  `,
  styles: `
    .episode-container { padding: 1.5rem; }
    .page-title { font-size: 2.25rem; font-weight: bold; margin-bottom: 2rem; color: #e2e8f0; text-align: center; }
    .grid-container {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 1.5rem;
      justify-content: center;
    }
    .episode-card {
      background-color: #2d3748;
      border-radius: 0.75rem;
      padding: 1.5rem;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
      text-decoration: none;
      color: inherit;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
    }
    .episode-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 15px rgba(0, 0, 0, 0.3);
    }
    .card-content {
      width: 100%;
    }
    .episode-name {
      font-size: 1.5rem;
      font-weight: 600;
      color: #e2e8f0;
      margin-bottom: 0.5rem;
    }
    .episode-info {
      font-size: 0.875rem;
      color: #a0aec0;
      margin-bottom: 0.25rem;
    }
    .loading-indicator, .no-more-results, .no-results-found {
      text-align: center;
      color: #a0aec0;
      margin-top: 2rem;
      font-size: 1.125rem;
    }
    .no-results-found {
      padding: 2rem;
      border: 2px dashed #4a5568;
      border-radius: 0.75rem;
      margin-top: 2rem;
    }
  `,
  standalone: true,
  imports: [CommonModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EpisodeListComponent {
  private rickMortyService = inject(RickMortyService);
  private searchService = inject(SearchService);

  episodes = signal<Episode[]>([]);
  filteredEpisodes = signal<Episode[]>([]);
  currentPage = signal(1);
  hasMore = signal(true);
  loadingMore = signal(false);

  constructor() {
    this.fetchEpisodes();
    effect(() => {
      const searchTerm = this.searchService.searchTerm().toLowerCase();
      if (!searchTerm) {
        this.filteredEpisodes.set(this.episodes());
      } else {
        this.filteredEpisodes.set(
          this.episodes().filter(ep => ep.name.toLowerCase().includes(searchTerm))
        );
      }
    });
  }

  fetchEpisodes(): void {
    if (!this.hasMore() || this.loadingMore()) return;

    this.loadingMore.set(true);
    this.rickMortyService.getEpisodes(this.currentPage()).subscribe({
      next: (response) => {
        const newEpisodes = response.results;
        this.episodes.update(current => [...current, ...newEpisodes]);
        this.filteredEpisodes.update(current => [...current, ...newEpisodes]);
        this.hasMore.set(!!response.info.next);
        this.loadingMore.set(false);
      },
      error: (err) => {
        console.error('Erro ao buscar episódios', err);
        this.loadingMore.set(false);
        this.hasMore.set(false);
      }
    });
  }

  @HostListener('window:scroll', ['$event'])
  onScroll(_event: Event): void {
    const searchTerm = this.searchService.searchTerm();
    if (searchTerm) return;

    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 500 && !this.loadingMore() && this.hasMore()) {
      this.currentPage.update(page => page + 1);
      this.fetchEpisodes();
    }
  }
}
