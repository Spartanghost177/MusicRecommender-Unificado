import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { ArtistaService } from '../../core/services/artista.service';
import { CancionService } from '../../core/services/cancion.service';
import { PlaylistService } from '../../core/services/playlist.service';
import { UsuarioService } from '../../core/services/usuario.service';
import { CatalogoService } from '../../core/services/catalogo.service';

interface StatCard {
  label: string;
  value: number | string;
  icon: string;
  color: string;
  route: string;
  loading: boolean;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="home">
      <div class="welcome">
        <h1>Bienvenido a <span class="highlight">MusicRec</span></h1>
        <p>Sistema de recomendación musical · Backend conectado en <code>localhost:8080</code></p>
      </div>

      <!-- Stats grid -->
      <div class="stats-grid">
        <a *ngFor="let stat of stats" [routerLink]="stat.route" class="stat-card">
          <div class="stat-icon" [style.background]="stat.color + '22'" [style.color]="stat.color">
            <span class="material-icons">{{ stat.icon }}</span>
          </div>
          <div class="stat-info">
            <div class="stat-value">
              <span *ngIf="!stat.loading">{{ stat.value }}</span>
              <div *ngIf="stat.loading" class="spinner small"></div>
            </div>
            <div class="stat-label">{{ stat.label }}</div>
          </div>
          <span class="material-icons arrow">chevron_right</span>
        </a>
      </div>

      <!-- Quick actions -->
      <div class="section-title">
        <h3>Accesos rápidos</h3>
      </div>
      <div class="quick-actions">
        <a routerLink="/artistas" class="action-card">
          <span class="material-icons">person_add</span>
          <span>Nuevo artista</span>
        </a>
        <a routerLink="/canciones" class="action-card">
          <span class="material-icons">add_circle</span>
          <span>Nueva canción</span>
        </a>
        <a routerLink="/playlists" class="action-card">
          <span class="material-icons">playlist_add</span>
          <span>Nueva playlist</span>
        </a>
        <a routerLink="/usuarios" class="action-card">
          <span class="material-icons">person</span>
          <span>Nuevo usuario</span>
        </a>
      </div>

      <!-- Backend info -->
      <div class="backend-info card">
        <h3>
          <span class="material-icons" style="color: var(--primary); vertical-align: middle; margin-right: 8px;">info</span>
          Información del sistema
        </h3>
        <div class="info-grid">
          <div class="info-item">
            <span class="info-label">Base de datos</span>
            <span class="info-value">PostgreSQL · Supabase</span>
          </div>
          <div class="info-item">
            <span class="info-label">Framework backend</span>
            <span class="info-value">Spring Boot 3.2.5 · Java 17</span>
          </div>
          <div class="info-item">
            <span class="info-label">API Docs</span>
            <a href="http://localhost:8080/swagger-ui.html" target="_blank" class="info-value link">
              Swagger UI ↗
            </a>
          </div>
          <div class="info-item">
            <span class="info-label">Framework frontend</span>
            <span class="info-value">Angular 17 · Standalone</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .home { max-width: 900px; }

    .welcome {
      margin-bottom: 32px;
      h1 { margin-bottom: 8px; font-size: 1.8rem; }
      p { color: var(--text-muted); font-size: 14px; }
      code {
        background: var(--bg-card);
        padding: 2px 6px;
        border-radius: 4px;
        font-size: 12px;
        color: var(--primary);
      }
      .highlight { color: var(--primary); }
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 16px;
      margin-bottom: 32px;
    }

    .stat-card {
      display: flex;
      align-items: center;
      gap: 14px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 18px;
      text-decoration: none;
      transition: all var(--transition);
      position: relative;

      &:hover {
        border-color: var(--primary);
        transform: translateY(-2px);
        box-shadow: var(--shadow);
        .arrow { opacity: 1; }
      }

      .stat-icon {
        width: 44px; height: 44px;
        border-radius: 10px;
        display: flex; align-items: center; justify-content: center;
        flex-shrink: 0;
        .material-icons { font-size: 22px; }
      }

      .stat-info {
        flex: 1;
        .stat-value { font-size: 22px; font-weight: 700; color: var(--text-primary); }
        .stat-label { font-size: 12px; color: var(--text-muted); margin-top: 2px; }
      }

      .arrow {
        color: var(--text-muted);
        opacity: 0;
        transition: opacity var(--transition);
      }
    }

    .section-title {
      margin-bottom: 16px;
      h3 { font-size: 14px; text-transform: uppercase; letter-spacing: 1px; color: var(--text-muted); }
    }

    .quick-actions {
      display: flex;
      gap: 12px;
      margin-bottom: 32px;
      flex-wrap: wrap;
    }

    .action-card {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 20px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      color: var(--text-secondary);
      text-decoration: none;
      font-size: 14px;
      font-weight: 500;
      transition: all var(--transition);

      .material-icons { font-size: 18px; color: var(--primary); }

      &:hover {
        background: rgba(29, 185, 84, 0.1);
        border-color: var(--primary);
        color: var(--text-primary);
      }
    }

    .backend-info {
      h3 { margin-bottom: 20px; font-size: 16px; display: flex; align-items: center; }
    }

    .info-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    .info-item {
      display: flex;
      flex-direction: column;
      gap: 4px;

      .info-label {
        font-size: 11px;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        color: var(--text-muted);
      }

      .info-value {
        font-size: 14px;
        color: var(--text-primary);
        font-weight: 500;

        &.link {
          color: var(--primary);
          text-decoration: none;
          &:hover { text-decoration: underline; }
        }
      }
    }

    .spinner.small {
      width: 20px; height: 20px;
      border-width: 2px;
    }
  `]
})
export class HomeComponent implements OnInit {
  stats: StatCard[] = [
    { label: 'Artistas', value: '-', icon: 'person', color: '#1DB954', route: '/artistas', loading: true },
    { label: 'Canciones', value: '-', icon: 'audiotrack', color: '#3498db', route: '/canciones', loading: true },
    { label: 'Playlists', value: '-', icon: 'queue_music', color: '#9b59b6', route: '/playlists', loading: true },
    { label: 'Usuarios', value: '-', icon: 'group', color: '#e67e22', route: '/usuarios', loading: true },
    { label: 'Géneros', value: '-', icon: 'library_music', color: '#e74c3c', route: '/catalogo', loading: true },
    { label: 'Países', value: '-', icon: 'public', color: '#1abc9c', route: '/catalogo', loading: true },
  ];

  constructor(
    private artistaService: ArtistaService,
    private cancionService: CancionService,
    private playlistService: PlaylistService,
    private usuarioService: UsuarioService,
    private catalogoService: CatalogoService
  ) {}

  ngOnInit(): void {
    forkJoin({
      artistas: this.artistaService.getAll(),
      canciones: this.cancionService.getAll(),
      playlists: this.playlistService.getAll(),
      usuarios: this.usuarioService.getAll(),
      generos: this.catalogoService.getGeneros(),
      paises: this.catalogoService.getPaises()
    }).subscribe({
      next: (data) => {
        this.stats[0] = { ...this.stats[0], value: data.artistas.length, loading: false };
        this.stats[1] = { ...this.stats[1], value: data.canciones.length, loading: false };
        this.stats[2] = { ...this.stats[2], value: data.playlists.length, loading: false };
        this.stats[3] = { ...this.stats[3], value: data.usuarios.length, loading: false };
        this.stats[4] = { ...this.stats[4], value: data.generos.length, loading: false };
        this.stats[5] = { ...this.stats[5], value: data.paises.length, loading: false };
      },
      error: () => {
        this.stats.forEach(s => { s.value = 'Error'; s.loading = false; });
      }
    });
  }
}
