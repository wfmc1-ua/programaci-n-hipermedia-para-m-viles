import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonCardContent, IonCardTitle, IonCardHeader, IonCard,IonButton,IonRouterLink } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent,IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonRouterLink, RouterLink],
})
export class HomePage implements OnInit, OnDestroy {
  constructor() {}

  // --- Ciclo de vida de Angular ---
  ngOnInit() {
    console.log('ngOnInit HomePage');
  }

  ngOnDestroy() {
    console.log('ngOnDestroy HomePage');
  }

  // --- Ciclo de vida de Ionic ---
  ionViewWillEnter() {
    console.log('ionViewWillEnter HomePage');
  }

  ionViewDidEnter() {
    console.log('ionViewDidEnter HomePage');
  }

  ionViewWillLeave() {
    console.log('ionViewWillLeave HomePage');
  }

  ionViewDidLeave() {
    console.log('ionViewDidLeave HomePage');
  }
}
