import { Component, OnInit, signal, effect, inject, ChangeDetectionStrategy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RickMortyService } from '../../services/rick-morty.service';
import { RouterLink } from '@angular/router';
import { SearchService } from '../../services/search.service';

export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  gender: string;
  image: string;
}

@Component({
  selector: 'app-character-list',
  template: `
    <div class="character-container">
      <h2 class="page-title">Personagens</h2>
      <div class="grid-container">
        <ng-container *ngFor="let character of filteredCharacters()">
          <a [routerLink]="['/details', character.id]" class="character-card">
            <img [src]="character.image" alt="{{ character.name }}" class="character-image" />
            <div class="card-content">
              <h3 class="character-name">{{ character.name }}</h3>
              <p class="character-info">
                <span class="status-dot" [ngClass]="character.status.toLowerCase()"></span>
                {{ character.status }} - {{ character.species }}
              </p>
            </div>
          </a>
        </ng-container>
      </div>
      <div *ngIf="loadingMore()" class="loading-indicator">Carregando mais...</div>
      <div *ngIf="!hasMore()" class="no-more-results">Todos os personagens foram carregados.</div>
      <div *ngIf="!loadingMore() && filteredCharacters().length === 0" class="no-results-found">
        Nenhum personagem encontrado com a busca atual.
      </div>
    </div>
  `,
  styles: `
    .character-container { padding: 1.5rem; }
    .page-title { font-size: 2.25rem; font-weight: bold; margin-bottom: 2rem; color: #e2e8f0; text-align: center; }
    .grid-container {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1.5rem;
      justify-content: center;
    }
    .character-card {
      background-color: #2d3748;
      border-radius: 0.75rem;
      overflow: hidden;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
      text-decoration: none;
      color: inherit;
      display: flex;
      flex-direction: column;
      height: 100%;
    }
    .character-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 15px rgba(0, 0, 0, 0.3);
    }
    .character-image {
      width: 100%;
      height: 250px;
      object-fit: cover;
      border-bottom: 3px solid #63b3ed;
    }
    .card-content {
      padding: 1rem;
      flex-grow: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
    }
    .character-name {
      font-size: 1.5rem;
      font-weight: 600;
      color: #e2e8f0;
      margin-bottom: 0.5rem;
    }
    .character-info {
      font-size: 0.875rem;
      color: #a0aec0;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .status-dot {
      display: inline-block;
      width: 0.5rem;
      height: 0.5rem;
      border-radius: 50%;
    }
    .status-dot.alive { background-color: #38a169; }
    .status-dot.dead { background-color: #e53e3e; }
    .status-dot.unknown { background-color: #a0aec0; }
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
export class CharacterListComponent {
  private rickMortyService = inject(RickMortyService);
  private searchService = inject(SearchService);

  characters = signal<Character[]>([]);
  filteredCharacters = signal<Character[]>([]);
  currentPage = signal(1);
  hasMore = signal(true);
  loadingMore = signal(false);

  constructor() {
    this.fetchCharacters();
    effect(() => {
      const searchTerm = this.searchService.searchTerm().toLowerCase();
      if (!searchTerm) {
        this.filteredCharacters.set(this.characters());
      } else {
        this.filteredCharacters.set(
          this.characters().filter(char => char.name.toLowerCase().includes(searchTerm))
        );
      }
    });
  }

  fetchCharacters(): void {
    if (!this.hasMore() || this.loadingMore()) return;

    this.loadingMore.set(true);
    this.rickMortyService.getCharacters(this.currentPage()).subscribe({
      next: (response) => {
        const newCharacters = response.results;
        this.characters.update(current => [...current, ...newCharacters]);
        this.filteredCharacters.update(current => [...current, ...newCharacters]);
        this.hasMore.set(!!response.info.next);
        this.loadingMore.set(false);
      },
      error: (err) => {
        console.error('Erro ao buscar personagens', err);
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
      this.fetchCharacters();
    }
  }
}
