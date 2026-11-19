import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Conference } from '../../models/conference';

@Component({
  selector: 'app-home',
  imports: [DatePipe],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  conferences: Conference[] = [
    {
      id: 1,
      image: 'https://picsum.photos/seed/conf1/600/400',
      title: 'Introduction à Angular 20',
      address: 'Palais des Congrès, Tunis',
      date: new Date('2026-12-10T09:00:00'),
      description: 'Découvrez les nouveautés d’Angular : composants standalone, signals et control flow.',
      nbAvailable: 25
    },
    {
      id: 2,
      image: 'https://picsum.photos/seed/conf2/600/400',
      title: 'Intelligence Artificielle & Web',
      address: 'Cité des Sciences, Tunis',
      date: new Date('2026-12-15T14:00:00'),
      description: 'Comment intégrer l’IA dans vos applications web modernes.',
      nbAvailable: 10
    },
    {
      id: 3,
      image: 'https://picsum.photos/seed/conf3/600/400',
      title: 'Cybersécurité en entreprise',
      address: 'Hôtel Laico, Tunis',
      date: new Date('2027-01-08T10:30:00'),
      description: 'Bonnes pratiques et outils pour protéger vos systèmes d’information.',
      nbAvailable: 0
    },
    {
      id: 4,
      image: 'https://picsum.photos/seed/conf4/600/400',
      title: 'DevOps & Cloud',
      address: 'ISET Charguia, Tunis',
      date: new Date('2027-01-20T09:30:00'),
      description: 'CI/CD, Docker et déploiement cloud : de la théorie à la pratique.',
      nbAvailable: 40
    }
  ];

  reserve(conf: Conference) {
    if (conf.nbAvailable > 0) {
      conf.nbAvailable--;
    }
  }
}
