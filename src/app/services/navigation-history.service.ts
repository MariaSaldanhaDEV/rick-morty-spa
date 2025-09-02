import { Injectable, signal } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';

export interface HistoryItem {
  name: string;
  url: string;
}

@Injectable({
  providedIn: 'root'
})
export class NavigationHistoryService {
  public history = signal<HistoryItem[]>(this.loadHistoryFromLocalStorage());

  constructor(private router: Router) {
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd)
    ).subscribe(event => {
      this.addPageToHistory(event.urlAfterRedirects);
    });
  }

  private addPageToHistory(url: string): void {
    const pageName = this.getPageNameFromUrl(url);
    const existingIndex = this.history().findIndex(item => item.url === url);

    if (existingIndex !== -1) {
      const existingItem = this.history()[existingIndex];
      this.history.update(currentHistory => {
        currentHistory.splice(existingIndex, 1);
        currentHistory.unshift(existingItem);
        return [...currentHistory];
      });
    } else {
      const newItem: HistoryItem = { name: pageName, url: url };
      this.history.update(currentHistory => {
        const newHistory = [newItem, ...currentHistory];
        return newHistory.slice(0, 5);
      });
    }

    this.saveHistoryToLocalStorage();
  }

  private getPageNameFromUrl(url: string): string {
    const parts = url.split('/').filter(p => p);
    if (parts.length === 0 || parts[0] === '') {
      return 'Início';
    }
    const lastPart = parts[parts.length - 1];
    switch (parts[0]) {
      case 'characters':
        return parts.length > 1 ? `Personagem ${lastPart}` : 'Personagens';
      case 'episodes':
        return parts.length > 1 ? `Episódio ${lastPart}` : 'Episódios';
      default:
        return lastPart.charAt(0).toUpperCase() + lastPart.slice(1);
    }
  }

  private saveHistoryToLocalStorage(): void {
    try {
      localStorage.setItem('navigation-history', JSON.stringify(this.history()));
    } catch (e) {
      console.error('Erro ao salvar no localStorage', e);
    }
  }

  private loadHistoryFromLocalStorage(): HistoryItem[] {
    try {
      const historyString = localStorage.getItem('navigation-history');
      return historyString ? JSON.parse(historyString) : [];
    } catch (e) {
      console.error('Erro ao carregar do localStorage', e);
      return [];
    }
  }

  clearHistory(): void {
    this.history.set([]);
    localStorage.removeItem('navigation-history');
  }
}
