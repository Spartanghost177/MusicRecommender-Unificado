# Music Recommender - Frontend Angular

Frontend desarrollado con **Angular 17** (Standalone Components) para el proyecto Music Recommender.

## Stack
- Angular 17 + TypeScript 5.4
- Standalone Components (sin NgModules)
- SCSS global con design system oscuro
- HttpClient con interceptor para el backend
- Lazy loading de rutas

## Estructura del proyecto

```
src/app/
├── core/
│   ├── models/          ← Interfaces TypeScript (matches Java entities)
│   │   └── models.ts    ← Pais, Genero, Artista, Cancion, Usuario, Playlist
│   ├── services/        ← Un servicio por controlador REST
│   │   ├── artista.service.ts
│   │   ├── cancion.service.ts
│   │   ├── playlist.service.ts
│   │   ├── usuario.service.ts
│   │   └── catalogo.service.ts
│   └── interceptors/
│       └── api.interceptor.ts  ← Manejo global de errores HTTP
├── features/            ← Componentes standalone con CRUD completo
│   ├── home/            ← Dashboard con estadísticas
│   ├── artistas/        ← GET, POST, PUT, DELETE + búsqueda por nombre
│   ├── canciones/       ← GET, POST, PUT, DELETE + búsqueda por título
│   ├── playlists/       ← GET, POST, PUT, DELETE
│   ├── usuarios/        ← GET, POST, PUT, DELETE
│   └── catalogo/        ← Países y Géneros
├── app.component.ts     ← Layout con sidebar
├── app.config.ts        ← Bootstrap standalone
└── app.routes.ts        ← Lazy routing
```

## Instalación

```bash
# Instalar dependencias
npm install

# Levantar servidor de desarrollo
ng serve

# Abrir en navegador
# http://localhost:4200
```

## Requisitos previos

El backend Spring Boot debe estar corriendo en:
```
http://localhost:8080
```

## Endpoints consumidos

| Módulo    | Endpoints                                         |
|-----------|---------------------------------------------------|
| Artistas  | GET/POST /api/artistas · PUT/DELETE /api/artistas/{id} · GET /api/artistas/buscar?nombre= |
| Canciones | GET/POST /api/canciones · PUT/DELETE /api/canciones/{id} · GET /api/canciones/buscar?titulo= |
| Playlists | GET/POST /api/playlists · PUT/DELETE /api/playlists/{id} · GET /api/playlists/usuario/{id} |
| Usuarios  | GET/POST /api/usuarios · PUT/DELETE /api/usuarios/{id} |
| Catálogo  | GET/POST/DELETE /api/paises · GET/POST/DELETE /api/generos |

## Cambiar URL del backend (producción)

Editar `src/environments/environment.prod.ts`:
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://tu-dominio.com/api'
};
```

## CORS

Asegúrate de que `AppConfig.java` en el backend permita `http://localhost:4200`:
```java
config.addAllowedOrigin("http://localhost:4200");
```
