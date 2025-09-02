import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Routes } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { App } from './app/app.component';
import { HomePageComponent } from './app/components/home-page/home-page.component';
import { CharacterListComponent } from './app/components/character-list/character-list.component';
import { EpisodeListComponent } from './app/components/episode-list/episode-list.component';
import { DetailPageComponent } from './app/components/detail-page/detail-page.component';
import { DashboardPageComponent } from './app/components/dashboard-page/dashboard-page';


export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardPageComponent },
  { path: 'characters', component: CharacterListComponent },
  { path: 'episodes', component: EpisodeListComponent },
  { path: 'details/:id', component: DetailPageComponent },
  { path: '**', redirectTo: '/dashboard' }
];

bootstrapApplication(App, {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
  ]
}).catch((err) => console.error(err));