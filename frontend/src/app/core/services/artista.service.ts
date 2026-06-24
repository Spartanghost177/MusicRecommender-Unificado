import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Artista } from '../models/models';

@Injectable({ providedIn: 'root' })
export class ArtistaService {
  private url = `${environment.apiUrl}/artistas`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Artista[]> {
    return this.http.get<Artista[]>(this.url);
  }

  getById(id: number): Observable<Artista> {
    return this.http.get<Artista>(`${this.url}/${id}`);
  }

  buscarPorNombre(nombre: string): Observable<Artista[]> {
    const params = new HttpParams().set('nombre', nombre);
    return this.http.get<Artista[]>(`${this.url}/buscar`, { params });
  }

  create(artista: Artista): Observable<Artista> {
    return this.http.post<Artista>(this.url, artista);
  }

  update(id: number, artista: Artista): Observable<Artista> {
    return this.http.put<Artista>(`${this.url}/${id}`, artista);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
