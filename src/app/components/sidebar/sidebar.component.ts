import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {
  isExpanded: boolean = true;
  currentUser: User | null = null;
  showUserMenu: boolean = false;
  userRole: string | null = null;

  // ✅ MENUS POUR ADMIN
  adminMenuItems = [
    {
      label: 'Tableau de bord',
      icon: '📊',
      route: '/dashboard',
      description: 'Vue d\'ensemble'
    },
    {
      label: 'Livres',
      icon: '📚',
      route: '/livres',
      description: 'Gestion des livres'
    },
    {
      label: 'Utilisateurs',
      icon: '👥',
      route: '/users',
      description: 'Gestion des utilisateurs'
    },
    {
      label: 'Emprunts',
      icon: '📤',
      route: '/emprunts',
      description: 'Gestion des emprunts'
    }
  ];

  // ✅ MENUS POUR LECTEUR (JUSTE LES LIVRES!)
  lecteurMenuItems = [
    {
      label: 'Livres Disponibles',
      icon: '📚',
      route: '/livres',
      description: 'Emprunter des livres'
    }
  ];

  constructor(
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    console.log('📍 [SIDEBAR] Initialisation...');
    
    this.authService.currentUser.subscribe(user => {
      console.log('📍 [SIDEBAR] currentUser:', user?.username);
      this.currentUser = user;
      this.cdr.detectChanges();
    });
    
    this.authService.userRole.subscribe(role => {
      console.log('📍 [SIDEBAR] userRole:', role);
      this.userRole = role;
      
      if (role === 'ADMIN') {
        console.log('👑 [SIDEBAR] Mode ADMIN - Affichage complet');
      } else if (role === 'LECTEUR') {
        console.log('📖 [SIDEBAR] Mode LECTEUR - Affichage simplifié (Livres uniquement)');
      }
      
      this.cdr.detectChanges();
    });
  }

  // ✅ Obtenir les menus selon le rôle
  get menuItems() {
    if (this.userRole === 'ADMIN') {
      return this.adminMenuItems;
    } else if (this.userRole === 'LECTEUR') {
      return this.lecteurMenuItems;
    }
    return [];
  }

  toggleSidebar(): void {
    this.isExpanded = !this.isExpanded;
  }

  toggleUserMenu(): void {
    this.showUserMenu = !this.showUserMenu;
  }

  logout(): void {
    if (confirm('Êtes-vous sûr de vouloir vous déconnecter?')) {
      this.authService.logout();
      this.router.navigate(['/login']);
    }
  }

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }

  isActive(route: string): boolean {
    return this.router.url === route;
  }
}
