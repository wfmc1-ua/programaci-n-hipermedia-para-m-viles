import { Component, OnInit, OnDestroy } from '@angular/core';
import { IonContent, IonHeader, IonTitle, IonToolbar,IonList, IonItem,IonLabel, IonNote,IonButtons,IonBackButton } from '@ionic/angular';

@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.page.html',
  styleUrls: ['./portfolio.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar,IonList,IonItem,IonLabel, IonNote, IonButtons, IonBackButton],
})
export class PortfolioPage implements OnInit, OnDestroy {
  constructor() {}

  // --- Ciclo de vida de Angular ---
  ngOnInit() {
    console.log('ngOnInit PortfolioPage');
  }

  ngOnDestroy() {
    console.log('ngOnDestroy PortfolioPage');
  }

  // --- Ciclo de vida de Ionic ---
  ionViewWillEnter() {
    console.log('ionViewWillEnter PortfolioPage');
  }

  ionViewDidEnter() {
    console.log('ionViewDidEnter PortfolioPage');
  }

  ionViewWillLeave() {
    console.log('ionViewWillLeave PortfolioPage');
  }

  ionViewDidLeave() {
    console.log('ionViewDidLeave PortfolioPage');
  }
}
