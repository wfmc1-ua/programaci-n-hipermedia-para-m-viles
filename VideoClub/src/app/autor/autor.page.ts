import { Component } from '@angular/core';
import {RouterLink} from '@angular/router';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonRouterLink, IonIcon, IonLabel } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { mail, logoTwitter, call, briefcase } from 'ionicons/icons';

@Component({
  selector: 'app-autor',
  templateUrl: './autor.page.html',
  styleUrls: ['./autor.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonRouterLink, RouterLink, IonIcon, IonLabel],
})
export class AutorPage  {
  constructor() {
    addIcons({mail, logoTwitter,call,briefcase});

  }
}
