import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ArtistaService } from '../../core/services/artista.service';
import { CatalogoService } from '../../core/services/catalogo.service';
import { Artista, Pais } from '../../core/models/models';

@Component({
  selector: 'app-artistas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div>
      <!-- Header -->
      <div class="page-header">
        <div class="page-title">
          <h2>Artistas</h2>
          <p>Gestión del catálogo de artistas musicales</p>
        </div>
        <button class="btn btn-primary" (click)="abrirModal()">
          <span class="material-icons" style="font-size:18px">add</span>
          Nuevo artista
        </button>
      </div>

      <!-- Search -->
      <div class="search-bar" style="margin-bottom:20px; width:320px">
        <span class="material-icons">search</span>
        <input type="text" placeholder="Buscar artista..." [(ngModel)]="searchQuery"
               (input)="onSearch()" />
        <button *ngIf="searchQuery" class="btn-icon" (click)="clearSearch()" style="padding:2px">
          <span class="material-icons" style="font-size:16px">close</span>
        </button>
      </div>

      <!-- Alert -->
      <div *ngIf="message" class="alert" [class.alert-success]="!isError" [class.alert-error]="isError"
           style="margin-bottom:16px">
        <span class="material-icons" style="font-size:18px">{{ isError ? 'error' : 'check_circle' }}</span>
        {{ message }}
      </div>

      <!-- Loading -->
      <div *ngIf="loading" class="loading-container">
        <div class="spinner"></div>
        <span>Cargando artistas...</span>
      </div>

      <!-- Table -->
      <div *ngIf="!loading" class="table-container">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Artista</th>
              <th>País de origen</th>
              <th>Spotify ID</th>
              <th>YouTube Channel</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let artista of artistas">
              <td class="text-muted">{{ artista.idArtista }}</td>
              <td><strong>{{ artista.nombreArtista }}</strong></td>
              <td>{{ artista.paisOrigen?.nombrePais || '—' }}</td>
              <td>
                <span *ngIf="artista.spotifyId" class="badge badge-green">{{ artista.spotifyId }}</span>
                <span *ngIf="!artista.spotifyId" class="text-muted">—</span>
              </td>
              <td>
                <span *ngIf="artista.youtubeChannelId" class="badge badge-red">{{ artista.youtubeChannelId }}</span>
                <span *ngIf="!artista.youtubeChannelId" class="text-muted">—</span>
              </td>
              <td>
                <div style="display:flex; gap:4px">
                  <button class="btn-icon" title="Editar" (click)="abrirModal(artista)">
                    <span class="material-icons" style="font-size:18px; color: var(--info)">edit</span>
                  </button>
                  <button class="btn-icon" title="Eliminar" (click)="confirmarEliminar(artista)">
                    <span class="material-icons" style="font-size:18px; color: var(--danger)">delete</span>
                  </button>
                </div>
              </td>
            </tr>
            <tr *ngIf="artistas.length === 0">
              <td colspan="6">
                <div class="empty-state">
                  <span class="material-icons">person_off</span>
                  <h3>Sin artistas</h3>
                  <p>Agrega el primer artista con el botón de arriba</p>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal crear/editar -->
    <div class="modal-overlay" *ngIf="showModal" (click)="cerrarModal($event)">
      <div class="modal">
        <div class="modal-header">
          <h3>{{ editando ? 'Editar artista' : 'Nuevo artista' }}</h3>
          <button class="btn-icon" (click)="showModal = false">
            <span class="material-icons">close</span>
          </button>
        </div>

        <div class="form-group">
          <label>Nombre del artista *</label>
          <input type="text" [(ngModel)]="form.nombreArtista" placeholder="Ej: Bad Bunny" />
        </div>

        <div class="form-group">
          <label>País de origen</label>
          <select [(ngModel)]="selectedPaisId">
            <option value="">— Sin especificar —</option>
            <option *ngFor="let p of paises" [value]="p.idPais">{{ p.nombrePais }}</option>
          </select>
        </div>

        <div class="form-group">
          <label>Spotify ID</label>
          <input type="text" [(ngModel)]="form.spotifyId" placeholder="Ej: 4q3ewBCX7sLwd24euuV69X" />
        </div>

        <div class="form-group">
          <label>YouTube Channel ID</label>
          <input type="text" [(ngModel)]="form.youtubeChannelId" placeholder="Ej: UCq..." />
        </div>

        <div class="modal-footer">
          <button class="btn btn-secondary" (click)="showModal = false">Cancelar</button>
          <button class="btn btn-primary" (click)="guardar()" [disabled]="saving || !form.nombreArtista">
            <div *ngIf="saving" class="spinner" style="width:14px;height:14px;border-width:2px"></div>
            {{ saving ? 'Guardando...' : (editando ? 'Actualizar' : 'Crear') }}
          </button>
        </div>
      </div>
    </div>

    <!-- Confirm delete -->
    <div class="modal-overlay" *ngIf="showDeleteConfirm" (click)="showDeleteConfirm = false">
      <div class="modal" style="max-width:400px" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h3>Confirmar eliminación</h3>
        </div>
        <p style="margin-bottom:8px">¿Eliminar al artista <strong>{{ artistaAEliminar?.nombreArtista }}</strong>?</p>
        <p class="text-muted" style="font-size:12px">Esta acción no se puede deshacer.</p>
        <div class="modal-footer">
          <button class="btn btn-secondary" (click)="showDeleteConfirm = false">Cancelar</button>
          <button class="btn btn-danger" (click)="eliminar()">Eliminar</button>
        </div>
      </div>
    </div>
  `
})
export class ArtistasComponent implements OnInit {
  artistas: Artista[] = [];
  paises: Pais[] = [];
  loading = true;
  saving = false;
  showModal = false;
  showDeleteConfirm = false;
  editando = false;
  searchQuery = '';
  message = '';
  isError = false;

  form: Artista = { nombreArtista: '' };
  selectedPaisId: number | string = '';
  artistaAEliminar: Artista | null = null;

  constructor(
    private artistaService: ArtistaService,
    private catalogoService: CatalogoService
  ) {}

  ngOnInit(): void {
    this.cargarArtistas();
    this.catalogoService.getPaises().subscribe(p => this.paises = p);
  }

  cargarArtistas(): void {
    this.loading = true;
    this.artistaService.getAll().subscribe({
      next: (data) => { this.artistas = data; this.loading = false; },
      error: () => { this.mostrarMensaje('Error al cargar artistas', true); this.loading = false; }
    });
  }

  onSearch(): void {
    if (this.searchQuery.trim().length >= 2) {
      this.artistaService.buscarPorNombre(this.searchQuery).subscribe({
        next: (data) => this.artistas = data,
        error: () => {}
      });
    } else if (this.searchQuery.trim() === '') {
      this.cargarArtistas();
    }
  }

  clearSearch(): void {
    this.searchQuery = '';
    this.cargarArtistas();
  }

  abrirModal(artista?: Artista): void {
    this.editando = !!artista;
    this.form = artista ? { ...artista } : { nombreArtista: '' };
    this.selectedPaisId = artista?.paisOrigen?.idPais ?? '';
    this.showModal = true;
  }

  cerrarModal(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('modal-overlay')) {
      this.showModal = false;
    }
  }

  guardar(): void {
    if (!this.form.nombreArtista) return;
    this.saving = true;

    const payload: Artista = {
      ...this.form,
      paisOrigen: this.selectedPaisId
        ? this.paises.find(p => p.idPais === Number(this.selectedPaisId))
        : undefined
    };

    const op = this.editando && this.form.idArtista
      ? this.artistaService.update(this.form.idArtista, payload)
      : this.artistaService.create(payload);

    op.subscribe({
      next: () => {
        this.showModal = false;
        this.saving = false;
        this.mostrarMensaje(this.editando ? 'Artista actualizado' : 'Artista creado exitosamente');
        this.cargarArtistas();
      },
      error: (err) => {
        this.saving = false;
        this.mostrarMensaje(err.userMessage || 'Error al guardar', true);
      }
    });
  }

  confirmarEliminar(artista: Artista): void {
    this.artistaAEliminar = artista;
    this.showDeleteConfirm = true;
  }

  eliminar(): void {
    if (!this.artistaAEliminar?.idArtista) return;
    this.artistaService.delete(this.artistaAEliminar.idArtista).subscribe({
      next: () => {
        this.showDeleteConfirm = false;
        this.mostrarMensaje('Artista eliminado');
        this.cargarArtistas();
      },
      error: (err) => {
        this.showDeleteConfirm = false;
        this.mostrarMensaje(err.userMessage || 'Error al eliminar', true);
      }
    });
  }

  mostrarMensaje(msg: string, error = false): void {
    this.message = msg;
    this.isError = error;
    setTimeout(() => this.message = '', 4000);
  }
}
