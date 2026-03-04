import { ChangeDetectorRef, Component } from '@angular/core';
import { DataService } from '../services/data.service';
import { Personne } from '../services/personne.model';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton, IonList, IonItem, IonLabel, IonButton, IonIcon } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-liste',
  templateUrl: './liste.page.html',
  styleUrls: ['./liste.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton, IonList, IonItem, IonLabel, IonButton, IonIcon, CommonModule]
})
export class ListePage {

  personnes: Personne[] = [];

  constructor(
    private ds: DataService,
    private cd: ChangeDetectorRef
  ) {
    this.ds.getPersonnes().subscribe(res => {
      this.personnes = res;
      this.cd.detectChanges();
    });
  }

  async supprimerPersonne(personne: Personne) {
    if (personne.id) {
      try {
        await this.ds.deletePersonne(personne.id);
        console.log('Personne supprimée avec succès');
      } catch (error) {
        console.error('Erreur lors de la suppression:', error);
      }
    }
  }

}
