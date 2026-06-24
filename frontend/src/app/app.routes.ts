import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./features/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'artistas',
    loadComponent: () =>
      import('./features/artistas/artistas.component').then(m => m.ArtistasComponent)
  },
  {
    path: 'canciones',
    loadComponent: () =>
      import('./features/canciones/canciones.component').then(m => m.CancionesComponent)
  },
  {
    path: 'playlists',
    loadComponent: () =>
      import('./features/playlists/playlists.component').then(m => m.PlaylistsComponent)
  },
  {
    path: 'usuarios',
    loadComponent: () =>
      import('./features/usuarios/usuarios.component').then(m => m.UsuariosComponent)
  },
  {
    path: 'catalogo',
    loadComponent: () =>
      import('./features/catalogo/catalogo.component').then(m => m.CatalogoComponent)
  },
  {
    path: 'email',
    loadComponent: () =>
      import('./features/email/email.component').then(m => m.EmailComponent)
  },
  {
    path: '**',
    redirectTo: 'home'
  }
];
