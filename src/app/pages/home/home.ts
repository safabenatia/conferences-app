import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../models/conference';

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  // attributs
  title: string;
  listConferences: Conference[];
  searchTitle: string = '';

  // 1- première méthode exécutée : création de l'instance
  constructor() {}

  // 2- deuxième méthode exécutée
  ngOnInit() {
    this.title = 'Home 4DAS 9';
    this.listConferences = [
      {
        id: 1,
        title: 'Angular Conference',
        description: 'Angular Conference Developer',
        address: 'ESPRIT-Tunisia',
        nbr_Max: 50,
        nbr_Participation: 48,
        date: '10-12-2026',
        picture: 'https://picsum.photos/seed/conf1/600/400'
      },
      {
        id: 2,
        title: 'Angular React',
        description: 'Angular Conference Developer',
        address: 'ESPRIT-Tunisia',
        nbr_Max: 50,
        nbr_Participation: 50,
        date: '10-11-2026',
        picture: 'https://picsum.photos/seed/conf2/600/400'
      }
    ];
  }

  participate(conference: Conference): void {
    conference.nbr_Participation++;
  }
}
