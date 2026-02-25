import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'characters',
    loadComponent: () =>
      import('./features/characters/characters-page/characters-page')
        .then(m => m.CharactersPage)
  },
  {
    path: 'characters/:id',
    loadComponent: () =>
      import('./features/characters/character-detail/character-detail')
        .then(m => m.CharacterDetailComponent)
  },
  {
    path: '',
    redirectTo: 'characters',
    pathMatch: 'full'
  },
  {
    path: '**',
    loadComponent: () => import('./features/not-found.component').then(m => m.NotFoundComponent)
  }
];
