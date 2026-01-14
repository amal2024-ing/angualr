import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Emprunt } from '../models/emprunt.model';

@Injectable({
  providedIn: 'root'
})
export class EmpruntService {
  private apiUrl = 'http://localhost:9090';

  constructor(private http: HttpClient) { }

  getAllEmprunts(): Observable<Emprunt[]> {
    return this.http.get<Emprunt[]>(`${this.apiUrl}/emprunts`);
  }

  getEmpruntsByUser(idUser: number): Observable<Emprunt[]> {
    return this.http.get<Emprunt[]>(`${this.apiUrl}/emprunts/${idUser}`);
  }

  emprunterLivre(idLivre: number, idUser: number): Observable<Emprunt> {
    return this.http.post<Emprunt>(
      `${this.apiUrl}/emprunter/${idLivre}/${idUser}`, 
      {}
    );
  }

  retourLivre(idEmprunt: number): Observable<void> {
    return this.http.put<void>(
      `${this.apiUrl}/retour/${idEmprunt}`, 
      {}
    );
  }
}
