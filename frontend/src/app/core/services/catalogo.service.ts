import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Pais, Genero } from '../models/models';

@Injectable({ providedIn: 'root' })
export class CatalogoService {
  private baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // Países
  getPaises(): Observable<Pais[]> {
    return this.http.get<Pais[]>(`${this.baseUrl}/paises`);
  }

  getPaisById(id: number): Observable<Pais> {
    return this.http.get<Pais>(`${this.baseUrl}/paises/${id}`);
  }

  createPais(pais: Pais): Observable<Pais> {
    return this.http.post<Pais>(`${this.baseUrl}/paises`, pais);
  }

  deletePais(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/paises/${id}`);
  }

  // Géneros
  getGeneros(): Observable<Genero[]> {
    return this.http.get<Genero[]>(`${this.baseUrl}/generos`);
  }

  getGeneroById(id: number): Observable<Genero> {
    return this.http.get<Genero>(`${this.baseUrl}/generos/${id}`);
  }

  createGenero(genero: Genero): Observable<Genero> {
    return this.http.post<Genero>(`${this.baseUrl}/generos`, genero);
  }

  deleteGenero(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/generos/${id}`);
  }
}
