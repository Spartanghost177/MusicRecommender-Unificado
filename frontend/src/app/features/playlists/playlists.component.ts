import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PlaylistService } from '../../core/services/playlist.service';
import { UsuarioService } from '../../core/services/usuario.service';
import { Playlist, Usuario } from '../../core/models/models';

@Component({
  selector: 'app-playlists',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div>
      <div class="page-header">
        <div class="page-title">
          <h2>Playlists</h2>
          <p>Gestión de playlists musicales</p>
        </div>
        <button class="btn btn-primary" (click)="abrirModal()">
          <span class="material-icons" style="font-size:18px">add</span>
          Nueva playlist
        </button>
      </div>

      <div *ngIf="message" class="alert" [class.alert-success]="!isError" [class.alert-error]="isError"
           style="margin-bottom:16px">
        <span class="material-icons" style="font-size:18px">{{ isError ? 'error' : 'check_circle' }}</span>
        {{ message }}
      </div>

      <div *ngIf="loading" class="loading-container">
        <div class="spinner"></div>
        <span>Cargando playlists...</span>
      </div>

      <div *ngIf="!loading" class="table-container">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Nombre</th>
              <th>Usuario</th>
              <th>Tipo</th>
              <th>Plataforma</th>
              <th>Creada en</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let p of playlists">
              <td class="text-muted">{{ p.idPlaylist }}</td>
              <td>
                <strong>{{ p.nombrePlaylist }}</strong>
                <div *ngIf="p.descripcion" style="font-size:11px;color:var(--text-muted);margin-top:2px">
                  {{ p.descripcion | slice:0:40 }}{{ (p.descripcion || '').length > 40 ? '...' : '' }}
                </div>
              </td>
              <td>{{ p.usuario?.nombreUsuario || '—' }}</td>
              <td>
                <span class="badge" [class.badge-blue]="p.tipoPlaylist === 'publica'"
                      [class.badge-green]="p.tipoPlaylist === 'personal'"
                      [class.badge-yellow]="p.tipoPlaylist === 'recomendada'">
                  {{ p.tipoPlaylist }}
                </span>
              </td>
              <td>
                <span class="badge" [class.badge-green]="p.plataformaOrigen === 'spotify'"
                      [class.badge-red]="p.plataformaOrigen === 'youtube'"
                      [class.badge-blue]="p.plataformaOrigen === 'manual'">
                  {{ p.plataformaOrigen }}
                </span>
              </td>
              <td>{{ p.creadaEn ? (p.creadaEn | date:'dd/MM/yyyy') : '—' }}</td>
              <td>
                <div style="display:flex; gap:4px">
                  <button class="btn-icon" (click)="abrirModal(p)">
                    <span class="material-icons" style="font-size:18px;color:var(--info)">edit</span>
                  </button>
                  <button class="btn-icon" (click)="confirmarEliminar(p)">
                    <span class="material-icons" style="font-size:18px;color:var(--danger)">delete</span>
                  </button>
                </div>
              </td>
            </tr>
            <tr *ngIf="playlists.length === 0">
              <td colspan="7">
                <div class="empty-state">
                  <span class="material-icons">queue_music</span>
                  <h3>Sin playlists</h3>
                  <p>Crea la primera playlist</p>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal -->
    <div class="modal-overlay" *ngIf="showModal" (click)="cerrarOverlay($event)">
      <div class="modal">
        <div class="modal-header">
          <h3>{{ editando ? 'Editar playlist' : 'Nueva playlist' }}</h3>
          <button class="btn-icon" (click)="showModal = false">
            <span class="material-icons">close</span>
          </button>
        </div>

        <div class="form-group">
          <label>Nombre *</label>
          <input type="text" [(ngModel)]="form.nombrePlaylist" placeholder="Nombre de la playlist" />
        </div>

        <div class="form-group">
          <label>Descripción</label>
          <textarea [(ngModel)]="form.descripcion" placeholder="Descripción opcional"></textarea>
        </div>

        <div class="form-group">
          <label>Usuario</label>
          <select [(ngModel)]="selectedUsuarioId">
            <option value="">— Sin asignar —</option>
            <option *ngFor="let u of usuarios" [value]="u.idUsuario">{{ u.nombreUsuario }}</option>
          </select>
        </div>

        <div class="form-group">
          <label>Tipo de playlist *</label>
          <select [(ngModel)]="form.tipoPlaylist">
            <option value="">— Seleccionar —</option>
            <option value="personal">Personal</option>
            <option value="publica">Pública</option>
            <option value="recomendada">Recomendada</option>
          </select>
        </div>

        <div class="form-group">
          <label>Plataforma de origen *</label>
          <select [(ngModel)]="form.plataformaOrigen">
            <option value="">— Seleccionar —</option>
            <option value="spotify">Spotify</option>
            <option value="youtube">YouTube</option>
            <option value="manual">Manual</option>
          </select>
        </div>

        <div class="form-group">
          <label>Spotify Playlist ID</label>
          <input type="text" [(ngModel)]="form.spotifyPlaylistId" placeholder="ID de Spotify" />
        </div>

        <div class="form-group">
          <label>YouTube Playlist ID</label>
          <input type="text" [(ngModel)]="form.youtubePlaylistId" placeholder="ID de YouTube" />
        </div>

        <div class="modal-footer">
          <button class="btn btn-secondary" (click)="showModal = false">Cancelar</button>
          <button class="btn btn-primary" (click)="guardar()"
                  [disabled]="saving || !form.nombrePlaylist || !form.tipoPlaylist || !form.plataformaOrigen">
            {{ saving ? 'Guardando...' : (editando ? 'Actualizar' : 'Crear') }}
          </button>
        </div>
      </div>
    </div>

    <!-- Confirm delete -->
    <div class="modal-overlay" *ngIf="showDeleteConfirm">
      <div class="modal" style="max-width:400px">
        <div class="modal-header"><h3>Confirmar eliminación</h3></div>
        <p>¿Eliminar playlist <strong>{{ playlistAEliminar?.nombrePlaylist }}</strong>?</p>
        <div class="modal-footer">
          <button class="btn btn-secondary" (click)="showDeleteConfirm = false">Cancelar</button>
          <button class="btn btn-danger" (click)="eliminar()">Eliminar</button>
        </div>
      </div>
    </div>
  `
})
export class PlaylistsComponent implements OnInit {
  playlists: Playlist[] = [];
  usuarios: Usuario[] = [];
  loading = true;
  saving = false;
  showModal = false;
  showDeleteConfirm = false;
  editando = false;
  message = '';
  isError = false;
  form: Playlist = { nombrePlaylist: '', tipoPlaylist: '', plataformaOrigen: '' };
  selectedUsuarioId: number | string = '';
  playlistAEliminar: Playlist | null = null;

  constructor(
    private playlistService: PlaylistService,
    private usuarioService: UsuarioService
  ) {}

  ngOnInit(): void {
    this.cargar();
    this.usuarioService.getAll().subscribe(u => this.usuarios = u);
  }

  cargar(): void {
    this.loading = true;
    this.playlistService.getAll().subscribe({
      next: d => { this.playlists = d; this.loading = false; },
      error: () => { this.mostrarMensaje('Error al cargar', true); this.loading = false; }
    });
  }

  abrirModal(p?: Playlist): void {
    this.editando = !!p;
    this.form = p ? { ...p } : { nombrePlaylist: '', tipoPlaylist: '', plataformaOrigen: '' };
    this.selectedUsuarioId = p?.usuario?.idUsuario ?? '';
    this.showModal = true;
  }

  cerrarOverlay(e: MouseEvent): void {
    if ((e.target as HTMLElement).classList.contains('modal-overlay')) this.showModal = false;
  }

  guardar(): void {
    this.saving = true;
    const payload: Playlist = {
      ...this.form,
      usuario: this.selectedUsuarioId
        ? this.usuarios.find(u => u.idUsuario === Number(this.selectedUsuarioId))
        : undefined
    };

    const op = this.editando && this.form.idPlaylist
      ? this.playlistService.update(this.form.idPlaylist, payload)
      : this.playlistService.create(payload);

    op.subscribe({
      next: () => { this.showModal = false; this.saving = false; this.mostrarMensaje(this.editando ? 'Playlist actualizada' : 'Playlist creada'); this.cargar(); },
      error: err => { this.saving = false; this.mostrarMensaje(err.userMessage || 'Error', true); }
    });
  }

  confirmarEliminar(p: Playlist): void { this.playlistAEliminar = p; this.showDeleteConfirm = true; }

  eliminar(): void {
    if (!this.playlistAEliminar?.idPlaylist) return;
    this.playlistService.delete(this.playlistAEliminar.idPlaylist).subscribe({
      next: () => { this.showDeleteConfirm = false; this.mostrarMensaje('Playlist eliminada'); this.cargar(); },
      error: err => { this.showDeleteConfirm = false; this.mostrarMensaje(err.userMessage || 'Error', true); }
    });
  }

  mostrarMensaje(msg: string, error = false): void {
    this.message = msg; this.isError = error;
    setTimeout(() => this.message = '', 4000);
  }
}
