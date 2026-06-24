import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Playlist } from '../models/models';

@Injectable({ providedIn: 'root' })
export class PlaylistService {
  private url = `${environment.apiUrl}/playlists`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Playlist[]> {
    return this.http.get<Playlist[]>(this.url);
  }

  getById(id: number): Observable<Playlist> {
    return this.http.get<Playlist>(`${this.url}/${id}`);
  }

  getByUsuario(idUsuario: number): Observable<Playlist[]> {
    return this.http.get<Playlist[]>(`${this.url}/usuario/${idUsuario}`);
  }

  create(playlist: Playlist): Observable<Playlist> {
    return this.http.post<Playlist>(this.url, playlist);
  }

  update(id: number, playlist: Playlist): Observable<Playlist> {
    return this.http.put<Playlist>(`${this.url}/${id}`, playlist);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
