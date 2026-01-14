import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Injectable()
export class JwtInterceptor implements HttpInterceptor {
  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    
    // 🔐 NE PAS ajouter le token aux requêtes de login et auth
    if (request.url.includes('/auth/login') || request.url.includes('/auth/')) {
      console.log('🔐 [INTERCEPTOR] Requête d\'authentification - pas de token');
      return next.handle(request).pipe(
        catchError((error: HttpErrorResponse) => {
          if (error.status === 401) {
            this.authService.logout();
            this.router.navigate(['/login']);
          }
          return throwError(() => error);
        })
      );
    }

    // 📚 Les endpoints publics (GET /livres, /users, /emprunts) peuvent avoir le token OPTIONNELLEMENT
    // mais ce n'est pas obligatoire
    const token = this.authService.getToken();
    
    if (token) {
      console.log('✅ [INTERCEPTOR] Token ajouté au header Authorization (Bearer)');
      request = request.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
    } else {
      console.log('⚠️ [INTERCEPTOR] Pas de token disponible');
    }

    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('❌ [INTERCEPTOR] Erreur HTTP:', error.status, error.statusText);
        
        if (error.status === 401) {
          // Token expiré ou invalide
          console.warn('⚠️ [INTERCEPTOR] Token invalide ou expiré (401)');
          this.authService.logout();
          this.router.navigate(['/login']);
        }
        return throwError(() => error);
      })
    );
  }
}
