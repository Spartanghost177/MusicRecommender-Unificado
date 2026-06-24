# Music Recommender — Proyecto unificado

Este repositorio une las dos mitades de la aplicación:

- **`backend/`** — API REST en Spring Boot (Java 17 + Maven). Incluye todos los
  módulos del sistema (artistas, canciones, playlists, usuarios, catálogo) y
  el módulo de **correo electrónico** (`EmailController`, `EmailService`,
  DTOs de bienvenida/notificación) conectado a Gmail vía SMTP.
- **`frontend/`** — SPA en Angular 17 (standalone components). Incluye la
  pantalla **Correo** (`/email`) que consume exactamente los mismos endpoints
  que expone el backend (`/api/email/notificacion`, `/api/email/bienvenida`,
  `/api/email/estado`), además del resto de pantallas (artistas, canciones,
  playlists, usuarios, catálogo).

Antes de unirlos verifiqué que ambos lados coincidieran: las rutas, los
nombres de campos del JSON y los DTOs del backend calzan con lo que el
servicio y el componente Angular de `email` esperan, así que no hizo falta
modificar lógica, solo juntar ambos proyectos en un solo repo con su propia
estructura de carpetas.

## Estructura

```
MusicRecommender-Unificado/
├── backend/      # Spring Boot (puerto 8080)
└── frontend/     # Angular (puerto 4200 en desarrollo)
```

## Cómo correrlo

### 1. Backend

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

Queda escuchando en `http://localhost:8080`. Swagger UI disponible en
`http://localhost:8080/swagger-ui.html`.

> ⚠️ **Importante sobre `application.properties`:** el archivo trae
> credenciales reales (contraseña de la base de datos en Supabase y una
> contraseña de aplicación de Gmail). Antes de subir este repo a GitHub o
> compartirlo, te recomiendo moverlas a variables de entorno
> (`${DB_PASSWORD}`, `${MAIL_PASSWORD}`, etc.) y rotar esas credenciales,
> porque tal como están quedarían expuestas públicamente.

### 2. Frontend

```bash
cd frontend
npm install
npm start
```

Queda en `http://localhost:4200` y apunta a `http://localhost:8080/api`
(configurado en `frontend/src/environments/environment.ts`).

## Notas de la unión

- El CORS del backend (`AppConfig.java`) ya permite peticiones desde
  cualquier origen a `/api/**`, así que el frontend en `localhost:4200`
  puede llamar al backend en `localhost:8080` sin configuración adicional.
- Se eliminó la carpeta `target/` (binarios compilados de Maven) y los
  repositorios `.git` que venían dentro de cada proyecto original, para que
  el repo unificado quede limpio y listo para un solo `git init`.
- Si vas a desplegar con Docker, el `Dockerfile` ya incluido en `backend/`
  compila y empaqueta el `.jar`; puedes añadir un segundo `Dockerfile` en
  `frontend/` (o un `docker-compose.yml` en la raíz) si quieres levantar
  ambos servicios juntos.
