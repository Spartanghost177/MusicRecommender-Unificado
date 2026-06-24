import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CancionService } from '../../core/services/cancion.service';
import { Cancion } from '../../core/models/models';

@Component({
  selector: 'app-canciones',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div>
      <div class="page-header">
        <div class="page-title">
          <h2>Canciones</h2>
          <p>Catálogo de canciones del sistema</p>
        </div>
        <button class="btn btn-primary" (click)="abrirModal()">
          <span class="material-icons" style="font-size:18px">add</span>
          Nueva canción
        </button>
      </div>

      <div class="search-bar" style="margin-bottom:20px; width:320px">
        <span class="material-icons">search</span>
        <input type="text" placeholder="Buscar canción..." [(ngModel)]="searchQuery" (input)="onSearch()" />
        <button *ngIf="searchQuery" class="btn-icon" (click)="clearSearch()" style="padding:2px">
          <span class="material-icons" style="font-size:16px">close</span>
        </button>
      </div>

      <div *ngIf="message" class="alert" [class.alert-success]="!isError" [class.alert-error]="isError"
           style="margin-bottom:16px">
        <span class="material-icons" style="font-size:18px">{{ isError ? 'error' : 'check_circle' }}</span>
        {{ message }}
      </div>

      <div *ngIf="loading" class="loading-container">
        <div class="spinner"></div>
        <span>Cargando canciones...</span>
      </div>

      <div *ngIf="!loading" class="table-container">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Título</th>
              <th>Duración</th>
              <th>Lanzamiento</th>
              <th>Spotify</th>
              <th>YouTube</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let c of canciones">
              <td class="text-muted">{{ c.idCancion }}</td>
              <td>
                <strong>{{ c.titulo }}</strong>
                <div *ngIf="c.letra" style="font-size:11px; color:var(--text-muted); margin-top:2px">
                  Con letra
                </div>
              </td>
              <td>{{ formatDuracion(c.duracionSegundos) }}</td>
              <td>{{ c.fechaLanzamiento || '—' }}</td>
              <td>
                <span *ngIf="c.spotifyId" class="badge badge-green">{{ c.spotifyId }}</span>
                <span *ngIf="!c.spotifyId" class="text-muted">—</span>
              </td>
              <td>
                <span *ngIf="c.youtubeVideoId" class="badge badge-red">{{ c.youtubeVideoId }}</span>
                <span *ngIf="!c.youtubeVideoId" class="text-muted">—</span>
              </td>
              <td>
                <div style="display:flex; gap:4px">
                  <button class="btn-icon" (click)="abrirModal(c)">
                    <span class="material-icons" style="font-size:18px; color:var(--info)">edit</span>
                  </button>
                  <button class="btn-icon" (click)="confirmarEliminar(c)">
                    <span class="material-icons" style="font-size:18px; color:var(--danger)">delete</span>
                  </button>
                </div>
              </td>
            </tr>
            <tr *ngIf="canciones.length === 0">
              <td colspan="7">
                <div class="empty-state">
                  <span class="material-icons">music_off</span>
                  <h3>Sin canciones</h3>
                  <p>Agrega la primera canción</p>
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
          <h3>{{ editando ? 'Editar canción' : 'Nueva canción' }}</h3>
          <button class="btn-icon" (click)="showModal = false">
            <span class="material-icons">close</span>
          </button>
        </div>

        <div class="form-group">
          <label>Título *</label>
          <input type="text" [(ngModel)]="form.titulo" placeholder="Título de la canción" />
        </div>

        <div class="form-group">
          <label>Duración (segundos) *</label>
          <input type="number" [(ngModel)]="form.duracionSegundos" placeholder="Ej: 210" min="1" />
        </div>

        <div class="form-group">
          <label>Fecha de lanzamiento</label>
          <input type="date" [(ngModel)]="form.fechaLanzamiento" />
        </div>

        <div class="form-group">
          <label>Spotify ID</label>
          <input type="text" [(ngModel)]="form.spotifyId" placeholder="ID de Spotify" />
        </div>

        <div class="form-group">
          <label>YouTube Video ID</label>
          <input type="text" [(ngModel)]="form.youtubeVideoId" placeholder="ID del video de YouTube" />
        </div>

        <div class="form-group">
          <label>Letra</label>
          <textarea [(ngModel)]="form.letra" placeholder="Letra de la canción (opcional)"></textarea>
        </div>

        <div class="modal-footer">
          <button class="btn btn-secondary" (click)="showModal = false">Cancelar</button>
          <button class="btn btn-primary" (click)="guardar()"
                  [disabled]="saving || !form.titulo || !form.duracionSegundos">
            {{ saving ? 'Guardando...' : (editando ? 'Actualizar' : 'Crear') }}
          </button>
        </div>
      </div>
    </div>

    <!-- Confirm delete -->
    <div class="modal-overlay" *ngIf="showDeleteConfirm">
      <div class="modal" style="max-width:400px">
        <div class="modal-header"><h3>Confirmar eliminación</h3></div>
        <p>¿Eliminar <strong>{{ cancionAEliminar?.titulo }}</strong>?</p>
        <div class="modal-footer">
          <button class="btn btn-secondary" (click)="showDeleteConfirm = false">Cancelar</button>
          <button class="btn btn-danger" (click)="eliminar()">Eliminar</button>
        </div>
      </div>
    </div>
  `
})
export class CancionesComponent implements OnInit {
  canciones: Cancion[] = [];
  loading = true;
  saving = false;
  showModal = false;
  showDeleteConfirm = false;
  editando = false;
  searchQuery = '';
  message = '';
  isError = false;
  form: Cancion = { titulo: '', duracionSegundos: 0 };
  cancionAEliminar: Cancion | null = null;

  constructor(private cancionService: CancionService) {}

  ngOnInit(): void { this.cargar(); }

  cargar(): void {
    this.loading = true;
    this.cancionService.getAll().subscribe({
      next: d => { this.canciones = d; this.loading = false; },
      error: () => { this.mostrarMensaje('Error al cargar', true); this.loading = false; }
    });
  }

  onSearch(): void {
    if (this.searchQuery.trim().length >= 2) {
      this.cancionService.buscarPorTitulo(this.searchQuery).subscribe({
        next: d => this.canciones = d
      });
    } else if (!this.searchQuery) {
      this.cargar();
    }
  }

  clearSearch(): void { this.searchQuery = ''; this.cargar(); }

  formatDuracion(s: number): string { return CancionService.formatDuracion(s); }

  abrirModal(c?: Cancion): void {
    this.editando = !!c;
    this.form = c ? { ...c } : { titulo: '', duracionSegundos: 0 };
    this.showModal = true;
  }

  cerrarOverlay(e: MouseEvent): void {
    if ((e.target as HTMLElement).classList.contains('modal-overlay')) this.showModal = false;
  }

  guardar(): void {
    this.saving = true;
    const op = this.editando && this.form.idCancion
      ? this.cancionService.update(this.form.idCancion, this.form)
      : this.cancionService.create(this.form);

    op.subscribe({
      next: () => { this.showModal = false; this.saving = false; this.mostrarMensaje(this.editando ? 'Canción actualizada' : 'Canción creada'); this.cargar(); },
      error: err => { this.saving = false; this.mostrarMensaje(err.userMessage || 'Error', true); }
    });
  }

  confirmarEliminar(c: Cancion): void { this.cancionAEliminar = c; this.showDeleteConfirm = true; }

  eliminar(): void {
    if (!this.cancionAEliminar?.idCancion) return;
    this.cancionService.delete(this.cancionAEliminar.idCancion).subscribe({
      next: () => { this.showDeleteConfirm = false; this.mostrarMensaje('Canción eliminada'); this.cargar(); },
      error: err => { this.showDeleteConfirm = false; this.mostrarMensaje(err.userMessage || 'Error', true); }
    });
  }

  mostrarMensaje(msg: string, error = false): void {
    this.message = msg; this.isError = error;
    setTimeout(() => this.message = '', 4000);
  }
}
