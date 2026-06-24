import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CatalogoService } from '../../core/services/catalogo.service';
import { Pais, Genero } from '../../core/models/models';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div>
      <div class="page-header">
        <div class="page-title">
          <h2>Catálogo</h2>
          <p>Países y géneros musicales de referencia</p>
        </div>
      </div>

      <div *ngIf="message" class="alert" [class.alert-success]="!isError" [class.alert-error]="isError"
           style="margin-bottom:16px">
        <span class="material-icons" style="font-size:18px">{{ isError ? 'error' : 'check_circle' }}</span>
        {{ message }}
      </div>

      <div class="catalog-grid">
        <!-- Países -->
        <div class="card">
          <div class="card-header">
            <div>
              <h3><span class="material-icons" style="color:var(--info);vertical-align:middle;margin-right:6px">public</span>Países</h3>
              <p style="font-size:12px;color:var(--text-muted);margin-top:4px">{{ paises.length }} registros</p>
            </div>
            <button class="btn btn-primary" style="font-size:12px;padding:6px 12px"
                    (click)="abrirModalPais()">
              <span class="material-icons" style="font-size:14px">add</span> Agregar
            </button>
          </div>

          <div *ngIf="loadingPaises" class="loading-container" style="padding:30px">
            <div class="spinner"></div>
          </div>

          <div *ngIf="!loadingPaises" class="catalog-list">
            <div *ngFor="let p of paises" class="catalog-item">
              <span>{{ p.nombrePais }}</span>
              <button class="btn-icon" (click)="eliminarPais(p)">
                <span class="material-icons" style="font-size:16px;color:var(--danger)">delete</span>
              </button>
            </div>
            <div *ngIf="paises.length === 0" class="empty-state" style="padding:30px">
              <span class="material-icons" style="font-size:40px">public_off</span>
              <p>Sin países</p>
            </div>
          </div>
        </div>

        <!-- Géneros -->
        <div class="card">
          <div class="card-header">
            <div>
              <h3><span class="material-icons" style="color:var(--primary);vertical-align:middle;margin-right:6px">library_music</span>Géneros musicales</h3>
              <p style="font-size:12px;color:var(--text-muted);margin-top:4px">{{ generos.length }} registros</p>
            </div>
            <button class="btn btn-primary" style="font-size:12px;padding:6px 12px"
                    (click)="abrirModalGenero()">
              <span class="material-icons" style="font-size:14px">add</span> Agregar
            </button>
          </div>

          <div *ngIf="loadingGeneros" class="loading-container" style="padding:30px">
            <div class="spinner"></div>
          </div>

          <div *ngIf="!loadingGeneros" class="catalog-list">
            <div *ngFor="let g of generos" class="catalog-item">
              <span>{{ g.nombreGenero }}</span>
              <button class="btn-icon" (click)="eliminarGenero(g)">
                <span class="material-icons" style="font-size:16px;color:var(--danger)">delete</span>
              </button>
            </div>
            <div *ngIf="generos.length === 0" class="empty-state" style="padding:30px">
              <span class="material-icons" style="font-size:40px">music_off</span>
              <p>Sin géneros</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal País -->
    <div class="modal-overlay" *ngIf="showModalPais" (click)="cerrarOverlay($event, 'pais')">
      <div class="modal" style="max-width:380px">
        <div class="modal-header">
          <h3>Nuevo país</h3>
          <button class="btn-icon" (click)="showModalPais = false">
            <span class="material-icons">close</span>
          </button>
        </div>
        <div class="form-group">
          <label>Nombre del país *</label>
          <input type="text" [(ngModel)]="nuevoPais.nombrePais" placeholder="Ej: México" (keyup.enter)="guardarPais()" />
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" (click)="showModalPais = false">Cancelar</button>
          <button class="btn btn-primary" (click)="guardarPais()" [disabled]="!nuevoPais.nombrePais">Crear</button>
        </div>
      </div>
    </div>

    <!-- Modal Género -->
    <div class="modal-overlay" *ngIf="showModalGenero" (click)="cerrarOverlay($event, 'genero')">
      <div class="modal" style="max-width:380px">
        <div class="modal-header">
          <h3>Nuevo género musical</h3>
          <button class="btn-icon" (click)="showModalGenero = false">
            <span class="material-icons">close</span>
          </button>
        </div>
        <div class="form-group">
          <label>Nombre del género *</label>
          <input type="text" [(ngModel)]="nuevoGenero.nombreGenero" placeholder="Ej: Rock, Pop, Jazz" (keyup.enter)="guardarGenero()" />
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" (click)="showModalGenero = false">Cancelar</button>
          <button class="btn btn-primary" (click)="guardarGenero()" [disabled]="!nuevoGenero.nombreGenero">Crear</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .catalog-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
    }
    .card-header {
      display: flex; align-items: flex-start; justify-content: space-between;
      margin-bottom: 20px;
    }
    .catalog-list {
      display: flex; flex-direction: column; gap: 4px;
      max-height: 480px; overflow-y: auto;
    }
    .catalog-item {
      display: flex; align-items: center; justify-content: space-between;
      padding: 10px 12px;
      border-radius: var(--radius);
      font-size: 14px;
      color: var(--text-primary);
      transition: background var(--transition);
      &:hover { background: var(--bg-hover); }
    }
    @media (max-width: 700px) {
      .catalog-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class CatalogoComponent implements OnInit {
  paises: Pais[] = [];
  generos: Genero[] = [];
  loadingPaises = true;
  loadingGeneros = true;
  showModalPais = false;
  showModalGenero = false;
  nuevoPais: Pais = { nombrePais: '' };
  nuevoGenero: Genero = { nombreGenero: '' };
  message = '';
  isError = false;

  constructor(private catalogoService: CatalogoService) {}

  ngOnInit(): void {
    this.cargarPaises();
    this.cargarGeneros();
  }

  cargarPaises(): void {
    this.loadingPaises = true;
    this.catalogoService.getPaises().subscribe({
      next: d => { this.paises = d; this.loadingPaises = false; },
      error: () => this.loadingPaises = false
    });
  }

  cargarGeneros(): void {
    this.loadingGeneros = true;
    this.catalogoService.getGeneros().subscribe({
      next: d => { this.generos = d; this.loadingGeneros = false; },
      error: () => this.loadingGeneros = false
    });
  }

  abrirModalPais(): void { this.nuevoPais = { nombrePais: '' }; this.showModalPais = true; }
  abrirModalGenero(): void { this.nuevoGenero = { nombreGenero: '' }; this.showModalGenero = true; }

  guardarPais(): void {
    if (!this.nuevoPais.nombrePais) return;
    this.catalogoService.createPais(this.nuevoPais).subscribe({
      next: () => { this.showModalPais = false; this.mostrarMensaje('País creado'); this.cargarPaises(); },
      error: err => this.mostrarMensaje(err.userMessage || 'Error', true)
    });
  }

  guardarGenero(): void {
    if (!this.nuevoGenero.nombreGenero) return;
    this.catalogoService.createGenero(this.nuevoGenero).subscribe({
      next: () => { this.showModalGenero = false; this.mostrarMensaje('Género creado'); this.cargarGeneros(); },
      error: err => this.mostrarMensaje(err.userMessage || 'Error', true)
    });
  }

  eliminarPais(p: Pais): void {
    if (!p.idPais || !confirm(`¿Eliminar "${p.nombrePais}"?`)) return;
    this.catalogoService.deletePais(p.idPais).subscribe({
      next: () => { this.mostrarMensaje('País eliminado'); this.cargarPaises(); },
      error: err => this.mostrarMensaje(err.userMessage || 'Error al eliminar', true)
    });
  }

  eliminarGenero(g: Genero): void {
    if (!g.idGenero || !confirm(`¿Eliminar "${g.nombreGenero}"?`)) return;
    this.catalogoService.deleteGenero(g.idGenero).subscribe({
      next: () => { this.mostrarMensaje('Género eliminado'); this.cargarGeneros(); },
      error: err => this.mostrarMensaje(err.userMessage || 'Error al eliminar', true)
    });
  }

  cerrarOverlay(e: MouseEvent, tipo: string): void {
    if ((e.target as HTMLElement).classList.contains('modal-overlay')) {
      if (tipo === 'pais') this.showModalPais = false;
      else this.showModalGenero = false;
    }
  }

  mostrarMensaje(msg: string, error = false): void {
    this.message = msg; this.isError = error;
    setTimeout(() => this.message = '', 4000);
  }
}
