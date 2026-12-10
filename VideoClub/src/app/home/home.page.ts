import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonCardContent, IonCardTitle, IonCardHeader, IonCard,IonButton,IonRouterLink } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent,IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonRouterLink, RouterLink],
})
export class HomePage {
  constructor() {}
}
