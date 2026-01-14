import { Component, OnInit } from '@angular/core';
import { LivreService } from '../../services/livre.service';
import { UserService } from '../../services/user.service';
import { EmpruntService } from '../../services/emprunt.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  totalLivres: number = 0;
  livresDisponibles: number = 0;
  totalUsers: number = 0;
  totalEmprunts: number = 0;
  empruntsEnCours: number = 0;
  currentUser: any;

  loading: boolean = true;

  constructor(
    private livreService: LivreService,
    private userService: UserService,
    private empruntService: EmpruntService,
    private authService: AuthService
  ) {
    this.authService.currentUser.subscribe(user => {
      this.currentUser = user;
    });
  }

  ngOnInit(): void {
    this.loadStatistics();
  }

  loadStatistics(): void {
    this.loading = true;

    // Charger les livres
    this.livreService.getAllLivres().subscribe(
      (livres) => {
        this.totalLivres = livres.length;
        this.livresDisponibles = livres.filter(l => l.disponible).length;
      },
      error => console.error('Erreur livres:', error)
    );

    // Charger les utilisateurs
    this.userService.getAllUsers().subscribe(
      (users) => {
        this.totalUsers = users.length;
      },
      error => console.error('Erreur users:', error)
    );

    // Charger les emprunts
    this.empruntService.getAllEmprunts().subscribe(
      (emprunts) => {
        this.totalEmprunts = emprunts.length;
        this.empruntsEnCours = emprunts.filter(e => !e.dateRetour).length;
        this.loading = false;
      },
      error => {
        console.error('Erreur emprunts:', error);
        this.loading = false;
      }
    );
  }
}
