import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'characters',
    loadComponent: () =>
      import('./features/characters/characters-page/characters-page')
        .then(m => m.CharactersPage)
  },
  {
    path: '',
    redirectTo: 'characters',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'characters'
  }
];
