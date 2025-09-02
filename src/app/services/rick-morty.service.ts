// src/app/services/rick-morty.service.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RickMortyService {
  private http = inject(HttpClient);
  private API_URL = 'https://rickandmortyapi.com/api';

  getCharacters(page: number): Observable<any> {
    return this.http.get(`${this.API_URL}/character?page=${page}`);
  }

  getEpisodes(page: number): Observable<any> {
    return this.http.get(`${this.API_URL}/episode?page=${page}`);
  }

  getCharacter(id: number): Observable<any> {
    return this.http.get(`${this.API_URL}/character/${id}`);
  }

  getEpisode(id: number): Observable<any> {
    return this.http.get(`${this.API_URL}/episode/${id}`);
  }
}
