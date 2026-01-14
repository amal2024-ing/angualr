import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  username: string = '';
  password: string = '';
  loading: boolean = false;
  submitted: boolean = false;
  error: string = '';
  showPassword: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    if (this.authService.isLoggedInValue) {
      this.router.navigate(['/livres']);
    }
  }

  ngOnInit(): void { }

  onSubmit() {
    this.submitted = true;
    this.error = '';

    if (!this.username || !this.password) {
      this.error = 'Veuillez remplir tous les champs';
      return;
    }

    this.loading = true;
    console.log('🔐 Tentative de connexion avec:', { username: this.username, password: this.password });

    this.authService.login(this.username, this.password)
      .subscribe(
        (data) => {
          console.log('✅ Connexion réussie!');
          this.loading = false;
          this.router.navigate(['/livres']);
        },
        (error) => {
          console.error('❌ Erreur de connexion:', error);
          this.loading = false;
          
          // Afficher un message d'erreur détaillé
          if (error.status === 0) {
            this.error = 'Impossible de contacter le serveur (vérifiez que Spring est lancé sur 9090)';
          } else if (error.status === 400) {
            this.error = 'Identifiants invalides (400)';
          } else if (error.status === 401) {
            this.error = 'Identifiants invalides (401)';
          } else if (error.status === 403) {
            this.error = 'Accès refusé (403)';
          } else if (error.status === 500) {
            this.error = 'Erreur serveur (500) - vérifiez que l\'utilisateur existe en base de données';
          } else {
            this.error = error.error?.message || `Erreur: ${error.status} - ${error.statusText}`;
          }
          
          console.error('Message d\'erreur:', this.error);
        }
      );
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }
}
