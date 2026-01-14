import { Livre } from './livre.model';
import { User } from './user.model';

export interface Emprunt {
  id?: number;
  livre: Livre;
  lecteur: User;
  dateEmprunt: Date;
  dateRetour?: Date;
}
