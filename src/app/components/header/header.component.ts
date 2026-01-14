import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  currentUser: User | null = null;
  userRole: string | null = null;  // ✅ Ajouter le rôle
  showUserMenu: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.authService.currentUser.subscribe(user => {
      this.currentUser = user;
    });
    
    // ✅ Récupérer le rôle
    this.authService.userRole.subscribe(role => {
      this.userRole = role;
    });
  }

  toggleUserMenu(): void {
    this.showUserMenu = !this.showUserMenu;
  }

  logout(): void {
    if (confirm('Êtes-vous sûr de vouloir vous déconnecter?')) {
      this.authService.logout();
      this.router.navigate(['/login']);
      this.showUserMenu = false;
    }
  }

  // ✅ Vérifier le rôle
  isAdmin(): boolean {
    return this.userRole === 'ADMIN';
  }

  isLecteur(): boolean {
    return this.userRole === 'LECTEUR';
  }
}
