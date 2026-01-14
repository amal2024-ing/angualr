import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:9090/auth';
  private currentUserSubject: BehaviorSubject<User | null>;
  public currentUser: Observable<User | null>;
  private isLoggedInSubject: BehaviorSubject<boolean>;
  public isLoggedIn: Observable<boolean>;
  private userRoleSubject: BehaviorSubject<string | null>;
  public userRole: Observable<string | null>;

  constructor(private http: HttpClient) {
    this.currentUserSubject = new BehaviorSubject<User | null>(this.getUserFromLocalStorage());
    this.currentUser = this.currentUserSubject.asObservable();
    this.isLoggedInSubject = new BehaviorSubject<boolean>(this.isAuthenticated());
    this.isLoggedIn = this.isLoggedInSubject.asObservable();
    this.userRoleSubject = new BehaviorSubject<string | null>(this.getRoleFromLocalStorage());
    this.userRole = this.userRoleSubject.asObservable();
  }

  public get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  public get isLoggedInValue(): boolean {
    return this.isLoggedInSubject.value;
  }

  public get userRoleValue(): string | null {
    return this.userRoleSubject.value;
  }

  isAdmin(): boolean {
    const role = this.userRoleValue;
    console.log('🔍 isAdmin check - Role:', role, 'Result:', role === 'ADMIN');
    return role === 'ADMIN';
  }

  isLecteur(): boolean {
    const role = this.userRoleValue;
    console.log('🔍 isLecteur check - Role:', role, 'Result:', role === 'LECTEUR');
    return role === 'LECTEUR';
  }

  login(username: string, password: string): Observable<any> {
    console.log('📤 [LOGIN] Tentative avec:', { username, password });
    
    const loginRequest = {
      username: username.trim(),
      password: password.trim()
    };

    return this.http.post<any>(`${this.apiUrl}/login`, loginRequest)
      .pipe(
        tap(response => {
          console.log('✅ [LOGIN] Réponse du backend:', response);
          
          if (response && response.token) {
            // Sauvegarder le token
            localStorage.setItem('token', response.token);
            
            // ✅ Récupérer le rôle depuis le backend
            // Le backend DOIT retourner "role" dans la réponse
            let userRole = response.role;
            
            console.log('🎭 [LOGIN] Rôle reçu du backend:', userRole);
            
            // Fallback si le backend n'envoie pas le rôle
            // (À SUPPRIMER une fois le backend corrigé)
            if (!userRole) {
              console.warn('⚠️ [LOGIN] Rôle manquant! Utilisation de fallback...');
              userRole = 'LECTEUR'; // Default: LECTEUR par sécurité
            }
            
            // Sauvegarder les infos utilisateur
            const userData = {
              username: response.username || username,
              id: response.userId || 1,
              role: { id: 1, role: userRole }
            };
            
            localStorage.setItem('user', JSON.stringify(userData));
            
            // Mettre à jour les BehaviorSubjects
            const user: User = {
              username: userData.username,
              password,
              id: userData.id,
              role: userData.role
            };
            
            this.currentUserSubject.next(user);
            this.userRoleSubject.next(userRole);
            this.isLoggedInSubject.next(true);
            
            console.log('✅ [LOGIN] Succès! Utilisateur:', userData.username, 'Rôle:', userRole);
          }
        }),
        catchError(error => {
          console.error('❌ [LOGIN] Erreur:', error);
          return throwError(() => error);
        })
      );
  }

  logout(): void {
    console.log('🔓 [LOGOUT] Déconnexion');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.currentUserSubject.next(null);
    this.userRoleSubject.next(null);
    this.isLoggedInSubject.next(false);
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  private getUserFromLocalStorage(): User | null {
    const user = localStorage.getItem('user');
    if (user) {
      try {
        return JSON.parse(user);
      } catch {
        return null;
      }
    }
    return null;
  }

  private getRoleFromLocalStorage(): string | null {
    const user = this.getUserFromLocalStorage();
    return user?.role?.role || null;
  }
}
