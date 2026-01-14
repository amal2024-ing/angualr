import { Injectable } from '@angular/core';
import { Livre } from '../models/livre.model';
import { Emprunt } from '../models/emprunt.model';

declare var jsPDF: any;

@Injectable({
  providedIn: 'root'
})
export class PdfService {

  constructor() { }

  // Générer un VRAI rapport PDF des livres
  generateBooksReport(livres: Livre[]): void {
    try {
      const doc = new jsPDF();
      
      // Header
      doc.setFillColor(102, 126, 234);
      doc.rect(0, 0, 210, 30, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(20);
      doc.text('📚 RAPPORT DES LIVRES', 105, 20, { align: 'center' });
      
      // Date
      doc.setTextColor(100, 100, 100);
      doc.setFontSize(10);
      doc.text(`Généré le: ${new Date().toLocaleDateString('fr-FR')}`, 105, 28, { align: 'center' });
      
      // Contenu
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(10);
      
      let y = 45;
      const pageHeight = doc.internal.pageSize.height;
      
      // En-têtes de tableau
      doc.setFont(undefined, 'bold');
      doc.setFillColor(240, 240, 240);
      doc.rect(10, y - 5, 190, 8, 'F');
      
      doc.text('ID', 15, y);
      doc.text('Titre', 25, y);
      doc.text('Auteur', 110, y);
      doc.text('Disponibilité', 160, y);
      
      y += 10;
      
      // Données
      doc.setFont(undefined, 'normal');
      livres.forEach((livre, index) => {
        if (y > pageHeight - 20) {
          doc.addPage();
          y = 20;
        }
        
        // Ligne alternée
        if (index % 2 === 0) {
          doc.setFillColor(250, 250, 250);
          doc.rect(10, y - 5, 190, 8, 'F');
        }
        
        doc.text(livre.id?.toString() || '', 15, y);
        doc.text((livre.titre || '').substring(0, 70), 25, y);
        doc.text((livre.auteur || '').substring(0, 40), 110, y);
        doc.text(livre.disponible ? '✓ Disponible' : '✗ Emprunté', 160, y);
        
        y += 8;
      });
      
      // Footer
      doc.setFontSize(8);
      doc.setTextColor(150, 150, 150);
      doc.text(`Page ${doc.internal.getNumberOfPages()}`, 105, pageHeight - 5, { align: 'center' });
      
      const filename = `rapport-livres-${new Date().toISOString().split('T')[0]}.pdf`;
      doc.save(filename);
      console.log('✅ PDF généré avec succès:', filename);
    } catch (error) {
      console.error('❌ Erreur génération PDF:', error);
      alert('Erreur lors de la génération du PDF');
    }
  }

  // Générer un VRAI rapport PDF des emprunts
  generateEmpruntReport(emprunts: Emprunt[]): void {
    try {
      const doc = new jsPDF();
      
      // Header
      doc.setFillColor(102, 126, 234);
      doc.rect(0, 0, 210, 30, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(20);
      doc.text('📤 RAPPORT DES EMPRUNTS', 105, 20, { align: 'center' });
      
      // Date
      doc.setTextColor(100, 100, 100);
      doc.setFontSize(10);
      doc.text(`Généré le: ${new Date().toLocaleDateString('fr-FR')}`, 105, 28, { align: 'center' });
      
      // Contenu
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(10);
      
      let y = 45;
      const pageHeight = doc.internal.pageSize.height;
      
      // En-têtes de tableau
      doc.setFont(undefined, 'bold');
      doc.setFillColor(240, 240, 240);
      doc.rect(10, y - 5, 190, 8, 'F');
      
      doc.text('ID', 15, y);
      doc.text('Livre', 25, y);
      doc.text('Lecteur', 90, y);
      doc.text('Emprunt', 130, y);
      doc.text('Retour', 160, y);
      
      y += 10;
      
      // Données
      doc.setFont(undefined, 'normal');
      emprunts.forEach((emprunt, index) => {
        if (y > pageHeight - 20) {
          doc.addPage();
          y = 20;
        }
        
        // Ligne alternée
        if (index % 2 === 0) {
          doc.setFillColor(250, 250, 250);
          doc.rect(10, y - 5, 190, 8, 'F');
        }
        
        doc.text(emprunt.id?.toString() || '', 15, y);
        doc.text((emprunt.livre?.titre || '').substring(0, 50), 25, y);
        doc.text((emprunt.lecteur?.username || '').substring(0, 20), 90, y);
        doc.text(new Date(emprunt.dateEmprunt).toLocaleDateString('fr-FR'), 130, y);
        doc.text(emprunt.dateRetour ? new Date(emprunt.dateRetour).toLocaleDateString('fr-FR') : 'En cours', 160, y);
        
        y += 8;
      });
      
      // Footer
      doc.setFontSize(8);
      doc.setTextColor(150, 150, 150);
      doc.text(`Page ${doc.internal.getNumberOfPages()}`, 105, pageHeight - 5, { align: 'center' });
      
      const filename = `rapport-emprunts-${new Date().toISOString().split('T')[0]}.pdf`;
      doc.save(filename);
      console.log('✅ PDF généré avec succès:', filename);
    } catch (error) {
      console.error('❌ Erreur génération PDF:', error);
      alert('Erreur lors de la génération du PDF');
    }
  }

  // Export en CSV
  exportToCSV(data: any[], filename: string, headers: string[]): void {
    let csv = headers.join(',') + '\n';
    
    data.forEach(item => {
      const values = headers.map(header => {
        const value = this.getNestedValue(item, header);
        return `"${value}"`;
      });
      csv += values.join(',') + '\n';
    });
    
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv));
    element.setAttribute('download', `${filename}.csv`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  }

  private getNestedValue(obj: any, path: string): any {
    return path.split('.').reduce((current, prop) => current?.[prop], obj) || '';
  }
}
