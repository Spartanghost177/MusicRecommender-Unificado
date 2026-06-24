import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Cancion } from '../models/models';

@Injectable({ providedIn: 'root' })
export class CancionService {
  private url = `${environment.apiUrl}/canciones`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Cancion[]> {
    return this.http.get<Cancion[]>(this.url);
  }

  getById(id: number): Observable<Cancion> {
    return this.http.get<Cancion>(`${this.url}/${id}`);
  }

  buscarPorTitulo(titulo: string): Observable<Cancion[]> {
    const params = new HttpParams().set('titulo', titulo);
    return this.http.get<Cancion[]>(`${this.url}/buscar`, { params });
  }

  create(cancion: Cancion): Observable<Cancion> {
    return this.http.post<Cancion>(this.url, cancion);
  }

  update(id: number, cancion: Cancion): Observable<Cancion> {
    return this.http.put<Cancion>(`${this.url}/${id}`, cancion);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  /** Convierte segundos a formato mm:ss */
  static formatDuracion(segundos: number): string {
    const m = Math.floor(segundos / 60);
    const s = segundos % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  }
}
