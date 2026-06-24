import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const apiInterceptor: HttpInterceptorFn = (req, next) => {
  // Clone request to add headers if needed (e.g., auth token in future)
  const apiReq = req.clone({
    setHeaders: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    }
  });

  return next(apiReq).pipe(
    catchError((error: HttpErrorResponse) => {
      let message = 'Ocurrió un error inesperado';

      if (error.status === 0) {
        message = 'No se puede conectar con el servidor. Verifica que el backend esté corriendo en http://localhost:8080';
      } else if (error.status === 404) {
        message = 'Recurso no encontrado';
      } else if (error.status === 400) {
        message = error.error?.message || 'Datos inválidos en la solicitud';
      } else if (error.status === 500) {
        message = 'Error interno del servidor';
      }

      console.error(`[API Error] ${error.status} - ${message}`, error);
      return throwError(() => ({ ...error, userMessage: message }));
    })
  );
};
