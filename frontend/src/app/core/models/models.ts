// ================================================
// Models - matches Java entity fields exactly
// ================================================

export interface Pais {
  idPais?: number;
  nombrePais: string;
}

export interface Genero {
  idGenero?: number;
  nombreGenero: string;
}

export interface Artista {
  idArtista?: number;
  nombreArtista: string;
  paisOrigen?: Pais;
  spotifyId?: string;
  youtubeChannelId?: string;
}

export interface Cancion {
  idCancion?: number;
  titulo: string;
  duracionSegundos: number;
  letra?: string;
  fechaLanzamiento?: string;
  spotifyId?: string;
  youtubeVideoId?: string;
}

export interface Usuario {
  idUsuario?: number;
  nombre: string;
  apellidoP?: string;
  apellidoM?: string;
  nombreUsuario: string;
  email?: string;
  passwordHash?: string;
  fechaRegistro?: string;
}

export interface Playlist {
  idPlaylist?: number;
  nombrePlaylist: string;
  descripcion?: string;
  usuario?: Usuario;
  tipoPlaylist: string;
  plataformaOrigen: string;
  spotifyPlaylistId?: string;
  youtubePlaylistId?: string;
  creadaEn?: string;
}

export interface PerfilMusical {
  idPerfil?: number;
  usuario?: Usuario;
}

export interface ResultadoQuiz {
  idResultado?: number;
  usuario?: Usuario;
}

// API response wrapper (in case backend wraps responses)
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success?: boolean;
}

// Utility types
export type TipoPlaylist = 'personal' | 'publica' | 'recomendada';
export type PlataformaOrigen = 'spotify' | 'youtube' | 'manual';
