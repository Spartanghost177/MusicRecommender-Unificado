import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmailService, EmailResponse, EmailEstado } from '../../core/services/email.service';

type TipoCorreo = 'notificacion' | 'bienvenida';

@Component({
  selector: 'app-email',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div>
      <div class="page-header">
        <div class="page-title">
          <h2>Correo electrónico</h2>
          <p>Envío de notificaciones y mensajes de bienvenida a usuarios</p>
        </div>

        <!-- Badge estado -->
        <div class="estado-badge" [class.activo]="estadoServicio?.estado === 'activo'">
          <span class="dot"></span>
          <span>{{ estadoServicio ? 'Servicio activo · ' + estadoServicio.proveedor : 'Verificando...' }}</span>
        </div>
      </div>

      <!-- Tabs -->
      <div class="tabs">
        <button class="tab" [class.active]="tipoActivo === 'notificacion'"
                (click)="tipoActivo = 'notificacion'">
          <span class="material-icons">notifications</span>
          Notificación
        </button>
        <button class="tab" [class.active]="tipoActivo === 'bienvenida'"
                (click)="tipoActivo = 'bienvenida'">
          <span class="material-icons">waving_hand</span>
          Bienvenida
        </button>
      </div>

      <div class="content-grid">
        <!-- Formulario -->
        <div class="card">

          <!-- Tab: Notificación -->
          <div *ngIf="tipoActivo === 'notificacion'">
            <h3 style="margin-bottom:6px">Correo de notificación</h3>
            <p style="font-size:13px;color:var(--text-muted);margin-bottom:24px">
              Envía un mensaje personalizado a cualquier destinatario.
            </p>

            <div class="form-group">
              <label>Destinatario *</label>
              <input type="email" [(ngModel)]="formNotif.destinatario"
                     placeholder="correo@ejemplo.com" />
            </div>

            <div class="form-group">
              <label>Asunto *</label>
              <input type="text" [(ngModel)]="formNotif.asunto"
                     placeholder="Ej: Nueva recomendación musical" />
            </div>

            <div class="form-group">
              <label>Cuerpo del mensaje</label>
              <textarea [(ngModel)]="formNotif.cuerpo" rows="6"
                        placeholder="Escribe el contenido del correo..."></textarea>
              <span class="text-muted" style="font-size:11px;text-align:right">
                {{ formNotif.cuerpo.length }} caracteres
              </span>
            </div>

            <div style="display:flex;gap:10px">
              <button class="btn btn-secondary" (click)="limpiarNotif()">
                <span class="material-icons" style="font-size:16px">clear</span>
                Limpiar
              </button>
              <button class="btn btn-primary" (click)="enviarNotificacion()"
                      [disabled]="enviando || !formNotif.destinatario || !formNotif.asunto">
                <div *ngIf="enviando" class="spinner" style="width:14px;height:14px;border-width:2px"></div>
                <span class="material-icons" *ngIf="!enviando" style="font-size:16px">send</span>
                {{ enviando ? 'Enviando...' : 'Enviar correo' }}
              </button>
            </div>
          </div>

          <!-- Tab: Bienvenida -->
          <div *ngIf="tipoActivo === 'bienvenida'">
            <h3 style="margin-bottom:6px">Correo de bienvenida</h3>
            <p style="font-size:13px;color:var(--text-muted);margin-bottom:24px">
              Envía el mensaje de bienvenida estándar a un usuario recién registrado.
            </p>

            <div class="alert alert-info" style="margin-bottom:20px">
              <span class="material-icons" style="font-size:16px">info</span>
              El correo incluye el mensaje estándar: <em>"Tu cuenta ha sido creada exitosamente en Music Recommender."</em>
            </div>

            <div class="form-group">
              <label>Correo del usuario *</label>
              <input type="email" [(ngModel)]="formBienvenida.destinatario"
                     placeholder="usuario@ejemplo.com" />
            </div>

            <div class="form-group">
              <label>Nombre del usuario *</label>
              <input type="text" [(ngModel)]="formBienvenida.nombre"
                     placeholder="Ej: Carlos López" />
            </div>

            <!-- Preview -->
            <div class="preview-box" *ngIf="formBienvenida.nombre">
              <div class="preview-label">Vista previa del mensaje</div>
              <div class="preview-content">
                <strong>Asunto:</strong> Bienvenido a Music Recommender<br><br>
                Hola <strong>{{ formBienvenida.nombre }}</strong>,<br><br>
                Tu cuenta ha sido creada exitosamente en Music Recommender.<br><br>
                ¡Disfruta la música!
              </div>
            </div>

            <button class="btn btn-primary" style="margin-top:16px" (click)="enviarBienvenida()"
                    [disabled]="enviando || !formBienvenida.destinatario || !formBienvenida.nombre">
              <div *ngIf="enviando" class="spinner" style="width:14px;height:14px;border-width:2px"></div>
              <span class="material-icons" *ngIf="!enviando" style="font-size:16px">waving_hand</span>
              {{ enviando ? 'Enviando...' : 'Enviar bienvenida' }}
            </button>
          </div>
        </div>

        <!-- Panel lateral: historial + info endpoints -->
        <div class="side-panel">

          <!-- Resultado del último envío -->
          <div class="card resultado-card" *ngIf="ultimoResultado">
            <div class="resultado-header" [class.exito]="ultimoResultado.exito" [class.error]="!ultimoResultado.exito">
              <span class="material-icons">{{ ultimoResultado.exito ? 'check_circle' : 'error' }}</span>
              <strong>{{ ultimoResultado.exito ? 'Enviado' : 'Error' }}</strong>
            </div>
            <div class="resultado-body">
              <p>{{ ultimoResultado.mensaje }}</p>
              <div class="resultado-meta" *ngIf="ultimoResultado.destinatario">
                <span class="material-icons" style="font-size:14px">email</span>
                {{ ultimoResultado.destinatario }}
              </div>
            </div>
          </div>

          <!-- Info de endpoints -->
          <div class="card">
            <h3 style="margin-bottom:16px;font-size:14px">
              <span class="material-icons" style="color:var(--primary);vertical-align:middle;margin-right:6px;font-size:18px">api</span>
              Endpoints disponibles
            </h3>
            <div class="endpoint-list">
              <div class="endpoint-item" *ngFor="let ep of endpoints">
                <span class="method-badge" [class]="'method-' + ep.method.toLowerCase()">
                  {{ ep.method }}
                </span>
                <div class="ep-info">
                  <code>{{ ep.path }}</code>
                  <span>{{ ep.desc }}</span>
                </div>
              </div>
            </div>

            <a href="http://localhost:8080/swagger-ui.html#/Correo" target="_blank"
               class="btn btn-secondary w-full" style="margin-top:16px;justify-content:center;font-size:12px">
              <span class="material-icons" style="font-size:16px">open_in_new</span>
              Probar en Swagger UI
            </a>
          </div>

          <!-- Historial -->
          <div class="card" *ngIf="historial.length > 0">
            <h3 style="margin-bottom:16px;font-size:14px">
              <span class="material-icons" style="color:var(--text-muted);vertical-align:middle;margin-right:6px;font-size:18px">history</span>
              Historial de envíos
            </h3>
            <div class="historial-list">
              <div class="historial-item" *ngFor="let h of historial">
                <span class="material-icons" [style.color]="h.exito ? 'var(--primary)' : 'var(--danger)'" style="font-size:16px">
                  {{ h.exito ? 'check_circle' : 'error' }}
                </span>
                <div class="h-info">
                  <span class="h-dest">{{ h.destinatario }}</span>
                  <span class="h-tipo">{{ h.tipo }}</span>
                </div>
                <span class="h-hora">{{ h.hora }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .tabs {
      display: flex;
      gap: 4px;
      margin-bottom: 24px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 4px;
      width: fit-content;
    }

    .tab {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 8px 18px;
      border: none;
      border-radius: 6px;
      background: transparent;
      color: var(--text-secondary);
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: all var(--transition);
      .material-icons { font-size: 18px; }
      &.active {
        background: var(--primary);
        color: #000;
      }
      &:hover:not(.active) { background: var(--bg-hover); color: var(--text-primary); }
    }

    .content-grid {
      display: grid;
      grid-template-columns: 1fr 340px;
      gap: 24px;
      align-items: start;
    }

    .side-panel { display: flex; flex-direction: column; gap: 16px; }

    .estado-badge {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 14px;
      border-radius: 20px;
      font-size: 12px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      color: var(--text-muted);

      .dot {
        width: 8px; height: 8px;
        border-radius: 50%;
        background: var(--text-muted);
      }

      &.activo {
        border-color: rgba(29,185,84,0.4);
        color: var(--primary);
        .dot { background: var(--primary); box-shadow: 0 0 6px var(--primary); }
      }
    }

    .preview-box {
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      overflow: hidden;
      margin-top: 4px;
    }

    .preview-label {
      background: var(--bg-hover);
      padding: 6px 14px;
      font-size: 11px;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .preview-content {
      padding: 14px;
      font-size: 13px;
      color: var(--text-secondary);
      line-height: 1.7;
    }

    .resultado-card { padding: 0; overflow: hidden; }

    .resultado-header {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 16px;
      font-size: 14px;
      &.exito { background: rgba(29,185,84,0.15); color: var(--primary); }
      &.error  { background: rgba(231,76,60,0.15); color: var(--danger); }
      .material-icons { font-size: 18px; }
    }

    .resultado-body {
      padding: 12px 16px;
      p { font-size: 13px; color: var(--text-secondary); margin-bottom: 8px; }
    }

    .resultado-meta {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      color: var(--text-muted);
    }

    .endpoint-list { display: flex; flex-direction: column; gap: 10px; }

    .endpoint-item {
      display: flex;
      align-items: flex-start;
      gap: 10px;
    }

    .method-badge {
      padding: 2px 8px;
      border-radius: 4px;
      font-size: 10px;
      font-weight: 700;
      white-space: nowrap;
      &.method-post { background: rgba(29,185,84,0.2); color: var(--primary); }
      &.method-get  { background: rgba(52,152,219,0.2); color: var(--info); }
    }

    .ep-info {
      display: flex; flex-direction: column; gap: 2px;
      code { font-size: 11px; color: var(--text-primary); }
      span { font-size: 11px; color: var(--text-muted); }
    }

    .historial-list { display: flex; flex-direction: column; gap: 8px; }

    .historial-item {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 0;
      border-bottom: 1px solid var(--border);
      &:last-child { border: none; }
    }

    .h-info { flex: 1; display: flex; flex-direction: column; gap: 2px; }
    .h-dest { font-size: 12px; color: var(--text-primary); }
    .h-tipo { font-size: 11px; color: var(--text-muted); text-transform: capitalize; }
    .h-hora { font-size: 11px; color: var(--text-muted); white-space: nowrap; }

    @media (max-width: 800px) {
      .content-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class EmailComponent implements OnInit {
  tipoActivo: TipoCorreo = 'notificacion';
  enviando = false;
  estadoServicio: EmailEstado | null = null;
  ultimoResultado: EmailResponse | null = null;

  formNotif = { destinatario: '', asunto: '', cuerpo: '' };
  formBienvenida = { destinatario: '', nombre: '' };

  historial: Array<{ exito: boolean; destinatario: string; tipo: string; hora: string }> = [];

  endpoints = [
    { method: 'POST', path: '/api/email/notificacion', desc: 'Correo personalizado' },
    { method: 'POST', path: '/api/email/bienvenida',   desc: 'Mensaje de bienvenida' },
    { method: 'GET',  path: '/api/email/estado',        desc: 'Estado del servicio' },
  ];

  constructor(private emailService: EmailService) {}

  ngOnInit(): void {
    this.emailService.verificarEstado().subscribe({
      next: e => this.estadoServicio = e,
      error: () => {}
    });
  }

  enviarNotificacion(): void {
    this.enviando = true;
    this.emailService.enviarNotificacion(this.formNotif).subscribe({
      next: res => {
        this.ultimoResultado = res;
        this.agregarHistorial(res, 'notificación');
        if (res.exito) this.limpiarNotif();
        this.enviando = false;
      },
      error: err => {
        this.ultimoResultado = { exito: false, mensaje: err.userMessage || 'Error al enviar', destinatario: this.formNotif.destinatario };
        this.enviando = false;
      }
    });
  }

  enviarBienvenida(): void {
    this.enviando = true;
    this.emailService.enviarBienvenida(this.formBienvenida).subscribe({
      next: res => {
        this.ultimoResultado = res;
        this.agregarHistorial(res, 'bienvenida');
        this.enviando = false;
      },
      error: err => {
        this.ultimoResultado = { exito: false, mensaje: err.userMessage || 'Error al enviar', destinatario: this.formBienvenida.destinatario };
        this.enviando = false;
      }
    });
  }

  limpiarNotif(): void {
    this.formNotif = { destinatario: '', asunto: '', cuerpo: '' };
  }

  private agregarHistorial(res: EmailResponse, tipo: string): void {
    const ahora = new Date();
    const hora = ahora.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
    this.historial.unshift({ exito: res.exito, destinatario: res.destinatario, tipo, hora });
    if (this.historial.length > 10) this.historial.pop();
  }
}
