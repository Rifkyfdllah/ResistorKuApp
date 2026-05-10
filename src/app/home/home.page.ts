import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonCard,
  IonCardContent,
  IonItem,
  IonLabel,
  IonSelect,
  IonSelectOption
} from '@ionic/angular/standalone';

interface Band {
  name: string;
  color: string;
  value: number | null;
  multiplier?: number;
  tolerance?: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonCard,
    IonCardContent,
    IonItem,
    IonLabel,
    IonSelect,
    IonSelectOption
  ]
})
export class HomePage {

  bandCount = 4;

  colorBands: Band[] = [
    { name: 'Hitam', color: '#1a1a1a', value: 0, multiplier: 1 },
    { name: 'Coklat', color: '#8B4513', value: 1, multiplier: 10, tolerance: '±1%' },
    { name: 'Merah', color: '#CC0000', value: 2, multiplier: 100, tolerance: '±2%' },
    { name: 'Oranye', color: '#FF8C00', value: 3, multiplier: 1000 },
    { name: 'Kuning', color: '#FFD700', value: 4, multiplier: 10000 },
    { name: 'Hijau', color: '#228B22', value: 5, multiplier: 100000, tolerance: '±0.5%' },
    { name: 'Biru', color: '#1560BD', value: 6, multiplier: 1000000, tolerance: '±0.25%' },
    { name: 'Ungu', color: '#8B008B', value: 7, multiplier: 10000000, tolerance: '±0.1%' },
    { name: 'Abu-abu', color: '#808080', value: 8, multiplier: 100000000, tolerance: '±0.05%' },
    { name: 'Putih', color: '#DDDDDD', value: 9 },
    { name: 'Emas', color: '#CFB53B', value: null, multiplier: 0.1, tolerance: '±5%' },
    { name: 'Perak', color: '#AAAAAA', value: null, multiplier: 0.01, tolerance: '±10%' }
  ];

  digitColors = this.colorBands.filter(x => x.value !== null);
  multiplierColors = this.colorBands.filter(x => x.multiplier !== undefined);
  toleranceColors = this.colorBands.filter(x => x.tolerance !== undefined);

  band1 = this.colorBands[1];
  band2 = this.colorBands[2];
  band3 = this.colorBands[3];
  bandMult = this.colorBands[1];
  bandTol = this.colorBands[10];

  result = '';
  tolerance = '';
  showResult = false;
  hasError = false;

  setBandCount(val: number) {
    this.bandCount = val;
    this.showResult = false;
  }

  calculate() {
    let total = 0;

    if (this.bandCount === 4) {
      total =
        ((this.band1.value ?? 0) * 10 +
          (this.band2.value ?? 0)) *
        (this.bandMult.multiplier ?? 1);
    } else {
      total =
        ((this.band1.value ?? 0) * 100 +
          (this.band2.value ?? 0) * 10 +
          (this.band3.value ?? 0)) *
        (this.bandMult.multiplier ?? 1);
    }

    this.result = this.formatOhm(total);
    this.tolerance = 'Toleransi: ' + (this.bandTol.tolerance ?? '-');
    this.hasError = false;
    this.showResult = true;
  }

  formatOhm(val: number): string {
    if (val >= 1000000) return (val / 1000000) + ' MΩ';
    if (val >= 1000) return (val / 1000) + ' kΩ';
    return val + ' Ω';
  }

  reset() {
    this.band1 = this.colorBands[1];
    this.band2 = this.colorBands[2];
    this.band3 = this.colorBands[3];
    this.bandMult = this.colorBands[1];
    this.bandTol = this.colorBands[10];
    this.showResult = false;
  }
}