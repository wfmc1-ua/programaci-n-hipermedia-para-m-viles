import { Component, OnInit, OnDestroy } from '@angular/core';
import {RouterLink} from '@angular/router';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonRouterLink, IonIcon, IonLabel,IonButtons,IonBackButton } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { mail, logoTwitter, call, briefcase } from 'ionicons/icons';

@Component({
  selector: 'app-autor',
  templateUrl: './autor.page.html',
  styleUrls: ['./autor.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonRouterLink, RouterLink, IonIcon, IonLabel, IonButtons, IonBackButton],
})
export class AutorPage implements OnInit, OnDestroy {
  constructor() {
    addIcons({mail, logoTwitter,call,briefcase});

  }

  // --- Ciclo de vida de Angular ---
  ngOnInit() {
    console.log('ngOnInit AutorPage');
  }

  ngOnDestroy() {
    console.log('ngOnDestroy AutorPage');
  }

  // --- Ciclo de vida de Ionic ---
  ionViewWillEnter() {
    console.log('ionViewWillEnter AutorPage');
  }

  ionViewDidEnter() {
    console.log('ionViewDidEnter AutorPage');
  }

  ionViewWillLeave() {
    console.log('ionViewWillLeave AutorPage');
  }

  ionViewDidLeave() {
    console.log('ionViewDidLeave AutorPage');
  }
}
