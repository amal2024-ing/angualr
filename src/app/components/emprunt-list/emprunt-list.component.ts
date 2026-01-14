import { Component, OnInit } from '@angular/core';
import { EmpruntService } from '../../services/emprunt.service';
import { LivreService } from '../../services/livre.service';
import { UserService } from '../../services/user.service';
import { AuthService } from '../../services/auth.service';
import { Emprunt } from '../../models/emprunt.model';
import { Livre } from '../../models/livre.model';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-emprunt-list',
  templateUrl: './emprunt-list.component.html',
  styleUrls: ['./emprunt-list.component.css']
})
export class EmpruntListComponent implements OnInit {
  emprunts: Emprunt[] = [];
  livres: Livre[] = [];
  users: User[] = [];
  selectedLivreId: number | null = null;
  selectedUserId: number | null = null;
  userRole: string | null = null;
  currentUserId: number | null = null;

  constructor(
    private empruntService: EmpruntService,
    private livreService: LivreService,
    private userService: UserService,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    // Récupérer le rôle et l'ID de l'utilisateur connecté
    this.authService.userRole.subscribe(role => {
      this.userRole = role;
      console.log('📚 [EMPRUNTS] Rôle utilisateur:', role);
    });
    
    this.authService.currentUser.subscribe(user => {
      this.currentUserId = user?.id || null;
      console.log('👤 [EMPRUNTS] ID utilisateur:', this.currentUserId);
    });
    
    this.loadEmprunts();
    
    // Charger livres et utilisateurs seulement pour ADMIN
    if (this.isAdmin()) {
      this.loadLivres();
      this.loadUsers();
    }
  }

  loadEmprunts(): void {
    // ✅ LECTEUR: Charge seulement SES emprunts
    if (this.isLecteur() && this.currentUserId) {
      this.empruntService.getEmpruntsByUser(this.currentUserId).subscribe(
        data => {
          this.emprunts = data;
          console.log('✅ Emprunts du lecteur chargés:', data);
        },
        error => {
          console.error('❌ Erreur chargement emprunts lecteur', error);
        }
      );
    } 
    // ✅ ADMIN: Charge TOUS les emprunts
    else if (this.isAdmin()) {
      this.empruntService.getAllEmprunts().subscribe(
        data => {
          this.emprunts = data;
          console.log('✅ Tous les emprunts chargés:', data);
        },
        error => {
          console.error('❌ Erreur chargement tous les emprunts', error);
        }
      );
    }
  }

  loadLivres(): void {
    this.livreService.getLivresDisponibles().subscribe(
      data => {
        this.livres = data;
      },
      error => {
        console.error('Erreur lors du chargement des livres', error);
      }
    );
  }

  loadUsers(): void {
    this.userService.getAllUsers().subscribe(
      data => {
        this.users = data;
      },
      error => {
        console.error('Erreur lors du chargement des utilisateurs', error);
      }
    );
  }

  emprunterLivre(): void {
    if (this.selectedLivreId && this.selectedUserId) {
      this.empruntService.emprunterLivre(this.selectedLivreId, this.selectedUserId).subscribe(
        data => {
          this.emprunts.push(data);
          this.selectedLivreId = null;
          this.selectedUserId = null;
          this.loadLivres(); // Recharger les livres disponibles
          alert('✅ Emprunt enregistré avec succès!');
        },
        error => {
          console.error('Erreur lors de l\'emprunt', error);
          alert('❌ Erreur lors de l\'emprunt');
        }
      );
    }
  }

  retourLivre(idEmprunt: number): void {
    if (confirm('Êtes-vous sûr de vouloir enregistrer le retour?')) {
      this.empruntService.retourLivre(idEmprunt).subscribe(
        () => {
          this.loadEmprunts(); // Recharger la liste
          this.loadLivres(); // Recharger les livres disponibles
          alert('✅ Retour enregistré avec succès!');
        },
        error => {
          console.error('Erreur lors du retour', error);
          alert('❌ Erreur lors du retour');
        }
      );
    }
  }

  getEmpruntsEnCours(): Emprunt[] {
    return this.emprunts.filter(e => !e.dateRetour);
  }

  getEmpruntsTermines(): Emprunt[] {
    return this.emprunts.filter(e => e.dateRetour);
  }

  isAdmin(): boolean {
    return this.userRole === 'ADMIN';
  }

  isLecteur(): boolean {
    return this.userRole === 'LECTEUR';
  }
}
