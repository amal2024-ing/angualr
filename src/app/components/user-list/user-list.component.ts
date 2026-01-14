import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit {
  users: User[] = [];
  isAdding = false;
  newUser: User = {
    username: '',
    password: ''
  };

  constructor(private userService: UserService) { }

  ngOnInit(): void {
    this.loadUsers();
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

  addUser(): void {
    if (this.newUser.username && this.newUser.password) {
      this.userService.addUser(this.newUser).subscribe(
        data => {
          this.users.push(data);
          this.resetForm();
        },
        error => {
          console.error('Erreur lors de l\'ajout de l\'utilisateur', error);
        }
      );
    }
  }

  resetForm(): void {
    this.newUser = {
      username: '',
      password: ''
    };
    this.isAdding = false;
  }
}
