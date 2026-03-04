import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { DataService } from '../services/data.service';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Capacitor } from '@capacitor/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonList, IonItem, IonLabel, IonInput, IonSelect, IonSelectOption, IonButton, IonIcon } from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonList, IonItem, IonLabel, IonInput, IonSelect, IonSelectOption, IonButton, IonIcon, FormsModule],
})
export class HomePage {

  email: string = '';
  nom: string = '';
  prenom: string = '';
  statut: string = '';
  photoUrl: string = '';

  constructor(
    private rout: Router,
    private alertCtrl: AlertController,
    private ds: DataService
  ) {}

  async valider() {
    const alert = await this.alertCtrl.create({
      header: 'Confirmation',
      message: 'Voulez-vous vraiment ajouter cette personne?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          handler: () => {
            console.log('Annulation');
          }
        },
        {
          text: 'OK',
          handler: () => {
            console.log('Confirmation');
            this.ds.addPersonne({
              id: '',
              email: this.email,
              nom: this.nom,
              prenom: this.prenom,
              statut: this.statut
            });
          }
        }
      ]
    });
    await alert.present();
  }

  addFromForm() {
    if (this.email && this.nom && this.prenom && this.statut) {
      this.ds.addPersonne({
        id: '',
        email: this.email,
        nom: this.nom,
        prenom: this.prenom,
        statut: this.statut
      }).then(() => {
        console.log('Personne ajoutée avec succès');
        // Réinitialiser le formulaire
        this.email = '';
        this.nom = '';
        this.prenom = '';
        this.statut = '';
        this.photoUrl = '';
      }).catch(error => {
        console.error('Erreur lors de l\'ajout:', error);
      });
    } else {
      console.warn('Tous les champs sont obligatoires');
    }
  }

  async photo() {
    try {
      // Vérifier si nous sommes sur un mobile ou un navigateur
      const isMobile = Capacitor.isNativePlatform();
      
      if (isMobile) {
        // Utiliser la caméra native sur mobile
        const image = await Camera.getPhoto({
          quality: 100,
          allowEditing: false,
          resultType: CameraResultType.DataUrl,
          source: CameraSource.Camera
        });
        
        this.photoUrl = image.dataUrl || '';
        console.log('Photo prise avec succès (mobile):', this.photoUrl);
      } else {
        // Utiliser l'API Web Camera pour le navigateur
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: 'environment' } 
        });
        
        // Créer un élément vidéo pour capturer l'image
        const video = document.createElement('video');
        video.srcObject = stream;
        video.play();
        
        // Attendre que la vidéo soit prête
        video.onloadedmetadata = () => {
          // Créer un canvas pour capturer l'image
          const canvas = document.createElement('canvas');
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          
          const context = canvas.getContext('2d');
          if (context) {
            context.drawImage(video, 0, 0);
            
            // Convertir en DataURL
            this.photoUrl = canvas.toDataURL('image/jpeg', 0.9);
            console.log('Photo prise avec succès (navigateur):', this.photoUrl);
          }
          
          // Arrêter le stream
          stream.getTracks().forEach(track => track.stop());
        };
      }
    } catch (error) {
      console.error('Erreur avec la caméra:', error);
      
      // Alternative : utiliser l'input file si la caméra échoue
      this.openFileInput();
    }
  }

  openFileInput() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.capture = 'environment';
    
    input.onchange = (event: any) => {
      const file = event.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e: any) => {
          this.photoUrl = e.target.result;
          console.log('Photo chargée depuis le fichier:', this.photoUrl);
        };
        reader.readAsDataURL(file);
      }
    };
    
    input.click();
  }

  onCancel() {
    this.email = '';
    this.nom = '';
    this.prenom = '';
    this.statut = '';
  }

  goToListe() {
    this.rout.navigate(['/liste']);
  }
}