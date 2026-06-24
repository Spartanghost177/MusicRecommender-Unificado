import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  template: `
    <div class="app-layout">
      <!-- Sidebar -->
      <aside class="sidebar">
        <div class="sidebar-logo">
          <span class="material-icons logo-icon">music_note</span>
          <span class="logo-text">MusicRec</span>
        </div>

        <nav class="sidebar-nav">
          <a routerLink="/home" routerLinkActive="active" class="nav-item">
            <span class="material-icons">home</span>
            <span>Inicio</span>
          </a>
          <a routerLink="/artistas" routerLinkActive="active" class="nav-item">
            <span class="material-icons">person</span>
            <span>Artistas</span>
          </a>
          <a routerLink="/canciones" routerLinkActive="active" class="nav-item">
            <span class="material-icons">audiotrack</span>
            <span>Canciones</span>
          </a>
          <a routerLink="/playlists" routerLinkActive="active" class="nav-item">
            <span class="material-icons">queue_music</span>
            <span>Playlists</span>
          </a>
          <a routerLink="/usuarios" routerLinkActive="active" class="nav-item">
            <span class="material-icons">group</span>
            <span>Usuarios</span>
          </a>

          <a routerLink="/email" routerLinkActive="active" class="nav-item">
            <span class="material-icons">email</span>
            <span>Correo</span>
          </a>

          <div class="nav-divider"></div>

          <a routerLink="/catalogo" routerLinkActive="active" class="nav-item">
            <span class="material-icons">category</span>
            <span>Catálogo</span>
          </a>
        </nav>

        <div class="sidebar-footer">
          <a href="http://localhost:8080/swagger-ui.html" target="_blank" class="api-link">
            <span class="material-icons">api</span>
            <span>Swagger API</span>
          </a>
        </div>
      </aside>

      <!-- Main content -->
      <main class="main-content">
        <router-outlet />
      </main>
    </div>
  `,
  styles: [`
    .app-layout {
      display: flex;
      height: 100vh;
      overflow: hidden;
    }

    .sidebar {
      width: 220px;
      min-width: 220px;
      background: #0a0a0a;
      border-right: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      padding: 20px 0;
    }

    .sidebar-logo {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 0 20px 28px;

      .logo-icon {
        color: var(--primary);
        font-size: 28px;
      }
      .logo-text {
        font-size: 18px;
        font-weight: 700;
        color: var(--text-primary);
        letter-spacing: -0.5px;
      }
    }

    .sidebar-nav {
      display: flex;
      flex-direction: column;
      gap: 2px;
      padding: 0 12px;
      flex: 1;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 12px;
      border-radius: var(--radius);
      color: var(--text-secondary);
      font-size: 14px;
      font-weight: 500;
      text-decoration: none;
      transition: all var(--transition);

      .material-icons { font-size: 20px; }

      &:hover {
        background: var(--bg-hover);
        color: var(--text-primary);
      }

      &.active {
        background: rgba(29, 185, 84, 0.15);
        color: var(--primary);

        .material-icons { color: var(--primary); }
      }
    }

    .nav-divider {
      height: 1px;
      background: var(--border);
      margin: 10px 0;
    }

    .sidebar-footer {
      padding: 12px;
    }

    .api-link {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 12px;
      border-radius: var(--radius);
      color: var(--text-muted);
      font-size: 12px;
      text-decoration: none;
      border: 1px solid var(--border);
      transition: all var(--transition);

      .material-icons { font-size: 16px; }
      &:hover { color: var(--primary); border-color: var(--primary); }
    }

    .main-content {
      flex: 1;
      overflow-y: auto;
      padding: 32px;
      background: var(--bg);
    }
  `]
})
export class AppComponent {}
