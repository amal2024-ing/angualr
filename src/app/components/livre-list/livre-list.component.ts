import { Component, OnInit } from '@angular/core';
import { LivreService } from '../../services/livre.service';
import { EmpruntService } from '../../services/emprunt.service';
import { UserService } from '../../services/user.service';
import { AuthService } from '../../services/auth.service';
import { PdfService } from '../../services/pdf.service';
import { Livre } from '../../models/livre.model';

@Component({
  selector: 'app-livre-list',
  templateUrl: './livre-list.component.html',
  styleUrls: ['./livre-list.component.css']
})
export class LivreListComponent implements OnInit {
  livres: Livre[] = [];
  selectedLivre: Livre | null = null;
  isEditing = false;
  userRole: string | null = null;
  currentUserId: number | null = null;
  
  newLivre: Livre = {
    titre: '',
    auteur: '',
    disponible: true
  };

  // ✅ Pour le formulaire d'emprunt LECTEUR
  selectedLivreToEmprunt: Livre | null = null;

  constructor(
    private livreService: LivreService,
    private empruntService: EmpruntService,
    private userService: UserService,
    private authService: AuthService,
    private pdfService: PdfService
  ) { }

  ngOnInit(): void {
    // Récupérer le rôle
    this.authService.userRole.subscribe(role => {
      this.userRole = role;
      console.log('📚 [LIVRES] Rôle utilisateur:', role);
    });
    
    // Récupérer l'ID utilisateur
    this.authService.currentUser.subscribe(user => {
      this.currentUserId = user?.id || null;
    });
    
    this.loadLivres();
  }

  loadLivres(): void {
    this.livreService.getAllLivres().subscribe(
      data => {
        this.livres = data;
      },
      error => {
        console.error('❌ Erreur chargement livres:', error);
      }
    );
  }

  // ✅ ADMIN: Ajouter un livre
  addLivre(): void {
    if (this.newLivre.titre && this.newLivre.auteur) {
      this.livreService.addLivre(this.newLivre).subscribe(
        data => {
          this.livres.push(data);
          this.resetForm();
          alert('✅ Livre ajouté!');
        },
        error => {
          console.error('❌ Erreur ajout livre:', error);
          alert('❌ Erreur lors de l\'ajout');
        }
      );
    }
  }

  // ✅ ADMIN: Modifier un livre
  editLivre(livre: Livre): void {
    this.selectedLivre = { ...livre };
    this.isEditing = true;
  }

  updateLivre(): void {
    if (this.selectedLivre && this.selectedLivre.id) {
      this.livreService.updateLivre(this.selectedLivre.id, this.selectedLivre).subscribe(
        data => {
          const index = this.livres.findIndex(l => l.id === data.id);
          if (index !== -1) {
            this.livres[index] = data;
          }
          this.cancelEdit();
          alert('✅ Livre modifié!');
        },
        error => {
          console.error('❌ Erreur modification livre:', error);
        }
      );
    }
  }

  // ✅ ADMIN: Supprimer un livre
  deleteLivre(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce livre?')) {
      this.livreService.deleteLivre(id).subscribe(
        () => {
          this.livres = this.livres.filter(l => l.id !== id);
          alert('✅ Livre supprimé!');
        },
        error => {
          console.error('❌ Erreur suppression livre:', error);
        }
      );
    }
  }

  // ✅ LECTEUR: Emprunter un livre
  emprunterLivre(livre: Livre): void {
    if (!livre.disponible) {
      alert('❌ Ce livre n\'est pas disponible');
      return;
    }
    
    if (!this.currentUserId) {
      alert('❌ Utilisateur non identifié');
      return;
    }
    
    if (confirm(`Voulez-vous emprunter "${livre.titre}"?`)) {
      this.empruntService.emprunterLivre(livre.id!, this.currentUserId).subscribe(
        (emprunt) => {
          console.log('✅ Livre emprunté:', emprunt);
          this.loadLivres(); // Recharger pour voir la disponibilité mise à jour
          alert('✅ Livre emprunté avec succès!');
        },
        error => {
          console.error('❌ Erreur emprunt:', error);
          alert('❌ Erreur lors de l\'emprunt');
        }
      );
    }
  }

  cancelEdit(): void {
    this.selectedLivre = null;
    this.isEditing = false;
  }

  resetForm(): void {
    this.newLivre = {
      titre: '',
      auteur: '',
      disponible: true
    };
  }

  downloadPDF(): void {
    console.log('📥 Téléchargement du rapport PDF...');
    this.pdfService.generateBooksReport(this.livres);
  }

  // ✅ Vérifier si l'utilisateur est ADMIN
  isAdmin(): boolean {
    return this.userRole === 'ADMIN';
  }

  // ✅ Vérifier si l'utilisateur est LECTEUR
  isLecteur(): boolean {
    return this.userRole === 'LECTEUR';
  }
}
