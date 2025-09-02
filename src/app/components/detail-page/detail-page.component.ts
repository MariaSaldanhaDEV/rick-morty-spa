import { Component, ChangeDetectionStrategy, inject, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { RickMortyService } from '../../services/rick-morty.service';
import { map, switchMap, catchError, EMPTY } from 'rxjs';

interface ApiItem {
  id: number;
  name: string;
  image?: string;
  status?: string;
  species?: string;
  gender?: string;
  air_date?: string;
  episode?: string;
}

@Component({
  selector: 'app-detail-page',
  template: `
    <div class="detail-container">
      <a routerLink="/" class="back-link mb-6">
        <i class="ph ph-arrow-left text-2xl mr-2"></i>
        Voltar para a lista
      </a>
      
      <div *ngIf="loading()" class="loading-state">
        <p>Carregando...</p>
      </div>

      <div *ngIf="item()" class="item-card">
        <div *ngIf="item()?.image" class="item-image-wrapper">
          <img [src]="item()?.image" alt="{{ item()?.name }}" class="item-image"/>
        </div>
        <div class="item-details">
          <h2 class="item-name">{{ item()?.name }}</h2>
          <div *ngIf="item()?.status" class="item-status">
            <span class="status-dot" [ngClass]="item()?.status?.toLowerCase()"></span>
            <p>{{ item()?.status }} - {{ item()?.species }}</p>
          </div>
          <div class="item-info">
            <p *ngIf="item()?.gender" class="info-text">
              <strong>Gênero:</strong> {{ item()?.gender }}
            </p>
            <p *ngIf="item()?.air_date" class="info-text">
              <strong>Data de Lançamento:</strong> {{ item()?.air_date }}
            </p>
            <p *ngIf="item()?.episode" class="info-text">
              <strong>Episódio:</strong> {{ item()?.episode }}
            </p>
          </div>
        </div>
      </div>
      
      <div *ngIf="!item() && !loading()" class="error-state">
        <p>Item não encontrado. Tente um ID válido.</p>
      </div>
    </div>
  `,
  styles: `
    .detail-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 2rem;
      background-color: #1a1a1a;
      min-height: calc(100vh - 8rem);
      color: #e2e8f0;
    }
    .back-link {
      align-self: flex-start;
      display: flex;
      align-items: center;
      color: #cbd5e0;
      text-decoration: none;
      font-weight: 600;
      transition: color 0.3s;
    }
    .back-link:hover {
      color: #63b3ed;
    }
    .item-card {
      background-color: #222222;
      border-radius: 1rem;
      box-shadow: 0 10px 15px rgba(0, 0, 0, 0.3);
      padding: 2rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      width: 100%;
      max-width: 500px;
    }
    .item-image-wrapper {
      position: relative;
      width: 200px;
      height: 200px;
      border-radius: 50%;
      overflow: hidden;
      border: 4px solid #555555;
      margin-bottom: 2rem;
    }
    .item-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .item-details {
      width: 100%;
    }
    .item-name {
      font-size: 2.25rem;
      font-weight: 700;
      color: #ffffff;
      margin-bottom: 0.5rem;
    }
    .item-status {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      font-size: 1rem;
      color: #a0aec0;
      margin-bottom: 1rem;
    }
    .status-dot {
      width: 0.75rem;
      height: 0.75rem;
      border-radius: 50%;
    }
    .status-dot.alive { background-color: #38a169; }
    .status-dot.dead { background-color: #e53e3e; }
    .status-dot.unknown { background-color: #a0aec0; }
    .item-info {
      text-align: left;
      margin-top: 1rem;
    }
    .info-text {
      font-size: 1rem;
      margin-bottom: 0.5rem;
      color: #cbd5e0;
    }
    .loading-state, .error-state {
      text-align: center;
      font-size: 1.5rem;
      color: #a0aec0;
      margin-top: 4rem;
    }
    .error-state p {
      color: #e53e3e;
    }
  `,
  standalone: true,
  imports: [CommonModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DetailPageComponent {
  private route = inject(ActivatedRoute);
  private rickMortyService = inject(RickMortyService);

  item = signal<ApiItem | null>(null);
  loading = signal(true);

  constructor() {
    effect(() => {
      this.route.paramMap.pipe(
        map(params => parseInt(params.get('id')!, 10)),
        switchMap(id => {
          this.loading.set(true);
          return this.rickMortyService.getCharacter(id).pipe(
            catchError(() => this.rickMortyService.getEpisode(id)),
            catchError(() => {
              this.item.set(null);
              this.loading.set(false);
              return EMPTY;
            })
          );
        })
      ).subscribe(data => {
        this.item.set(data);
        this.loading.set(false);
      });
    });
  }
}
