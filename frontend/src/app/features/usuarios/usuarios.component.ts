import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsuarioService } from '../../core/services/usuario.service';
import { Usuario } from '../../core/models/models';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div>
      <div class="page-header">
        <div class="page-title">
          <h2>Usuarios</h2>
          <p>Gestión de usuarios del sistema</p>
        </div>
        <button class="btn btn-primary" (click)="abrirModal()">
          <span class="material-icons" style="font-size:18px">add</span>
          Nuevo usuario
        </button>
      </div>

      <div *ngIf="message" class="alert" [class.alert-success]="!isError" [class.alert-error]="isError"
           style="margin-bottom:16px">
        <span class="material-icons" style="font-size:18px">{{ isError ? 'error' : 'check_circle' }}</span>
        {{ message }}
      </div>

      <div *ngIf="loading" class="loading-container">
        <div class="spinner"></div>
        <span>Cargando usuarios...</span>
      </div>

      <div *ngIf="!loading" class="table-container">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Usuario</th>
              <th>Nombre completo</th>
              <th>Email</th>
              <th>Registro</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let u of usuarios">
              <td class="text-muted">{{ u.idUsuario }}</td>
              <td>
                <div style="display:flex;align-items:center;gap:10px">
                  <div class="avatar">{{ u.nombreUsuario.charAt(0).toUpperCase() }}</div>
                  <strong>{{ u.nombreUsuario }}</strong>
                </div>
              </td>
              <td>{{ u.nombre }} {{ u.apellidoP || '' }} {{ u.apellidoM || '' }}</td>
              <td>{{ u.email || '—' }}</td>
              <td>{{ u.fechaRegistro ? (u.fechaRegistro | date:'dd/MM/yyyy') : '—' }}</td>
              <td>
                <div style="display:flex;gap:4px">
                  <button class="btn-icon" (click)="abrirModal(u)">
                    <span class="material-icons" style="font-size:18px;color:var(--info)">edit</span>
                  </button>
                  <button class="btn-icon" (click)="confirmarEliminar(u)">
                    <span class="material-icons" style="font-size:18px;color:var(--danger)">delete</span>
                  </button>
                </div>
              </td>
            </tr>
            <tr *ngIf="usuarios.length === 0">
              <td colspan="6">
                <div class="empty-state">
                  <span class="material-icons">group_off</span>
                  <h3>Sin usuarios</h3>
                  <p>Registra el primer usuario</p>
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
          <h3>{{ editando ? 'Editar usuario' : 'Nuevo usuario' }}</h3>
          <button class="btn-icon" (click)="showModal = false">
            <span class="material-icons">close</span>
          </button>
        </div>

        <div class="form-group">
          <label>Nombre *</label>
          <input type="text" [(ngModel)]="form.nombre" placeholder="Nombre" />
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
          <div class="form-group">
            <label>Apellido paterno</label>
            <input type="text" [(ngModel)]="form.apellidoP" placeholder="Apellido P" />
          </div>
          <div class="form-group">
            <label>Apellido materno</label>
            <input type="text" [(ngModel)]="form.apellidoM" placeholder="Apellido M" />
          </div>
        </div>

        <div class="form-group">
          <label>Nombre de usuario *</label>
          <input type="text" [(ngModel)]="form.nombreUsuario" placeholder="username" />
        </div>

        <div class="form-group">
          <label>Email</label>
          <input type="email" [(ngModel)]="form.email" placeholder="correo@ejemplo.com" />
        </div>

        <div class="form-group" *ngIf="!editando">
          <label>Contraseña</label>
          <input type="password" [(ngModel)]="form.passwordHash" placeholder="Contraseña" />
        </div>

        <div class="modal-footer">
          <button class="btn btn-secondary" (click)="showModal = false">Cancelar</button>
          <button class="btn btn-primary" (click)="guardar()"
                  [disabled]="saving || !form.nombre || !form.nombreUsuario">
            {{ saving ? 'Guardando...' : (editando ? 'Actualizar' : 'Crear') }}
          </button>
        </div>
      </div>
    </div>

    <!-- Confirm delete -->
    <div class="modal-overlay" *ngIf="showDeleteConfirm">
      <div class="modal" style="max-width:400px">
        <div class="modal-header"><h3>Confirmar eliminación</h3></div>
        <p>¿Eliminar al usuario <strong>{{ usuarioAEliminar?.nombreUsuario }}</strong>?</p>
        <div class="modal-footer">
          <button class="btn btn-secondary" (click)="showDeleteConfirm = false">Cancelar</button>
          <button class="btn btn-danger" (click)="eliminar()">Eliminar</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .avatar {
      width: 32px; height: 32px;
      background: rgba(29,185,84,0.2);
      color: var(--primary);
      border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      font-weight: 700; font-size: 13px;
    }
  `]
})
export class UsuariosComponent implements OnInit {
  usuarios: Usuario[] = [];
  loading = true;
  saving = false;
  showModal = false;
  showDeleteConfirm = false;
  editando = false;
  message = '';
  isError = false;
  form: Usuario = { nombre: '', nombreUsuario: '' };
  usuarioAEliminar: Usuario | null = null;

  constructor(private usuarioService: UsuarioService) {}

  ngOnInit(): void { this.cargar(); }

  cargar(): void {
    this.loading = true;
    this.usuarioService.getAll().subscribe({
      next: d => { this.usuarios = d; this.loading = false; },
      error: () => { this.mostrarMensaje('Error al cargar', true); this.loading = false; }
    });
  }

  abrirModal(u?: Usuario): void {
    this.editando = !!u;
    this.form = u ? { ...u } : { nombre: '', nombreUsuario: '' };
    this.showModal = true;
  }

  cerrarOverlay(e: MouseEvent): void {
    if ((e.target as HTMLElement).classList.contains('modal-overlay')) this.showModal = false;
  }

  guardar(): void {
    this.saving = true;
    const op = this.editando && this.form.idUsuario
      ? this.usuarioService.update(this.form.idUsuario, this.form)
      : this.usuarioService.create(this.form);

    op.subscribe({
      next: () => { this.showModal = false; this.saving = false; this.mostrarMensaje(this.editando ? 'Usuario actualizado' : 'Usuario creado'); this.cargar(); },
      error: err => { this.saving = false; this.mostrarMensaje(err.userMessage || 'Error', true); }
    });
  }

  confirmarEliminar(u: Usuario): void { this.usuarioAEliminar = u; this.showDeleteConfirm = true; }

  eliminar(): void {
    if (!this.usuarioAEliminar?.idUsuario) return;
    this.usuarioService.delete(this.usuarioAEliminar.idUsuario).subscribe({
      next: () => { this.showDeleteConfirm = false; this.mostrarMensaje('Usuario eliminado'); this.cargar(); },
      error: err => { this.showDeleteConfirm = false; this.mostrarMensaje(err.userMessage || 'Error', true); }
    });
  }

  mostrarMensaje(msg: string, error = false): void {
    this.message = msg; this.isError = error;
    setTimeout(() => this.message = '', 4000);
  }
}
