import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface EmailRequest {
  destinatario: string;
  asunto: string;
  cuerpo: string;
}

export interface BienvenidaRequest {
  destinatario: string;
  nombre: string;
}

export interface EmailResponse {
  exito: boolean;
  mensaje: string;
  destinatario: string;
}

export interface EmailEstado {
  servicio: string;
  proveedor: string;
  estado: string;
  endpointsDisponibles: string[];
}

@Injectable({ providedIn: 'root' })
export class EmailService {
  private url = `${environment.apiUrl}/email`;

  constructor(private http: HttpClient) {}

  /** Envía un correo de notificación genérico */
  enviarNotificacion(request: EmailRequest): Observable<EmailResponse> {
    return this.http.post<EmailResponse>(`${this.url}/notificacion`, request);
  }

  /** Envía el correo de bienvenida estándar */
  enviarBienvenida(request: BienvenidaRequest): Observable<EmailResponse> {
    return this.http.post<EmailResponse>(`${this.url}/bienvenida`, request);
  }

  /** Verifica el estado del servicio de correo */
  verificarEstado(): Observable<EmailEstado> {
    return this.http.get<EmailEstado>(`${this.url}/estado`);
  }
}
