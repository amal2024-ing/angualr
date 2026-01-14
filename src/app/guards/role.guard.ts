import { Injectable } from '@angular/core';
import { Router, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate {

  constructor(
    private router: Router,
    private authService: AuthService
  ) { }

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean {
    const currentUser = this.authService.currentUserValue;
    const requiredRole = route.data['role'];

    if (currentUser && requiredRole) {
      // ✅ Vérifier si l'utilisateur a le bon rôle
      if (currentUser.role?.role === requiredRole || currentUser.role?.role === 'ADMIN') {
        return true;
      }
      
      // ❌ Pas le bon rôle - rediriger vers dashboard
      console.warn('❌ Accès refusé - Rôle insuffisant');
      this.router.navigate(['/dashboard']);
      return false;
    }

    // Pas de rôle requis - autoriser
    return true;
  }
}
