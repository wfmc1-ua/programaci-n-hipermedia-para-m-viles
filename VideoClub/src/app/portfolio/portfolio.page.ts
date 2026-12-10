import { Component } from '@angular/core';

import { IonContent, IonHeader, IonTitle, IonToolbar,IonList, IonItem,IonLabel, IonNote } from '@ionic/angular';

@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.page.html',
  styleUrls: ['./portfolio.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar,IonList,IonItem,IonLabel, IonNote ],
})
export class PortfolioPage {
  constructor() {}

}
